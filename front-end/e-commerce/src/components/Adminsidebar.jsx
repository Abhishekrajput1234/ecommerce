
import React from "react";
import { NavLink, useNavigate } from "react-router-dom";

export default function AdminSidebar() {

    const navigate = useNavigate();

    const menuItems = [
        { name: "Dashboard", path: "/adminlayout/dashboard", icon: "📊" },
        { name: "Products", path: "/adminlayout/products", icon: "📦" },
        { name: "Orders", path: "/adminlayout/orders", icon: "🛒" },
        { name: "Customers", path: "/adminlayout/customers", icon: "👥" },
        { name: "Categories", path: "/adminlayout/categories", icon: "🏷️" },
        { name: "Inventory", path: "/adminlayout/inventory", icon: "🏪" }
    ];

    const handleLogout = () => {
        localStorage.removeItem("adminToken");
        localStorage.removeItem("admin");

        navigate("/admin-login");
    };

    return (
        <div className="w-64 min-h-screen bg-gray-900 text-white flex flex-col">

            {/* Logo / Heading */}
            <div className="p-6 text-center border-b border-gray-700">

    

                <p className="text-gray-200 text-xl mt-1">
                    Admin Panel
                </p>

            </div>

            {/* Menu Items */}
            <div className="flex-1 p-4">

                <p className="text-gray-500 text-xs uppercase font-semibold mb-4 px-3">
                    Main Menu
                </p>

                <nav className="flex flex-col gap-2">

                    {menuItems.map((item, index) => (

                        <NavLink
                            key={index}
                            to={item.path}
                            className={({ isActive }) =>
                                `flex items-center gap-3 px-4 py-3 rounded-lg border-b border-gray-700 transition duration-200
                                ${
                                    isActive
                                    ? "bg-red-600 text-white shadow-lg"
                                    : "text-gray-300 hover:bg-gray-800 hover:text-white"
                                }`
                            }
                        >

                            <span className="text-lg">
                                {item.icon}
                            </span>

                            <span className="font-medium">
                                {item.name}
                            </span>

                        </NavLink>

                    ))}

                </nav>

            </div>

            {/* Logout */}
            <div className="p-4 border-t border-gray-700">

                <button
                    onClick={handleLogout}
                    className="w-full flex items-center gap-3 px-4 py-3 text-gray-300 hover:bg-red-600 hover:text-white rounded-lg transition duration-200"
                >

                    <span className="text-lg">🚪</span>

                    <span className="font-medium">
                        Logout
                    </span>

                </button>

            </div>

        </div>
    );
}
