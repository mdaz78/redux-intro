# 🏦 Redux Intro - React-Redux Bank Demo

A demonstration project showcasing Redux state management in a React application. This project implements a simple banking application to illustrate core Redux concepts including actions, reducers, and the Redux store.

## 🎯 Project Overview

This project demonstrates how to use Redux for state management in a React application through a banking interface where users can:

- Create a customer account
- Deposit and withdraw money
- Request and pay loans
- View account balance and customer information

## 🚀 Features

- **Customer Management**: Create customers with full name and national ID
- **Account Operations**:
  - Deposit funds
  - Withdraw funds
  - Request loans with purpose
  - Pay back loans
- **Real-time Balance Display**: View current balance, loan amount, and loan purpose
- **Redux State Management**: Centralized state management using Redux store

## 📁 Project Structure

```
src/
├── features/
│   ├── accounts/
│   │   ├── accountSlice.js      # Account reducer and actions
│   │   ├── AccountOperations.jsx # Account UI operations
│   │   └── BalanceDisplay.jsx    # Balance display component
│   └── customers/
│       ├── customerSlice.js      # Customer reducer and actions
│       ├── CreateCustomer.jsx    # Customer creation form
│       └── Customer.jsx          # Customer display component
├── store.js                      # Redux store configuration
├── App.jsx                       # Main application component
└── main.jsx                      # Application entry point
```

## 🛠️ Technologies Used

- **React** (v19.2.0) - UI library
- **Redux** (v5.0.1) - State management
- **React-Redux** (v9.2.0) - React bindings for Redux
- **Vite** (v7.2.4) - Build tool and dev server

## 📚 Redux Concepts Demonstrated

1. **Store Configuration**: Creating a Redux store with `createStore` and `combineReducers`
2. **Reducers**: Separate reducers for accounts and customers
3. **Actions**: Action creators for various operations (deposit, withdraw, loan, etc.)
4. **Selectors**: Using `useSelector` hook to read state
5. **Dispatching Actions**: Using `useDispatch` hook to trigger state changes
6. **State Slices**: Organizing Redux logic by feature (accounts, customers)

## 🚦 Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Clone the repository
2. Install dependencies:

```bash
npm install
```

### Running the Application

Start the development server:

```bash
npm run dev
```

The application will open at `http://localhost:5173` (or the next available port).

### Other Scripts

- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 📖 Learning Resources

This project is part of **The Ultimate React Course 2025: React, Next.js, Redux and More** on Udemy, demonstrating practical Redux implementation patterns.

## 📝 Note

This is a learning/demo project focused on understanding Redux fundamentals. It uses the classic Redux pattern with `createStore` and manual reducer composition to illustrate core concepts before potentially moving to Redux Toolkit in production applications.
