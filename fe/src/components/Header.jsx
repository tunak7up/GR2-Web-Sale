import React from "react";
import { NavLink, Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

function Header() {
  // TODO: Số lượng giỏ hàng này cần được lấy từ API hoặc Context khi có auth
  const { totalItems } = useCart(); // Lấy số lượng từ Context

  return (
    <header>
      <div className="container">
        <div className="navbar">
          <div className="logo">
            <Link to="/">
              <i className="fas fa-laptop-code"></i> Tech<span>Zone</span>
            </Link>
          </div>
          <nav className="nav-links">
            <NavLink to="/" end>
              Trang chủ
            </NavLink>
            <NavLink to="/products">Danh sách sản phẩm</NavLink>
          </nav>
          <div className="nav-icons">
            <Link to="/login" title="Đăng nhập">
              <i className="fas fa-user"></i>
            </Link>
            <Link to="/account" title="Thông tin khách hàng">
              <i className="fa-solid fa-id-card"></i>
            </Link>
            <Link
              to="/cart"
              title="Giỏ hàng"
              className={`cart-icon ${totalItems > 0 ? "active" : ""}`}
            >
              <i className="fas fa-shopping-cart"></i>
              {totalItems > 0 && (
                <span className="cart-count">{totalItems}</span>
              )}
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;
