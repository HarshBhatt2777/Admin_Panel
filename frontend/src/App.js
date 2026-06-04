import React from "react";

import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Users from "./pages/Users";
import Products from "./pages/Products";
import Orders from "./pages/Orders";
import About from "./pages/About";

function App() {
  const userInfo = JSON.parse(
    localStorage.getItem(
      "userInfo"
    )
  );

  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={<Login />}
        />

        <Route
          path="/dashboard"
          element={
            userInfo ? (
              <Dashboard />
            ) : (
              <Navigate to="/" />
            )
          }
        />

        {/* ADMIN ONLY */}
        <Route
          path="/users"
          element={
            userInfo?.role ===
              "admin" ? (
              <Users />
            ) : (
              <Navigate to="/dashboard" />
            )
          }
        />

        <Route
          path="/products"
          element={
            userInfo?.role ===
              "admin" ? (
              <Products />
            ) : (
              <Navigate to="/dashboard" />
            )
          }
        />

        <Route
          path="/orders"
          element={
            userInfo?.role ===
              "admin" ? (
              <Orders />
            ) : (
              <Navigate to="/dashboard" />
            )
          }
        />

        <Route
          path="/about"
          element={<About />}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;