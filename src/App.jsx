import Header from "./components/layout/Header";
import SummaryCard from "./components/dashboard/SummaryCard";
import { transactions } from "./data/transactions";
import TransactionsTable from "./components/transactions/TransactionsTable";
import PieChartUI from "./components/dashboard/PieChartUI";
import LineChartUI from "./components/dashboard/LineChartUI";
import InsightsPanel from "./components/dashboard/InsigthsPanel";
import { useState } from "react";

const App = () => {

  const [role, setRole] = useState("viewer");

  let income = 0;
  let expense = 0;
  let isMoney = true;

  transactions.forEach((t)=>{
    if(t.type === 'income'){
      income += t.amount;
    }else{
      expense += t.amount;
    }
  });

  let totalBalance = income - expense;
  let totalTransactions = transactions.length;

  

  return (
    <div className="bg-linear-to-br from-[#181d26] to-[#12132b] min-h-screen w-full px-4 md:px-8">
    
    <Header role={role} setRole={setRole} />

    {/* Summary Cards */}
    <div className="flex flex-wrap mt-4">
      <SummaryCard title="Total Income" value={income} type="income" isMoney={true} change="+6.5%" />
      <SummaryCard title="Total Expense" value={expense} type="expense" isMoney={true} change="-2.4%" />
      <SummaryCard title="Total Balance" value={totalBalance} type="balance" isMoney={true} change="+12.5%" />
      <SummaryCard title="Total Transactions" value={totalTransactions} type="transactions" isMoney={false} />
    </div>

    {/* Charts */}
    <div className="flex flex-col lg:flex-row gap-6 mt-6">
      <LineChartUI transactions={transactions} />
      <PieChartUI transactions={transactions} />
    </div>

    {/* Table + Insights */}
    <div className="flex flex-col lg:flex-row gap-6 items-start mt-10">
      <div className="w-full lg:w-[70%]">
        <TransactionsTable transactions={transactions} role={role} />
      </div>

      <div className="w-full lg:w-[30%]">
        <InsightsPanel transactions={transactions} />
      </div>
    </div>

  </div>
  );
};

export default App;
