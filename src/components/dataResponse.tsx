import { ResponsiveContainer, LineChart, Line, XAxis, YAxis } from "recharts";

const dataFrelance = [
  { date: "6 дек", countResponse: 7 },
  { date: "7 дек", countResponse: 10 },
  { date: "8 дек", countResponse: 4 },
  { date: "9 дек", countResponse: 0 },
  { date: "10 дек", countResponse: 9 },
];

export function DataResponse() {
  return (
    <>
      <article className="border bg-surface rounded-2xl border-border w-max h-min p-2">
        <div className="min-h-38 border rounded-2xl border-border rounded-e-theme aspect-video p-4">
          <ResponsiveContainer>
            <LineChart
              data={dataFrelance}
              margin={{ top: 10, right: 5, left: -35, bottom: -10 }}
            >
              <XAxis dataKey="date" fill="var(--muted)" />
              <YAxis fill="var(--muted)" />
              <Line dataKey="countResponse" fill="var(--c2)"></Line>
            </LineChart>
          </ResponsiveContainer>
        </div>
        <div className="flex justify-center">
          <h3 className="text-text">Динамика откликов</h3>
        </div>
      </article>
    </>
  );
}
