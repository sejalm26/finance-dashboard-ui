# Finance Dashboard UI

A responsive finance dashboard built using React that allows users to visualize and understand their financial data through interactive UI components and charts.

This project was developed as part of a Frontend Developer Intern assignment to demonstrate frontend development skills such as component structuring, state management, and UI design.

---

## Features

### Dashboard Overview
- Summary cards displaying:
  - Total Income
  - Total Expenses
  - Total Balance
  - Total Transactions
- Line chart for time-based financial trends
- Pie chart for category-wise distribution

### Transactions Section
- Displays transaction details:
  - Date
  - Amount
  - Category
  - Type (Income / Expense)
- Functionalities:
  - Search transactions
  - Filter transactions
  - Sort transactions

### Role-Based UI (Simulated)
- Viewer role:
  - Read-only access
- Admin role:
  - UI prepared for extended interaction
- Role switching implemented via UI control

Note: Add/Edit functionality is not implemented but can be extended.

---

### Insights Section
- Displays useful financial insights such as:
  - Highest spending category
  - Basic spending observations

---

### Responsive Design
- Layout adapts across different screen sizes
- Optimized for usability on smaller devices

---

## Tech Stack

- React (Vite)
- Tailwind CSS
- Recharts
- React Hooks (useState)
- Static mock data

---

## Project Structure

src/
  components/
    common/
      RoleSwitcher.jsx
    dashboard/
      SummaryCard.jsx
      LineChartUI.jsx
      PieChartUI.jsx
      InsightsPanel.jsx
    layout/
      Header.jsx
    transactions/
      TransactionsTable.jsx
  data/
    transactions.js
  App.jsx
  main.jsx
  index.css

---

## Application Flow

- Transaction data is stored in a central file (transactions.js)
- App.jsx processes the data to calculate:
  - Total income
  - Total expenses
  - Net balance
  - Total number of transactions
- Processed data is passed to components via props
- Charts and UI update dynamically based on the data

---

## Design Approach

- Component-based architecture for modular and reusable code
- Clear separation between UI, logic, and data
- Focus on simplicity and readability
- Scalable structure for future enhancements

---

## Setup Instructions

npm install  
npm run dev  

---

## Requirement Mapping

- Dashboard Overview: Implemented using summary cards, line chart, and pie chart
- Transactions Section: Includes table with search, filtering, and sorting
- Role-Based UI: Viewer/Admin toggle implemented (UI-level simulation)
- Insights Section: InsightsPanel displays key observations
- State Management: Managed using React useState
- Responsive UI: Layout adapts across screen sizes

---

## Author

Sejal Mestry

---

## Note

This project is developed for evaluation purposes and focuses on frontend design, data handling, and component structuring.