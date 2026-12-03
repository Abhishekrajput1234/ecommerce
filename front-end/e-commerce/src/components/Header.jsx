
import { useState } from 'react';

import MenuIcon from '@mui/icons-material/Menu';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';

import { Link } from 'react-router-dom';
import { FaShoppingCart } from "react-icons/fa";

export default function Header({ cart }) {

    const [open, setOpen] = useState(false);
    const [categoryOpen, setCategoryOpen] = useState(false);

    const categories = [
        { name: "Boys", path: "/category/Boys" },
        { name: "Girls", path: "/category/Girls" },
        { name: "Electronics", path: "/category/Electronics" }
    ];

    return (
        <div className="top-0 left-0 w-full bg-gray-50 shadow-sm z-50">

            <div className="max-w-7xl mx-auto flex items-center py-3 px-6">

                {/* Left */}
                <div className="flex-1">
                    <Link to="/">
                        <h3 className="text-gray-800 font-bold text-2xl">
                            🛒 ShopEasy
                        </h3>
                    </Link>
                </div>

                {/* Center */}
                <ul className="hidden md:flex flex-1 items-center justify-center gap-10 font-semibold text-gray-700 capitalize">

                    <li>
                        <Link to="/" className="hover:text-blue-600">
                            Home
                        </Link>
                    </li>

                    {/* Category Dropdown */}
                
{/* Category Dropdown */}

<li className="relative">

    <button
        onClick={() => setCategoryOpen(!categoryOpen)}
        className={`flex items-center gap-1 transition-all duration-200
        ${categoryOpen ? "text-blue-600" : "text-gray-700"}
        hover:text-blue-600`}
    >
        Category

        <span className={`text-xs transition-transform duration-200
        ${categoryOpen ? "rotate-180" : ""}`}>
            ▼
        </span>
    </button>

    {categoryOpen && (

        <div className="absolute top-full left-1/2 -translate-x-1/2 mt-3
        w-56 bg-white rounded-xl shadow-xl border border-gray-100
        p-2 z-50">

            {/* Dropdown Heading */}
            <p className="text-xs font-bold text-gray-400
            uppercase tracking-wider px-3 py-2">
                Shop by Category
            </p>

            <div className="border-t border-gray-100 mb-1"></div>

            {categories.map((item, index) => (

                <Link
                    key={index}
                    to={item.path}
                    onClick={() => setCategoryOpen(false)}
                    className="flex items-center justify-between
                    px-3 py-3 rounded-lg text-gray-700
                    font-medium text-sm
                    hover:bg-blue-50 hover:text-blue-600
                    transition-all duration-200 group"
                >

                    <span>{item.name}</span>

                    <span className="text-gray-400
                    group-hover:text-blue-600
                    group-hover:translate-x-1
                    transition-all duration-200">
                        →
                    </span>

                </Link>

            ))}

        </div>

    )}

</li>


                    <li>
                        <Link to="/about" className="hover:text-blue-600">
                            About
                        </Link>
                    </li>

                    <li>
                        <Link to="/contact" className="hover:text-blue-600">
                            Contact
                        </Link>
                    </li>

                </ul>

                {/* Right */}
                <div className="hidden md:flex flex-1 justify-end items-center gap-6">

                    <Link to="/cart" className="relative inline-block">

                        <FaShoppingCart className="text-xl text-gray-800 hover:text-blue-600" />

                        {cart.length > 0 && (
                            <span className="absolute -top-2 -right-2 bg-red-600 text-white text-xs font-bold rounded-full w-4 h-4 flex items-center justify-center shadow-lg">
                                {cart.length}
                            </span>
                        )}

                    </Link>

                    <Link to="/wishlist" className="hover:text-blue-600">
                        <FavoriteBorderIcon />
                    </Link>

                    <Link to="/register" className="hover:text-blue-600">
                        <AccountCircleIcon />
                    </Link>

                </div>

                {/* Mobile Menu */}
                <div
                    className="md:hidden text-xl cursor-pointer"
                    onClick={() => setOpen(!open)}
                >
                    <MenuIcon />
                </div>

            </div>

            {/* Mobile Navigation */}
            {open && (

                <div className="mb-1 border-t border-gray-300">

                    <ul className="md:hidden flex flex-col text-center p-3 gap-3 items-center font-bold capitalize">

                        <li>
                            <Link to="/" onClick={() => setOpen(false)}>
                                Home
                            </Link>
                        </li>

                        {/* Mobile Category Dropdown */}
                        <li className="w-full">

                            <button
                                onClick={() => setCategoryOpen(!categoryOpen)}
                                className="flex items-center justify-center gap-2 w-full"
                            >
                                Category ▼
                            </button>

                            {categoryOpen && (
                                <ul className="mt-2 bg-gray-100 rounded-md py-2">

                                    {categories.map((item, index) => (
                                        <li key={index} className="py-2">
                                            <Link
                                                to={item.path}
                                                onClick={() => {
                                                    setCategoryOpen(false);
                                                    setOpen(false);
                                                }}
                                            >
                                                {item.name}
                                            </Link>
                                        </li>
                                    ))}

                                </ul>
                            )}

                        </li>

                        <li>
                            <Link to="/about" onClick={() => setOpen(false)}>
                                About
                            </Link>
                        </li>

                        <li>
                            <Link to="/contact" onClick={() => setOpen(false)}>
                                Contact
                            </Link>
                        </li>

                        <li>
                            <Link to="/cart" onClick={() => setOpen(false)}>
                                Cart ({cart.length})
                            </Link>
                        </li>

                        <li>
                            <Link to="/wishlist" onClick={() => setOpen(false)}>
                                Wishlist
                            </Link>
                        </li>

                        <li>
                            <Link to="/register" onClick={() => setOpen(false)}>
                                Account
                            </Link>
                        </li>

                    </ul>

                </div>

            )}

        </div>
    );
}
