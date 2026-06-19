"use client";

import {
  CartesianGrid,
  Line,
  LineChart,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

type EmotionPoint = {
  date: string;
  title: string;
  emotionScore: number;
  emotionLabel: string | null;
};

export default function EmotionChart({ points }: { points: EmotionPoint[] }) {
  if (points.length === 0) {
    return (
      <p className="text-sm text-zinc-500">表示できる感情データがありません。</p>
    );
  }

  return (
    <ResponsiveContainer width="100%" height={240}>
      <LineChart data={points} margin={{ top: 8, right: 16, left: -16, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#e4e4e7" />
        <XAxis dataKey="date" tick={{ fontSize: 11 }} />
        <YAxis domain={[-5, 5]} tick={{ fontSize: 11 }} allowDecimals={false} />
        <ReferenceLine y={0} stroke="#a1a1aa" />
        <Tooltip
          formatter={(value, _name, item) => [
            `${value} (${item.payload.emotionLabel ?? "—"})`,
            item.payload.title,
          ]}
        />
        <Line
          type="monotone"
          dataKey="emotionScore"
          stroke="#8b5cf6"
          strokeWidth={2}
          dot={{ r: 3 }}
          activeDot={{ r: 5 }}
        />
      </LineChart>
    </ResponsiveContainer>
  );
}
