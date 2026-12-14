import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis } from "recharts";
import { FreelanceStore } from "../stores/FreelanceOrders";
import { useEffect } from "react";

export function DataFreelance() {
  const store = FreelanceStore((s) => s.response);
  useEffect(() => {}, [store]);
  const uniqueDates = [...new Set(store.map((order) => order.dateOrder))];

  const profitByDate = store.reduce<Record<string, number>>((acc, order) => {
    acc[order.dateOrder] =
      (acc[order.dateOrder] ?? 0) + (order.profit ? +order.profit : 0);
    return acc;
  }, {});

  const dataFreelance = uniqueDates.map((date) => ({
    date,
    totalProfit: profitByDate[date] ?? 0,
  }));

  return (
    <>
      <article className="border bg-surface rounded-2xl border-border w-max h-min p-2">
        <div className="min-h-38 border rounded-2xl border-border rounded-e-theme aspect-video p-4">
          <ResponsiveContainer>
            <BarChart
              data={dataFreelance.sort((a, b) => a.date.localeCompare(b.date))}
              margin={{ top: 10, right: 5, left: -10, bottom: -10 }}
            >
              <XAxis
                dataKey="date"
                fill="var(--muted)"
                interval={0}
                tick={{ fontSize: 10 }}
              />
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
