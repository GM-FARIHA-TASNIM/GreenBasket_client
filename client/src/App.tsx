import { Routes, Route } from "react-router-dom";

import MainLayout from "./layouts/MainLayout";
import CustomerDashboardLayout from "./layouts/CustomerDashboardLayout";

import Home from "./pages/public/Home";
import Shop from "./pages/public/Shop";
import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";
import ForgotPassword from "./pages/auth/ForgotPassword";
import ProductDetails from "./pages/public/ProductDetails";
import Cart from "./pages/public/Cart";
import Checkout from "./pages/public/Checkout";

import CustomerDashboard from "./pages/customer/CustomerDashboard";
import MyOrders from "./pages/customer/MyOrders";
import OrderDetails from "./pages/customer/OrderDetails";
import CustomerProfile from "./pages/customer/CustomerProfile";

import GroceryAssistant from "./pages/public/GroceryAssistant";
import AdminDashboard from "./pages/admin/AdminDashboard";
import StoreManagerDashboard from "./pages/manager/StoreManagerDashboard";

function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/product/:id" element={<ProductDetails />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/checkout" element={<Checkout />} />

        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />

        <Route path="/dashboard" element={<CustomerDashboardLayout />}>
          <Route index element={<CustomerDashboard />} />
          <Route path="orders" element={<MyOrders />} />
          <Route path="orders/:id" element={<OrderDetails />} />
          <Route path="profile" element={<CustomerProfile />} />

          <Route path="/ai-assistant" element={<GroceryAssistant />} />
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/manager" element={<StoreManagerDashboard />} />
        </Route>
      </Route>
    </Routes>
  );
}

export default App;
