import React from "react";

const InsightsPanel = ({ transactions }) => {
  const categoryTotals = {};

  transactions.forEach((t) => {
    if (t.type === "expense") {
      categoryTotals[t.category] =
        (categoryTotals[t.category] || 0) + t.amount;
    }
  });

  let topCategory = "";
  let maxAmount = 0;

  for (let key in categoryTotals) {
    if (categoryTotals[key] > maxAmount) {
      maxAmount = categoryTotals[key];
      topCategory = key;
    }
  }

  const monthlyTotals = {};

  transactions.forEach((t) => {
    const month = new Date(t.date).toLocaleString("default", {
      month: "short",
      year: "numeric",
    });

    monthlyTotals[month] = (monthlyTotals[month] || 0) + t.amount;
  });

  const months = Object.keys(monthlyTotals);
  const currentMonth = months[months.length - 1];
  const lastMonth = months[months.length - 2];

  const currentValue = monthlyTotals[currentMonth] || 0;
  const lastValue = monthlyTotals[lastMonth] || 0;

  const change =
    lastValue === 0
      ? 0
      : (((currentValue - lastValue) / lastValue) * 100).toFixed(1);

  let totalExpense = 0;
  let expenseCount = 0;

  transactions.forEach((t) => {
    if (t.type === "expense") {
      totalExpense += t.amount;
      expenseCount++;
    }
  });

  const avgExpense =
    expenseCount === 0 ? 0 : Math.round(totalExpense / expenseCount);

  let biggestExpense = 0;

  transactions.forEach((t) => {
    if (t.type === "expense" && t.amount > biggestExpense) {
      biggestExpense = t.amount;
    }
  });

  let currentMonthCount = 0;

  transactions.forEach((t) => {
    const month = new Date(t.date).toLocaleString("default", {
      month: "short",
      year: "numeric",
    });

    if (month === currentMonth) {
      currentMonthCount++;
    }
  });

  let totalIncome = 0;

  transactions.forEach((t) => {
    if (t.type === "income") totalIncome += t.amount;
    else totalExpense += t.amount;
  });

  const ratio =
    totalExpense === 0
      ? "—"
      : (totalIncome / totalExpense).toFixed(1);

  let incomeThisMonth = 0;
  let expenseThisMonth = 0;

  transactions.forEach((t) => {
    const month = new Date(t.date).toLocaleString("default", {
      month: "short",
      year: "numeric",
    });

    if (month === currentMonth) {
      if (t.type === "income") incomeThisMonth += t.amount;
      else expenseThisMonth += t.amount;
    }
  });

  const savings = incomeThisMonth - expenseThisMonth;

  return (
    <div className="text-white mt-6 bg-[#02092e] p-4 md:p-5 rounded-xl w-full sm:w-[320px] shadow-md shadow-indigo-800 hover:shadow-lg">
      
      <h2 className="text-base md:text-lg mb-4 text-gray-300">
        Insights
      </h2>

      {/* Top Spending */}
      <div className="mb-4">
        <p className="text-gray-400 text-xs md:text-sm mb-1">
          Top Spending
        </p>

        <div className="flex justify-between items-center">
          <span className="px-3 py-1 rounded-full bg-white/10 text-xs">
            {topCategory || "—"}
          </span>

          <span className="text-red-400 font-semibold text-sm md:text-base">
            ₹{maxAmount.toLocaleString()}
          </span>
        </div>
      </div>

      <div className="border-t border-white/10 my-3"></div>

      {/* Monthly */}
      <div className="mb-3">
        <div className="flex justify-between text-xs md:text-sm">
          <span className="text-gray-400">This Month</span>
          <span className="font-medium">
            ₹{currentValue.toLocaleString()}
          </span>
        </div>

        <div className="flex justify-between text-xs md:text-sm mt-1">
          <span className="text-gray-400">Last Month</span>
          <span className="font-medium">
            ₹{lastValue.toLocaleString()}
          </span>
        </div>
      </div>

      <div className="border-t border-white/10 my-3"></div>

      {/* Extra Insights */}
      <div className="space-y-2 text-xs md:text-sm">
        <div className="flex justify-between">
          <span className="text-gray-400">Avg Expense</span>
          <span className="font-medium">
            ₹{avgExpense.toLocaleString()}
          </span>
        </div>

        <div className="flex justify-between">
          <span className="text-gray-400">Biggest Expense</span>
          <span className="font-medium">
            ₹{biggestExpense.toLocaleString()}
          </span>
        </div>
      </div>

      <div className="border-t border-white/10 my-3"></div>

      <div className="space-y-2 text-xs md:text-sm">
        <div className="flex justify-between">
          <span className="text-gray-400">
            Transactions (This Month)
          </span>
          <span className="font-medium">{currentMonthCount}</span>
        </div>

        <div className="flex justify-between">
          <span className="text-gray-400">Income / Expense</span>
          <span className="font-medium">{ratio}x</span>
        </div>

        <div className="flex justify-between">
          <span className="text-gray-400">Savings</span>
          <span className="font-medium">
            ₹{savings.toLocaleString()}
          </span>
        </div>
      </div>

      {/* Change */}
      <div
        className={`text-xs md:text-sm font-medium mt-3 ${
          change >= 0 ? "text-green-400" : "text-red-400"
        }`}
      >
        {change >= 0 ? "▲" : "▼"} {change}%
      </div>

    </div>
  );
};

export default InsightsPanel;