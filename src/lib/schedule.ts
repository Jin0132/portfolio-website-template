export type Concert = {
  id: string;
  title: string;
  date: string;
  venue: string;
  /** コンサートとライブだけ、開場・開演・チケットを出す。それ以外は場所と開始。 */
  kind?: "コンサート" | "ライブ" | "展示" | "公開" | "その他";
  openTime?: string;
  startTime: string;
  program: string[];
  ticketUrl?: string;
  flyerImage?: string;
  description?: string;
};

export function isPerformance(item: Concert) {
  return item.kind === "コンサート" || item.kind === "ライブ";
}

function toIsoDate(date: Date) {
  return date.toISOString().slice(0, 10);
}

export function isUpcoming(date: string, now = new Date()) {
  return date >= toIsoDate(now);
}

export function splitConcerts(concerts: Concert[], now = new Date()) {
  const upcoming = concerts
    .filter((item) => isUpcoming(item.date, now))
    .sort((a, b) => a.date.localeCompare(b.date));
  const past = concerts
    .filter((item) => !isUpcoming(item.date, now))
    .sort((a, b) => b.date.localeCompare(a.date));

  return { upcoming, past };
}

export function formatDateJa(date: string) {
  const [year, month, day] = date.split("-").map(Number);
  if (!year || !month || !day) return date;

  const weekday = new Intl.DateTimeFormat("ja-JP", { weekday: "short" }).format(
    new Date(year, month - 1, day)
  );

  return `${year}年${month}月${day}日（${weekday}）`;
}
