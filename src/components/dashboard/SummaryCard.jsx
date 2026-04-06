import React from "react";
import { FiArrowUpRight, FiArrowDownRight, FiList } from "react-icons/fi";
import { HiOutlineWallet } from "react-icons/hi2";

const SummaryCard = ({ title, value, isMoney, type, change }) => {

  const getIcon = () => {
    if (type === "income")
      return <FiArrowUpRight className="text-green-400 text-4xl" />;

    if (type === "expense")
      return <FiArrowDownRight className="text-red-400 text-4xl" />;

    if (type === "transactions")
      return <FiList className="text-yellow-400 text-4xl" />;

    return <HiOutlineWallet className="text-purple-400 text-4xl" />;
  };

  const getChangeColor = () => {
    if (type === "income") return "text-green-400";
    if (type === "expense") return "text-red-400";
    return "text-gray-400";
  };

  return (
  <div className="text-white bg-linear-to-br from-[#292300] to-[#020f4f] border-zinc-900 border-2 shadow-lg shadow-indigo-800 w-full sm:w-[48%] lg:w-[23%] m-2 px-4 py-4 rounded-xl flex flex-col gap-3 hover:shadow-xl hover:shadow-indigo-500 transition hover:scale-105 cursor-pointer">
    
    {/* Top */}
    <div className="flex justify-between items-center">
      <h2 className="text-base md:text-lg opacity-80">{title}</h2>
      <div className="text-3xl md:text-4xl">
        {getIcon()}
      </div>
    </div>

    {/* Value */}
    <h2 className="text-2xl md:text-3xl font-semibold">
      {isMoney ? `$${value.toLocaleString()}` : value.toLocaleString()}
    </h2>

    {/* Change */}
    <p className={`text-sm ${getChangeColor()}`}>
      {change}
    </p>

  </div>
);
};

export default SummaryCard;