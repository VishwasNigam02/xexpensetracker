import { FiFilm, FiMapPin } from "react-icons/fi";
import { PiPizza } from "react-icons/pi";

export const CATEGORIES = [
  { value: "food", label: "Food", color: "#A000FF", Icon: PiPizza },
  { value: "entertainment", label: "Entertainment", color: "#FF9304", Icon: FiFilm },
  { value: "travel", label: "Travel", color: "#FDE006", Icon: FiMapPin },
];

export const getCategory = (value) =>
  CATEGORIES.find((category) => category.value === value) || CATEGORIES[0];

export const getTotalsByCategory = (expenses) =>
  CATEGORIES.map(({ value, label, color }) => ({
    name: label,
    color,
    total: expenses
      .filter((expense) => expense.category === value)
      .reduce((sum, expense) => sum + expense.price, 0),
  }));

// Text version of the charts for screen readers
export const describeTotals = (totals) =>
  totals.map(({ name, total }) => `${name} ₹${total}`).join(", ");
