import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Legend,
  Cell,
  Tooltip,
} from "recharts";
const dataResponse = [
  { name: "Успешные", value: 15 },
  { name: "В ожидании", value: 5 },
  { name: "Проваленные", value: 30 },
];

const COLOR = ["green", "purple", "red"];

export function DataGraph() {
  return (
    <>
      <ResponsiveContainer>
        <PieChart data={dataResponse}>
          <Tooltip />
          <Legend />
          <Pie strokeWidth="2" type="monotone" dataKey="value" name="name">
            {dataResponse.map((_entry, index) => (
              <Cell key={`cell-${index}`} fill={COLOR[index % COLOR.length]} />
            ))}
          </Pie>
        </PieChart>
      </ResponsiveContainer>
    </>
  );
}
