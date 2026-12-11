import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis } from "recharts";

const dataFreelance = [
  { date: "6 дек", totalProfit: 5000, countOrder: 3 },
  { date: "7 дек", totalProfit: 4500, countOrder: 5 },
  { date: "8 дек", totalProfit: 15000, countOrder: 4 },
  { date: "9 дек", totalProfit: 500, countOrder: 1 },
  { date: "10 дек", totalProfit: 600, countOrder: 2 },
];

export function DataFreelance() {
  return (
    <>
      <article className="border bg-surface rounded-2xl border-border w-max h-min p-2">
        <div className="min-h-38 border rounded-2xl border-border rounded-e-theme aspect-video p-4">
          <ResponsiveContainer>
            <BarChart
              data={dataFreelance}
              margin={{ top: 10, right: 5, left: -10, bottom: -10 }}
            >
              <XAxis dataKey="date" fill="var(--muted)" />
              <YAxis fill="var(--muted)" />
              <Bar dataKey="totalProfit" fill="var(--c1)"></Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div className="flex justify-center">
          <h3 className="text-text">Заказы</h3>
        </div>
      </article>
    </>
  );
}
