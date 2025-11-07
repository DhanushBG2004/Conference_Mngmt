import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const data = [
  { month: "Jan", customers: 120 },
  { month: "Feb", customers: 200 },
  { month: "Mar", customers: 300 },
  { month: "Apr", customers: 400 },
  { month: "May", customers: 500 },
  { month: "Jun", customers: 650 },
];

function CustomerChart() {
  return (
    <div className="bg-[#02153d] rounded-xl p-6 shadow-lg">
      <h2 className="text-2xl font-bold text-white mb-4">Customer Growth</h2>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#2c3e50" />
          <XAxis dataKey="month" stroke="#00EED0" />
          <YAxis stroke="#00EED0" />
          <Tooltip contentStyle={{ backgroundColor: "#02153d", border: "none", color: "#00EED0" }} />
          <Line
            type="monotone"
            dataKey="customers"
            stroke="#00EED0"
            strokeWidth={3}
            dot={{ r: 5 }}
            activeDot={{ r: 8 }}
            animationDuration={1000}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

export default CustomerChart;
