import React, { useState } from "react";
import { AiOutlinePlus } from "react-icons/ai";
import { FaCaretDown } from "react-icons/fa";

const TransactionsTable = ({ transactions, role }) => {
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("all");
  const [sortOption, setSortOption] = useState("date-newest");

  const filteredTransactions = transactions.filter((t) => {
    const categoryMatch = t.category
      .toLowerCase()
      .includes(search.toLowerCase());
    const typeMatch = typeFilter === "all" || t.type === typeFilter;

    return categoryMatch && typeMatch;
  });

  const sortedTransactions = [...filteredTransactions].sort((a, b) => {
    if (sortOption === "date-newest") {
      return new Date(b.date) - new Date(a.date);
    }
    if (sortOption === "date-oldest") {
      return new Date(a.date) - new Date(b.date);
    }
    if (sortOption === "amount-high-to-low") {
      return b.amount - a.amount;
    }
    if (sortOption === "amount-low-to-high") {
      return a.amount - b.amount;
    }
    return 0;
  });

  return (
    <div>
<div className="my-10 flex flex-wrap md:flex-nowrap items-center gap-4">
        <div className="relative w-full sm:w-auto">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search category..."
            className="bg-linear-to-r from-[#5c8bf9] to-[#7a5cf3] text-black text-sm font-bold px-4 py-2 w-full sm:w-auto rounded-full outline-none border border-white/10 focus:border-[#7C3AED] focus:ring-2 focus:ring-[#7C3AED]/30 transition placeholder:text-gray-800"
          />
        </div>

        <div className="relative w-full sm:w-auto">
          <select
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
            className="appearance-none bg-linear-to-r from-[#5c8bf9] to-[#7a5cf3] text-black text-sm font-bold px-4 py-2 pr-10 w-full sm:w-auto rounded-full outline-none border border-white/10 focus:border-[#7C3AED] focus:ring-2 focus:ring-[#7C3AED]/30 transition cursor-pointer"
          >
            <option value="all">All</option>
            <option value="income">Income</option>
            <option value="expense">Expense</option>
          </select>

          <span className="absolute right-3 top-1/2 -translate-y-1/2 text-black pointer-events-none">
            <FaCaretDown />
          </span>
        </div>

        <div className="relative w-full sm:w-auto">
          <select
            value={sortOption}
            onChange={(e) => setSortOption(e.target.value)}
            className="appearance-none bg-linear-to-r from-[#5c8bf9] to-[#7a5cf3] text-black text-sm font-bold px-4 py-2 pr-10 w-full sm:w-auto rounded-full outline-none border border-white/10 focus:border-[#7C3AED] focus:ring-2 focus:ring-[#7C3AED]/30 transition cursor-pointer"
          >
            <option value="date-newest">Date (Newest)</option>
            <option value="date-oldest">Date (Oldest)</option>
            <option value="amount-high-to-low">Amount (High to Low)</option>
            <option value="amount-low-to-high">Amount (Low to High)</option>
          </select>

          <span className="absolute right-3 top-1/2 -translate-y-1/2 text-black pointer-events-none">
            <FaCaretDown />
          </span>
        </div>

        <div className="w-full sm:w-auto flex justify-center sm:justify-end">
          {role === "admin" ? (
            <button className="flex items-center gap-2 bg-linear-to-r from-[#0ce85c] to-[#7a5cf3] text-black text-sm font-bold px-5 py-2 rounded-full shadow-md shadow-indigo-900/40 hover:scale-[1.03] focus:ring-2 focus:ring-[#7C3AED]/30 cursor-pointer transition-all duration-200">
              <span className="text-lg">
                <AiOutlinePlus />
              </span>
              Add Transaction
            </button>
          ) : (
            <div className="invisible">
              <button className="px-5 py-2">placeholder</button>
            </div>
          )}
        </div>
      </div>

      <div className="text-white my-5 max-h-80 overflow-auto bg-[#02092e] rounded-xl shadow-md shadow-indigo-800 hover:shadow-lg">
        
        <table className="w-full min-w-150 text-sm">
          
          <thead className="sticky top-0 bg-[#02092e]">
            <tr className="text-gray-400 border-b border-white/10">
              <th className="py-3 px-4 text-left">Date</th>
              <th className="py-3 px-4 text-left">Amount</th>
              <th className="py-3 px-4 text-left">Category</th>
              <th className="py-3 px-4 text-left">Type</th>
            </tr>
          </thead>

          <tbody>
            {sortedTransactions.map((t) => (
              <tr
                key={t.id}
                className="border-b border-white/5 hover:bg-white/5 transition"
              >
                <td className="py-3 px-4">{t.date}</td>

                <td
                  className={`py-3 px-4 font-medium ${
                    t.type === "income"
                      ? "text-green-400"
                      : "text-red-400"
                  }`}
                >
                  ${t.amount.toLocaleString()}
                </td>

                <td className="py-3 px-4">
                  <span className="px-3 py-1 rounded-full bg-white/10 text-xs">
                    {t.category}
                  </span>
                </td>

                <td className="py-3 px-4">
                  <span
                    className={`px-3 py-1 rounded-full text-xs ${
                      t.type === "income"
                        ? "bg-green-500/10 text-green-400"
                        : "bg-red-500/10 text-red-400"
                    }`}
                  >
                    {t.type}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>

        </table>
      </div>
    </div>
  );
};

export default TransactionsTable;