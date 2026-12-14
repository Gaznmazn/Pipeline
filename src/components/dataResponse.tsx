import { ResponsiveContainer, LineChart, Line, XAxis, YAxis } from "recharts";
import { JobsResponseStore } from "../stores/JobsResponse";
import { useEffect } from "react";
import type { Company } from "../types/types";

export function DataResponse() {
  const store = JobsResponseStore((s) => s.response);

  useEffect(() => {}, [store]);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const counts = store.reduce((acc: any, item: Company) => {
    acc[item.dateSearch] = (acc[item.dateSearch] || 0) + 1;
    return acc;
  }, {});

  const dataDate = Object.entries(counts).map(([date, countResponse]) => ({
    date,
    countResponse,
  }));

  return (
    <>
      <article className="border bg-surface rounded-2xl border-border w-max h-min p-2">
        <div className="min-h-38 border rounded-2xl border-border rounded-e-theme aspect-video p-4">
          <ResponsiveContainer>
            <LineChart
              data={dataDate.sort((a, b) => a.date.localeCompare(b.date))}
              margin={{ top: 10, right: 25, left: -35, bottom: -5 }}
            >
              <XAxis
                dataKey="date"
                fill="var(--muted)"
                interval={0}
                tick={{ fontSize: 10 }}
              />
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
