"use server";

import { headers } from "next/headers";

const INBOX = "inkt.0132@icloud.com";
const SUBJECT = "音楽家サイト制作についての問い合わせ";

export type InquiryState =
  | { status: "idle" }
  | { status: "success" }
  | { status: "error"; message: string };

function isEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function requestOrigin(headerList: Headers) {
  const origin = headerList.get("origin");
  if (origin) return origin;

  const host = (headerList.get("x-forwarded-host") ?? headerList.get("host") ?? "")
    .split(",")[0]
    .trim();
  if (!host) return "";

  const proto = (headerList.get("x-forwarded-proto") ?? "https").split(",")[0].trim();
  return `${proto}://${host}`;
}

function isFormSubmitSuccess(data: unknown) {
  if (!data || typeof data !== "object") return false;
  const success = (data as { success?: unknown }).success;
  return success === true || success === "true";
}

function isActivationPending(data: unknown) {
  if (!data || typeof data !== "object") return false;
  const message = (data as { message?: unknown }).message;
  return typeof message === "string" && /activation/i.test(message);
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

  const headerList = await headers();
  const origin = requestOrigin(headerList);
  const pageUrl = headerList.get("referer") || (origin ? `${origin}/consult` : "");

  try {
    const response = await fetch(
      `https://formsubmit.co/ajax/${encodeURIComponent(INBOX)}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
          ...(origin ? { Origin: origin, Referer: pageUrl || `${origin}/` } : {}),
        },
        body: JSON.stringify({
          name,
          email: replyTo,
          message,
          _subject: SUBJECT,
          _captcha: "false",
          _template: "box",
          ...(pageUrl ? { _url: pageUrl } : {}),
        }),
      },
    );

    const data: unknown = await response.json().catch(() => null);

    // FormSubmit は失敗時も HTTP 200 を返すことがある。本文の success を見る。
    // 初回は有効化メールを送ったうえで投稿を保留するため、受付完了として扱う。
    if (response.ok && (isFormSubmitSuccess(data) || isActivationPending(data))) {
      return { status: "success" };
    }

    return {
      status: "error",
      message: "送信に失敗しました。時間をおいて再度お試しください。",
    };
  } catch {
    return {
      status: "error",
      message: "送信に失敗しました。時間をおいて再度お試しください。",
    };
  }
}
