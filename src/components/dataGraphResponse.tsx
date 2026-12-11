import { ResponsiveContainer, PieChart, Pie, Legend, Cell } from "recharts";

const dataResponse = [
  { name: "Успешные", value: 15 },
  { name: "В ожидании", value: 5 },
  { name: "Проваленные", value: 30 },
];

const COLOR = ["var(--success)", "var(--warn)", "var(--danger)"];

export function DataGraphResponse() {
  return (
    <>
      <article className="border rounded-2xl w-max bg-surface border-border h-min p-2">
        <div className="min-h-38 border rounded-2xl border-border rounded-e-theme aspect-video ">
          <ResponsiveContainer>
            <PieChart data={dataResponse}>
              <Legend
                layout="vertical"
                align="right"
                verticalAlign="middle"
                iconType="circle"
                iconSize={8}
                wrapperStyle={{ fontSize: "12px" }}
              />
              <Pie
                strokeWidth="2"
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
