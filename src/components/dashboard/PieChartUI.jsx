import React from "react";
import { PieChart, Pie, Tooltip, Cell, Legend, ResponsiveContainer } from "recharts";

const PieChartUI = ({ transactions }) => {
  const COLORS = [
    "#4c1d95",
    "#5b21b6",
    "#6d28d9",
    "#7c3aed",
    "#8b5cf6",
    "#a78bfa",
    "#c4b5fd",
    "#ddd6fe",
  ];

  const categoryTotals = {};

  transactions.forEach((t) => {
    if (t.type === "expense") {
      categoryTotals[t.category] =
        (categoryTotals[t.category] || 0) + t.amount;
    }
  });

  const pieData = Object.keys(categoryTotals).map((key) => ({
    name: key,
    value: categoryTotals[key],
  }));

  return (
    <div className="text-white mt-6 bg-[#02092e] p-4 md:p-5 rounded-xl w-full shadow-md hover:shadow-lg shadow-indigo-800">
      
      <h2 className="text-base md:text-lg mb-4 text-gray-300">
        Spending Breakdown
      </h2>

      <div className="w-full h-87.5 md:h-75">
        <ResponsiveContainer width="100%" height="100%">
          
          <PieChart>
            <Pie
              data={pieData}
              dataKey="value"
              nameKey="name"
              cx="50%"
              cy="50%"
              innerRadius={50}
              outerRadius={90}
              paddingAngle={3}
              cornerRadius={3}
              labelLine={false}
              label={({ percent }) =>
                `${(percent * 100).toFixed(0)}%`
              }
            >
              {pieData.map((entry, index) => (
                <Cell
                  key={index}
                  fill={COLORS[index % COLORS.length]}
                  stroke="none"
                />
              ))}
            </Pie>

            <Tooltip
              contentStyle={{
                backgroundColor: "#111827",
                border: "none",
                borderRadius: "10px",
                color: "white",
              }}
              formatter={(value) => `₹${value.toLocaleString()}`}
            />

            <Legend
              verticalAlign="bottom"
              wrapperStyle={{
                color: "#9CA3AF",
                fontSize: "12px",
              }}
            />
          </PieChart>

        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default PieChartUI;