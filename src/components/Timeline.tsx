import { CATEGORY_COLORS } from "@/lib/constants";
import { deleteEvent } from "@/lib/actions";
import type { LifeEvent } from "@/generated/prisma/client";

function formatDate(date: Date) {
  return new Intl.DateTimeFormat("ja-JP", {
    year: "numeric",
    month: "short",
    day: "numeric",
  }).format(date);
}

function emotionBadge(score: number) {
  if (score >= 3) return "bg-emerald-100 text-emerald-700";
  if (score > 0) return "bg-emerald-50 text-emerald-600";
  if (score === 0) return "bg-zinc-100 text-zinc-600";
  if (score > -3) return "bg-orange-50 text-orange-600";
  return "bg-rose-100 text-rose-700";
}

export default function Timeline({
  events,
  isOwner = false,
}: {
  events: LifeEvent[];
  isOwner?: boolean;
}) {
  const sorted = [...events].sort(
    (a, b) => a.startDate.getTime() - b.startDate.getTime()
  );

  if (sorted.length === 0) {
    return (
      <p className="text-sm text-zinc-500">
        まだ人生イベントが登録されていません。
      </p>
    );
  }

  return (
    <ol className="relative border-l border-zinc-200 pl-6 space-y-6">
      {sorted.map((event) => (
        <li key={event.id} className="relative">
          <span
            className="absolute -left-[29px] top-1.5 h-3 w-3 rounded-full ring-2 ring-white"
            style={{ backgroundColor: CATEGORY_COLORS[event.category] ?? "#6b7280" }}
          />
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <div>
              <p className="text-xs text-zinc-500">
                {formatDate(event.startDate)}
                {event.endDate ? ` 〜 ${formatDate(event.endDate)}` : ""}
                {event.location ? ` ・ ${event.location}` : ""}
              </p>
              <h3 className="font-semibold text-zinc-900">{event.title}</h3>
            </div>
            <span
              className="rounded px-2 py-0.5 text-xs font-medium"
              style={{
                backgroundColor: `${CATEGORY_COLORS[event.category] ?? "#6b7280"}1a`,
                color: CATEGORY_COLORS[event.category] ?? "#6b7280",
              }}
            >
              {event.category}
            </span>
          </div>
          {event.description && (
            <p className="mt-1 text-sm text-zinc-700 whitespace-pre-wrap">
              {event.description}
            </p>
          )}
          <span
            className={`mt-2 inline-block rounded px-2 py-0.5 text-xs font-medium ${emotionBadge(
              event.emotionScore
            )}`}
          >
            感情 {event.emotionScore > 0 ? `+${event.emotionScore}` : event.emotionScore}
            {event.emotionLabel ? ` ・ ${event.emotionLabel}` : ""}
          </span>
          {isOwner && (
            <div className="mt-2 flex gap-3 text-xs">
              <a
                href={`/events/${event.id}/edit`}
                className="text-blue-600 hover:underline"
              >
                編集
              </a>
              <form
                action={async () => {
                  "use server";
                  await deleteEvent(event.id);
                }}
              >
                <button type="submit" className="text-red-600 hover:underline">
                  削除
                </button>
              </form>
            </div>
          )}
        </li>
      ))}
    </ol>
  );
}
