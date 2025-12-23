import { PieChart, Pie, Cell, Tooltip, Legend } from "recharts";

const data = [
  { name: "Working Assets", value: 180 },
  { name: "Not Working Assets", value: 7 },
  { name: "Discarded", value: 13 },
];

const COLORS = ["#1e40af", "#ec4899", "#38bdf8"];

const AssetPieChart = () => {
  return (
    <div className="bg-white p-4  shadow rounded-3xl">
      <h4 className="font-semibold mb-2 text-sm">Assets Status</h4>

      <PieChart width={260} height={250}>
        <Pie
          data={data}
          cx="50%"
          cy="50%"
          innerRadius={50}
          outerRadius={80}
          dataKey="value"
        >
          {data.map((_, index) => (
            <Cell key={index} fill={COLORS[index]} />
          ))}
        </Pie>
        <Tooltip />
        <Legend />
      </PieChart>
    </div>
  );
};

export default AssetPieChart;
