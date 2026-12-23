# Expense Tracker

A React app for managing a wallet balance and tracking expenses by category.

**Live site:** https://xexpensetracker-rose.vercel.app

## Features

- **Wallet balance:** starts at ₹5000, and you can add income at any time.
- **Expenses:** add, edit and delete expenses with a title, price, category and date. The balance updates straight away.
- **Spending limit:** an alert appears if an expense costs more than the wallet balance.
- **Charts:** a pie chart shows each category's share of spending, and a bar chart compares the totals.
- **Saved data:** the balance and expenses stay after a page refresh.
- **Responsive layout:** works on desktop, tablet and mobile screens.

## Built with

| Package | Used for |
| --- | --- |
| [React](https://react.dev) (Create React App) | User interface |
| [Recharts](https://recharts.org) | Pie and bar charts |
| [react-modal](https://reactcommunity.org/react-modal/) | Add and edit forms |
| [notistack](https://notistack.com) | Alerts |
| [React Icons](https://react-icons.github.io/react-icons/) | Icons |

## Run it locally

You need [Node.js](https://nodejs.org) 18 or later.

```bash
git clone https://github.com/VishwasNigam02/xexpensetracker.git
cd xexpensetracker
npm install
npm start
```

The app opens at http://localhost:3000. To create a production build, run `npm run build`.

## Project structure

```
src/
├── index.js                  Starts the app and sets up modals and alerts
├── App.js                    Holds the balance and expenses, and all the actions on them
├── App.css                   Styles, including the tablet and mobile layouts
├── categories.js             Category names, colors, icons and totals
├── useLocalStorage.js        useState that also saves to localStorage
└── components/
    ├── SummaryCard.js        Wallet Balance and Expenses cards
    ├── IncomeModal.js        Add Balance form
    ├── ExpenseModal.js       Form to add or edit an expense
    ├── ExpenseList.js        Recent transactions
    ├── ExpensePieChart.js    Share of spending by category
    └── ExpenseBarChart.js    Total spending by category
```

## How it works

- `App.js` keeps the balance and expenses in state and passes them down to the components.
- Adding an expense subtracts its price from the balance. Deleting it adds the price back.
- When you edit an expense, its old price is returned to the balance before the new price is checked.
- Data is stored in the browser's `localStorage` under the keys `balance` and `expenses`. Clearing the site data resets the app.

To add a category, add one entry to the `CATEGORIES` list in `src/categories.js`. The form, list and charts all read from it.
