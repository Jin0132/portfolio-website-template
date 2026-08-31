"use server";

const INBOX = "inkt.0132@icloud.com";
const SUBJECT = "音楽家サイト制作についての問い合わせ";

export type InquiryState =
  | { status: "idle" }
  | { status: "success" }
  | { status: "error"; message: string };

function isEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

export async function submitCreatorInquiry(
  _prev: InquiryState,
  formData: FormData,
): Promise<InquiryState> {
  const honeypot = String(formData.get("company") ?? "").trim();
  if (honeypot) {
    return { status: "success" };
  }

  const name = String(formData.get("name") ?? "").trim();
  const replyTo = String(formData.get("email") ?? "").trim();
  const message = String(formData.get("message") ?? "").trim();

  if (!name || !replyTo || !message) {
    return { status: "error", message: "未入力の項目があります。" };
  }

  if (!isEmail(replyTo) || name.length > 200 || message.length > 5000) {
    return { status: "error", message: "入力内容を確認してください。" };
  }

  const response = await fetch(
    `https://formsubmit.co/ajax/${encodeURIComponent(INBOX)}`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        name,
        email: replyTo,
        message,
        _subject: SUBJECT,
        _captcha: "false",
        _template: "box",
      }),
    },
  );

  if (!response.ok) {
    return {
      status: "error",
      message: "送信に失敗しました。時間をおいて再度お試しください。",
    };
  }

  return { status: "success" };
}
