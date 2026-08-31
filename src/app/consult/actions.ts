"use server";

import { request as httpsRequest } from "node:https";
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

  const proto = (headerList.get("x-forwarded-proto") ?? "http").split(",")[0].trim();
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

function postFormSubmit(origin: string, pageUrl: string, body: string) {
  const url = new URL(`https://formsubmit.co/ajax/${encodeURIComponent(INBOX)}`);

  return new Promise<{ status: number; text: string }>((resolve, reject) => {
    const req = httpsRequest(
      url,
      {
        method: "POST",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
          "Content-Length": String(Buffer.byteLength(body)),
          Origin: origin,
          Referer: pageUrl || `${origin}/consult`,
          "User-Agent":
            "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
        },
      },
      (res) => {
        const chunks: Buffer[] = [];
        res.on("data", (chunk) => chunks.push(chunk));
        res.on("end", () =>
          resolve({
            status: res.statusCode ?? 0,
            text: Buffer.concat(chunks).toString("utf8"),
          }),
        );
      },
    );

    req.on("error", reject);
    req.write(body);
    req.end();
  });
}

export async function submitCreatorInquiry(
  _prev: InquiryState,
  formData: FormData,
): Promise<InquiryState> {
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
  if (!origin) {
    return {
      status: "error",
      message: "送信に失敗しました。時間をおいて再度お試しください。",
    };
  }

  const pageUrl = headerList.get("referer") || `${origin}/consult`;
  const body = JSON.stringify({
    name,
    email: replyTo,
    message,
    _subject: SUBJECT,
    _captcha: "false",
    _template: "box",
    _url: pageUrl,
  });

  try {
    const response = await postFormSubmit(origin, pageUrl, body);
    const data: unknown = JSON.parse(response.text);

    if (response.status < 400 && (isFormSubmitSuccess(data) || isActivationPending(data))) {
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
