import { useState } from "react";
import { useSnackbar } from "notistack";
import useLocalStorage from "./useLocalStorage";
import { getTotalsByCategory } from "./categories";
import SummaryCard from "./components/SummaryCard";
import ExpensePieChart from "./components/ExpensePieChart";
import ExpenseBarChart from "./components/ExpenseBarChart";
import ExpenseList from "./components/ExpenseList";
import IncomeModal from "./components/IncomeModal";
import ExpenseModal from "./components/ExpenseModal";

const DEFAULT_BALANCE = 5000;

// Avoid floating point results such as 0.30000000000000004
const roundMoney = (amount) => Math.round(amount * 100) / 100;

function App() {
  const [balance, setBalance] = useLocalStorage("balance", DEFAULT_BALANCE);
  const [expenses, setExpenses] = useLocalStorage("expenses", []);
  const [isIncomeOpen, setIsIncomeOpen] = useState(false);
  const [isExpenseOpen, setIsExpenseOpen] = useState(false);
  const [editingExpense, setEditingExpense] = useState(null);
  const { enqueueSnackbar } = useSnackbar();

  const totalExpenses = roundMoney(
    expenses.reduce((sum, expense) => sum + expense.price, 0)
  );
  const totalsByCategory = getTotalsByCategory(expenses);

  const openAddExpense = () => {
    setEditingExpense(null);
    setIsExpenseOpen(true);
  };

  const openEditExpense = (expense) => {
    setEditingExpense(expense);
    setIsExpenseOpen(true);
  };

  const handleAddIncome = (amount) => {
    setBalance(roundMoney(balance + amount));
    setIsIncomeOpen(false);
  };

  const handleSaveExpense = (details) => {
    // "required" on the input still accepts a title made only of spaces
    if (!details.title) {
      enqueueSnackbar("Please enter a title", { variant: "error" });
      return;
    }

    // When editing, the old price goes back to the wallet first
    const available = roundMoney(balance + (editingExpense?.price ?? 0));

    if (details.price > available) {
      enqueueSnackbar("You cannot spend more than your wallet balance", {
        variant: "error",
      });
      return;
    }

    if (editingExpense) {
      setExpenses(
        expenses.map((expense) =>
          expense.id === editingExpense.id ? { ...expense, ...details } : expense
        )
      );
    } else {
      setExpenses([{ id: Date.now(), ...details }, ...expenses]);
    }
    setBalance(roundMoney(available - details.price));
    setIsExpenseOpen(false);
  };

  const handleDeleteExpense = (expenseToDelete) => {
    setExpenses(expenses.filter((expense) => expense.id !== expenseToDelete.id));
    setBalance(roundMoney(balance + expenseToDelete.price));
  };

  return (
    <main className="app">
      <h1>Expense Tracker</h1>

      <section className="summary">
        <SummaryCard
          label="Wallet Balance"
          amount={balance}
          variant="income"
          buttonText="+ Add Income"
          onClick={() => setIsIncomeOpen(true)}
        />
        <SummaryCard
          label="Expenses"
          amount={totalExpenses}
          variant="expense"
          buttonText="+ Add Expense"
          onClick={openAddExpense}
        />
        <ExpensePieChart data={totalsByCategory} />
      </section>

      <div className="details">
        <section className="transactions">
          <h2>Recent Transactions</h2>
          <ExpenseList
            expenses={expenses}
            onEdit={openEditExpense}
            onDelete={handleDeleteExpense}
          />
        </section>
        <section className="top-expenses">
          <h2>Top Expenses</h2>
          <ExpenseBarChart data={totalsByCategory} />
        </section>
      </div>

      <IncomeModal
        isOpen={isIncomeOpen}
        onClose={() => setIsIncomeOpen(false)}
        onSubmit={handleAddIncome}
      />
      <ExpenseModal
        isOpen={isExpenseOpen}
        expense={editingExpense}
        onClose={() => setIsExpenseOpen(false)}
        onSubmit={handleSaveExpense}
      />
    </main>
  );
}

export default App;
