import React from "react";
// === MỚI: Thêm 'Outlet' ===
import { Routes, Route, Outlet } from "react-router-dom";

// Layouts & Pages
import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import CategoryPage from "./pages/CategoryPage";
import ProductDetailPage from "./pages/ProductDetailPage";

// === MỚI: Import 2 component của Admin ===
import AdminHeader from "./components/AdminHeader";
import InventoryPage from "./pages/InventoryPage";
import AddProductPage from "./pages/AddProductPage";
// ======================================
import CartPage from "./pages/CartPage";
import CheckoutPage from "./pages/CheckoutPage";
import PaymentPage from "./pages/PaymentPage";
import OrderConfirmationPage from "./pages/OrderConfirmationPage";
import TechTaskPage from './pages/TechTaskPage';

import "./App.css";

// === MỚI: Tạo Layout cho trang User/Công khai ===
const UserLayout = () => (
  <>
    <Header />
    <main>
      <Outlet /> {/* Đây là nơi các trang con (Home, Category...) sẽ render */}
    </main>
    <Footer />
  </>
);

// === MỚI: Tạo Layout cho trang Admin ===
const AdminLayout = () => (
  <>
    <AdminHeader />
    <main>
      <Outlet /> {/* Đây là nơi các trang admin (InventoryPage...) sẽ render */}
    </main>
    <Footer /> {/* Bạn có thể dùng Footer chung hoặc AdminFooter */}
  </>
);

function App() {
  return (
    <div className="App">
      <Routes>
        {/* === CÁC ROUTE CÔNG KHAI (dùng UserLayout) === */}
        <Route path="/" element={<UserLayout />}>
          <Route index element={<Home />} />
          <Route path="products" element={<CategoryPage />} />
          <Route
            path="products/category/:categoryId"
            element={<CategoryPage />}
          />
          <Route path="product/:productId" element={<ProductDetailPage />} />
          {/* Thêm các route user khác ở đây (cart, login...) */}
          <Route path="cart" element={<CartPage />} />
          <Route path="checkout" element={<CheckoutPage />} />
          <Route path="payment" element={<PaymentPage />} />
          <Route
            path="order-confirmation"
            element={<OrderConfirmationPage />}
          />
        </Route>

        {/* === CÁC ROUTE ADMIN (dùng AdminLayout) === */}
        <Route path="/admin" element={<AdminLayout />}>
          {/* <Route index element={<AdminDashboard />} /> {/* Trang chủ admin */}
          <Route path="inventory" element={<InventoryPage />} />
          <Route path="products/new" element={<AddProductPage />} />
          <Route path="tasks" element={<TechTaskPage />} />
        </Route>
      </Routes>
    </div>
  );
}

export default App;
