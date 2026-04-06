import React from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  CartesianGrid,
  ResponsiveContainer
} from "recharts";

const LineChartUI = ({ transactions }) => {
  // group by month
  const monthlyData = {};

  transactions.forEach((t) => {
    const month = new Date(t.date).toLocaleString("default", {
      month: "short",
    });

    if (!monthlyData[month]) {
      monthlyData[month] = { month, income: 0, expense: 0 };
    }

    if (t.type === "income") {
      monthlyData[month].income += t.amount;
    } else {
      monthlyData[month].expense += t.amount;
    }
  });

  const chartData = Object.values(monthlyData);

  return (
    <div className="text-white mt-6 bg-[#02092e] p-4 md:p-5 rounded-xl w-full shadow-md hover:shadow-lg shadow-indigo-800">
      
      <h2 className="text-base md:text-lg mb-4 text-gray-300">
        Monthly Trend
      </h2>

      <div className="w-full h-62.5 md:h-75">
        <ResponsiveContainer width="100%" height="100%">
          
          <LineChart
            data={chartData}
            margin={{ top: 10, right: 20, left: 10, bottom: 10 }}
          >
            <CartesianGrid
              stroke="rgba(255,255,255,0.08)"
              strokeDasharray="3 3"
            />

            <XAxis
              dataKey="month"
              tickMargin={10}
              stroke="#9CA3AF"
              tick={{ fill: "#9CA3AF", fontSize: 12 }}
            />

            <YAxis
              tickMargin={10}
              stroke="#9CA3AF"
              tick={{ fill: "#9CA3AF", fontSize: 12 }}
            />

            <Tooltip
              contentStyle={{
                backgroundColor: "#111827",
                border: "none",
                borderRadius: "10px",
                color: "white",
              }}
              formatter={(value) => `$${value.toLocaleString()}`}
            />

            <Legend verticalAlign="top" height={40} wrapperStyle={{ color: "#9CA3AF" }} />

            <Line
              type="monotone"
              dataKey="income"
              stroke="#22C55E"
              strokeWidth={3}
              dot={{ r: 3 }}
              activeDot={{ r: 6 }}
            />

            <Line
              type="monotone"
              dataKey="expense"
              stroke="#EF4444"
              strokeWidth={3}
              dot={{ r: 3 }}
              activeDot={{ r: 6 }}
            />
          </LineChart>

        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default LineChartUI;