# React + Bootstrap Admin Dashboard

A production-ready Admin Dashboard built with React, Vite, and Bootstrap 5.

## Features

- **Dashboard**: Visual analytics with Recharts and summary cards.
- **Products Management**: Full CRUD operations with LocalStorage persistence.
- **Orders Management**: Order listing and status updates.
- **Customers**: Read-only customer list.
- **Authentication**: Simple login system with protected routes.

## Tech Stack

- React 18
- Vite
- Bootstrap 5
- React Router v6
- Recharts
- React Icons

## Installation

1.  Clone the repository (or unzip the project).
2.  Navigate to the project directory:
    ```bash
    cd react-pannel
    ```
3.  Install dependencies:
    ```bash
    npm install
    ```
4.  Start the development server:
    ```bash
    npm run dev
    ```

## Login Credentials

- **Email**: `admin@example.com`
- **Password**: `admin123`

## Project Structure

- `src/components`: Reusable components (PrivateRoute).
- `src/layout`: Layout components (Sidebar, Navbar, MainLayout).
- `src/pages`: Page components (Dashboard, Products, Orders, Customers, Login).
- `src/data`: Dummy data for initialization.
- `src/utils`: Utility functions (LocalStorage helper).
