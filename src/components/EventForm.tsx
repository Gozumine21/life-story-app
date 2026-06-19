import { EVENT_CATEGORIES } from "@/lib/constants";
import type { LifeEvent } from "@/generated/prisma/client";

function toDateInputValue(date: Date | null | undefined) {
  if (!date) return "";
  return date.toISOString().slice(0, 10);
}

export default function EventForm({
  action,
  defaultEvent,
  submitLabel,
}: {
  action: (formData: FormData) => void | Promise<void>;
  defaultEvent?: LifeEvent;
  submitLabel: string;
}) {
  return (
    <form action={action} className="space-y-4">
      <div>
        <label className="block text-xs font-medium text-zinc-600">タイトル</label>
        <input
          name="title"
          required
          defaultValue={defaultEvent?.title}
          className="mt-1 w-full rounded border border-zinc-300 px-3 py-2 text-sm"
        />
      </div>

      <div>
        <label className="block text-xs font-medium text-zinc-600">詳細説明</label>
        <textarea
          name="description"
          rows={4}
          defaultValue={defaultEvent?.description ?? ""}
          className="mt-1 w-full rounded border border-zinc-300 px-3 py-2 text-sm"
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-medium text-zinc-600">カテゴリ</label>
          <select
            name="category"
            defaultValue={defaultEvent?.category ?? EVENT_CATEGORIES[0]}
            className="mt-1 w-full rounded border border-zinc-300 px-3 py-2 text-sm"
          >
            {EVENT_CATEGORIES.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-xs font-medium text-zinc-600">場所(任意)</label>
          <input
            name="location"
            defaultValue={defaultEvent?.location ?? ""}
            className="mt-1 w-full rounded border border-zinc-300 px-3 py-2 text-sm"
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-medium text-zinc-600">開始日</label>
          <input
            type="date"
            name="startDate"
            required
            defaultValue={toDateInputValue(defaultEvent?.startDate)}
            className="mt-1 w-full rounded border border-zinc-300 px-3 py-2 text-sm"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-zinc-600">終了日(任意)</label>
          <input
            type="date"
            name="endDate"
            defaultValue={toDateInputValue(defaultEvent?.endDate)}
            className="mt-1 w-full rounded border border-zinc-300 px-3 py-2 text-sm"
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-medium text-zinc-600">
            感情評価 (-5: つらい 〜 +5: 嬉しい)
          </label>
          <input
            type="number"
            name="emotionScore"
            min={-5}
            max={5}
            required
            defaultValue={defaultEvent?.emotionScore ?? 0}
            className="mt-1 w-full rounded border border-zinc-300 px-3 py-2 text-sm"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-zinc-600">感情ラベル(任意)</label>
          <input
            name="emotionLabel"
            placeholder="例: 達成感、不安"
            defaultValue={defaultEvent?.emotionLabel ?? ""}
            className="mt-1 w-full rounded border border-zinc-300 px-3 py-2 text-sm"
          />
        </div>
      </div>

      <button
        type="submit"
        className="rounded bg-zinc-900 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-700"
      >
        {submitLabel}
      </button>
    </form>
  );
}
