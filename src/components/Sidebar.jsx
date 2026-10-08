import React from "react";
import { NavLink } from "react-router-dom";
import { SideFooter } from "./Footer";

const menuClass = ({ isActive }) =>
  `flex items-center rounded-xl p-3 space-x-2 text-sm font-medium transition ${
    isActive
      ? "bg-green-700 text-white"
      : "text-gray-600 hover:bg-green-500 hover:text-white"
  }`;

function Sidebar() {
  return (
    <div className="fixed left-0 top-0 flex h-screen w-64 flex-col border-r bg-white">
      {/* Logo */}
      <div className="flex h-16 items-center border-b px-6">
        <h1 className="text-xl font-bold">My Dashboard</h1>
      </div>

      <div className="mt-6 px-4" id="sidebar-menu">
        <ul className="space-y-3" id="menu-list">
          <li>
            <NavLink className={menuClass} id="menu-1" to="/">Dashboard</NavLink>
          </li>
          <li>
            <NavLink className={menuClass} id="menu-2" to="/customer">Test 1</NavLink>
          </li>
          <li>
            <NavLink className={menuClass} id="menu-3" to="/order">Test 2</NavLink>
          </li>
        </ul>
      </div>

      <div className="mt-auto">
        <SideFooter />
      </div>
    </div>
  );
}

export default Sidebar;