import React from "react";
import "../css/sidebar.css";
import logo from "../assets/img/logo01.png";

function Sidebar() {
  return (
    <div className="sidebar">
      {/* Logo */}
      <div className="sidebar-logo">
        <img className="logo-img" src={logo} alt="Logo" />
        <span className="logo-text">AlexLms</span>
      </div>

      {/* Menu */}
      <ul className="sidebar-menu">
        <li>Dashboard</li>
        <li>Lớp học</li>
        <li>Đã lưu</li>
        <li className="setting-item">Cài đặt</li>
      </ul>

      {/* Avatar (mobile) */}
      <div className="sidebar-avatar">
        <div className="avatar-circle">A</div>
      </div>

      {/* Logout (desktop only) */}
      <div className="sidebar-logout">
        <button>Đăng xuất</button>
      </div>
    </div>
  );
}

export default Sidebar;
