
import React, { useState } from "react";

function Adminlogin() {

    const [user, setUser] = useState({
        username: "",
        password: ""
    });

    // Loading State
    const [loading, setLoading] = useState(false);

    // Submit Handler
    const SubmitHandler = async (e) => {

        e.preventDefault();

        try {

            setLoading(true);

            const response = await fetch(
                `${import.meta.env.VITE_API_URL}/admin`,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify(user)
                }
            );

            const data = await response.json();
            
            // Check API response
            if (!response.ok) {
                alert(data.message || "Login failed");
                return;
            }

            // Save JWT token
            localStorage.setItem("adminToken", data.token);

            // Save admin details
            localStorage.setItem(
                "admin",
                JSON.stringify(data.admin)
            );

            alert("Login successful! Welcome to Admin Dashboard.");

            console.log("Admin Details:", data.admin);

        }

        catch (error) {

            console.log("Login Error:", error);

            alert("Unable to connect to server. Please try again.");

        }

        finally {

            setLoading(false);

        }

    };

    return (
        <>
            <div className="flex items-center justify-center min-h-screen bg-gray-100 px-4">

                <div className="bg-white p-8 md:p-10 rounded-2xl shadow-xl w-full max-w-md border border-gray-100">

                    {/* Admin Icon */}
                    <div className="flex justify-center mb-5">
                        <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center">
                            <span className="text-3xl">🔐</span>
                        </div>
                    </div>

                    {/* Heading */}
                    <h2 className="text-3xl font-bold mb-2 text-center text-gray-800">
                        Admin Login
                    </h2>

                    <p className="text-gray-500 text-sm text-center mb-8">
                        Welcome back! Login to access your admin dashboard.
                    </p>

                    <form onSubmit={SubmitHandler}>

                        {/* Username */}
                        <div className="mb-5">

                            <label className="block text-sm font-semibold text-gray-700 mb-2">
                                Username
                            </label>

                            <input
                                type="text"
                                placeholder="Enter your username"
                                value={user.username}
                                required
                                onChange={(e) => setUser({
                                    ...user,
                                    username: e.target.value
                                })}
                                className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-red-500 transition"
                            />

                        </div>

                        {/* Password */}
                        <div className="mb-6">

                            <label className="block text-sm font-semibold text-gray-700 mb-2">
                                Password
                            </label>

                            <input
                                type="password"
                                placeholder="Enter your password"
                                value={user.password}
                                required
                                onChange={(e) => setUser({
                                    ...user,
                                    password: e.target.value
                                })}
                                className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-red-500 transition"
                            />

                        </div>

                        {/* Login Button */}
                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full bg-red-600 hover:bg-red-700 disabled:bg-red-400 text-white font-semibold py-3 rounded-lg transition duration-300 shadow-md cursor-pointer"
                        >
                            {loading ? "Logging in..." : "Login to Dashboard"}
                        </button>

                    </form>

                    {/* Footer */}
                    <p className="text-center text-xs text-gray-400 mt-8">
                        © 2026 E-Commerce Admin Panel. All rights reserved.
                    </p>

                </div>

            </div>
        </>
    );
}

export default Adminlogin;
