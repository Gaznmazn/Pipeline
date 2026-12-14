import { ResponsiveContainer, PieChart, Pie, Legend, Cell } from "recharts";
import { JobsResponseStore } from "../stores/JobsResponse";
import { useEffect } from "react";

const COLOR = ["var(--success)", "var(--warn)", "var(--danger)"];

export function DataGraphResponse() {
  const store = JobsResponseStore((s) => s.response);
  useEffect(() => {}, [store]);

  const dataResponse = [
    {
      name: "Успешные",
      value: store.filter((item) => item.statusSearch === "Успех").length,
    },
    {
      name: "В ожидании",
      value: store.filter((item) => item.statusSearch === "В ожидании").length,
    },
    {
      name: "Проваленные",
      value: store.filter((item) => item.statusSearch === "Провалено").length,
    },
  ];

  return (
    <>
      <article className="border rounded-2xl w-max bg-surface border-border h-min p-2">
        <div className="min-h-38 border rounded-2xl border-border rounded-e-theme aspect-video ">
          <ResponsiveContainer>
            <PieChart
              data={dataResponse}
              margin={{ top: 20, right: -8.5, bottom: 20, left: 20 }}
            >
              <Legend
                layout="vertical"
                align="right"
                iconType="circle"
                iconSize={6}
                wrapperStyle={{ fontSize: "12px" }}
              />
              <Pie
                strokeWidth="1"
                type="monotone"
                dataKey="value"
                name="name"
                label={(p) => `${(p.percent! * 100).toFixed(0)}%`}
                data={dataResponse}
              >
                {dataResponse.map((_entry, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={COLOR[index % COLOR.length]}
                  />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div className="flex justify-center">
          <h3 className="text-text">Отклики</h3>
        </div>
      </article>
    </>
  );
}
