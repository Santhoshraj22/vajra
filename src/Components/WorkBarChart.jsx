import { BarChart, Bar, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer } from "recharts";

const data = [
  { name: "Incidents", Open: 35, Closed: 20 },
  { name: "Work Order", Open: 5, Closed: 12 },
  { name: "Check Outs", Open: 10, Closed: 15 },
];

const WorkBarChart = () => {
  return (
    <div className="bg-white p-4 rounded-3xl shadow w-full">
      <h4 className="font-semibold mb-2 text-sm">Status Overview</h4>

      <div className="h-60 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 20, right: 20, left: 0, bottom: 20 }}>
            <XAxis dataKey="name" tick={{ fontSize: 12 }} />
            <YAxis tick={{ fontSize: 12 }} />
            <Tooltip />
            <Legend verticalAlign="top" align="right" iconType="circle" />
            <Bar dataKey="Open" fill="#1d4ed8" radius={[6, 6, 0, 0]} />
            <Bar dataKey="Closed" fill="#93c5fd" radius={[6, 6, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default WorkBarChart;
