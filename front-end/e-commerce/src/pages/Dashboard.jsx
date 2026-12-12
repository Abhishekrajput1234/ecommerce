
import { useState, useEffect } from "react";

export default function Dashboard() {

    const [totalProducts, setTotalProducts] = useState(0);

    const [categories, setCategories] = useState([]);

    const [recentProducts, setRecentProducts] = useState([]);

    const [loading, setLoading] = useState(true);


  
const fetchDashboard = async () => {

    try {

        setLoading(true);

        const API_URL = import.meta.env.VITE_API_URL;

        // Fetch both APIs
        const [productResponse, categoryResponse] = await Promise.all([

            fetch(`${API_URL}/getproducts?limit=5`),

            fetch(`${API_URL}/getcategoryproducts`)

        ]);

        // Convert response into JSON
        const productData = await productResponse.json();

        const categoryData = await categoryResponse.json();

        console.log("Products:", productData);

        console.log("Categories:", categoryData);


        // Products API
        if (!productResponse.ok || !productData.success) {

            throw new Error("Failed to fetch products");

        }

        setTotalProducts(productData.totalProducts || 0);

        setRecentProducts(productData.productget || []);


        // Categories API
        if (!categoryResponse.ok || !categoryData.success) {

            throw new Error("Failed to fetch categories");

        }

        setCategories(categoryData.categories || []);


    } catch (error) {

        console.log("Dashboard Error:", error);

    } finally {

        setLoading(false);

    }

};



    // Load Dashboard
    useEffect(() => {

        fetchDashboard();

    }, []);


    // Category Colors
    const getCategoryColor = (category) => {

        if (category === "Boys") {
            return "bg-blue-50 text-blue-600";
        }

        if (category === "Girls") {
            return "bg-pink-50 text-pink-600";
        }

        return "bg-purple-50 text-purple-600";

    };


    // Get Category Count
    const getCategoryCount = (category) => {

        return categories.find(
            item => item.category === category
        )?.totalProducts || 0;

    };


    return (

        <div className="w-full min-w-0">

            {/* Dashboard Header */}
            <div className="bg-white border border-gray-200 rounded-xl px-5 py-4 mb-5 shadow-sm">

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">

                    <div className="flex items-start gap-3">

                        <div className="w-1 h-12 bg-orange-500 rounded-full"></div>

                        <div>

                            <h2 className="text-xl font-bold text-gray-800">
                                Dashboard Overview
                            </h2>

                            <p className="text-sm text-gray-500 mt-1">
                                Welcome to your ecommerce admin panel.
                                Monitor your products and store inventory from one place.
                            </p>

                        </div>

                    </div>

                    <button
                        onClick={fetchDashboard}
                        disabled={loading}
                        className="bg-orange-500 hover:bg-orange-600 disabled:opacity-60 text-white text-sm font-semibold px-5 py-2.5 rounded-lg transition"
                    >
                        ↻ Refresh Dashboard
                    </button>

                </div>

            </div>


            {loading ? (

                <div className="bg-white border border-gray-200 rounded-xl p-12 text-center text-gray-500">
                    Loading dashboard...
                </div>

            ) : (

                <>

                    {/* Statistics Cards */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-6">


                        {/* Total Products */}
                        <div className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm hover:shadow-md transition">

                            <div className="flex justify-between items-center">

                                <div>

                                    <p className="text-sm text-gray-500">
                                        Total Products
                                    </p>

                                    <h3 className="text-2xl font-bold text-gray-800 mt-2">
                                        {totalProducts}
                                    </h3>

                                    <p className="text-xs text-green-600 mt-2">
                                        Total inventory items
                                    </p>

                                </div>

                                <div className="w-12 h-12 bg-orange-50 rounded-xl flex items-center justify-center text-2xl">
                                    📦
                                </div>

                            </div>

                        </div>


                        {/* Boys Products */}
                        <div className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm hover:shadow-md transition">

                            <div className="flex justify-between items-center">

                                <div>

                                    <p className="text-sm text-gray-500">
                                        Boys Products
                                    </p>

                                    <h3 className="text-2xl font-bold text-gray-800 mt-2">
                                        {getCategoryCount("Boys")}
                                    </h3>

                                    <p className="text-xs text-blue-600 mt-2">
                                        Boys category
                                    </p>

                                </div>

                                <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center text-2xl">
                                    👕
                                </div>

                            </div>

                        </div>


                        {/* Girls Products */}
                        <div className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm hover:shadow-md transition">

                            <div className="flex justify-between items-center">

                                <div>

                                    <p className="text-sm text-gray-500">
                                        Girls Products
                                    </p>

                                    <h3 className="text-2xl font-bold text-gray-800 mt-2">
                                        {getCategoryCount("Girls")}
                                    </h3>

                                    <p className="text-xs text-pink-600 mt-2">
                                        Girls category
                                    </p>

                                </div>

                                <div className="w-12 h-12 bg-pink-50 rounded-xl flex items-center justify-center text-2xl">
                                    👗
                                </div>

                            </div>

                        </div>


                        {/* Electronics Products */}
                        <div className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm hover:shadow-md transition">

                            <div className="flex justify-between items-center">

                                <div>

                                    <p className="text-sm text-gray-500">
                                        Electronics
                                    </p>

                                    <h3 className="text-2xl font-bold text-gray-800 mt-2">
                                        {getCategoryCount("Electronics")}
                                    </h3>

                                    <p className="text-xs text-purple-600 mt-2">
                                        Electronics category
                                    </p>

                                </div>

                                <div className="w-12 h-12 bg-purple-50 rounded-xl flex items-center justify-center text-2xl">
                                    🎧
                                </div>

                            </div>

                        </div>

                    </div>


                    {/* Category Overview */}
                    <div className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm mb-6">

                        <div className="mb-5">

                            <h3 className="text-base font-bold text-gray-800">
                                Category Overview
                            </h3>

                            <p className="text-xs text-gray-500 mt-1">
                                Distribution of products across your store categories.
                            </p>

                        </div>


                        <div className="space-y-5">

                            {categories.map((item, index) => {

                                const percentage = totalProducts > 0
                                    ? (item.totalProducts / totalProducts) * 100
                                    : 0;

                                return (

                                    <div key={item.category}>

                                        <div className="flex justify-between items-center mb-2">

                                            <span className="text-sm font-medium text-gray-700">
                                                {item.category}
                                            </span>

                                            <span className="text-sm font-semibold text-gray-800">
                                                {item.totalProducts} Products ({percentage.toFixed(1)}%)
                                            </span>

                                        </div>

                                        <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">

                                            <div
                                                className={`h-full rounded-full ${
                                                    index === 0
                                                        ? "bg-blue-500"
                                                        : index === 1
                                                        ? "bg-pink-500"
                                                        : "bg-purple-500"
                                                }`}
                                                style={{
                                                    width: `${percentage}%`
                                                }}
                                            ></div>

                                        </div>

                                    </div>

                                );

                            })}

                            {categories.length === 0 && (

                                <p className="text-center text-sm text-gray-400 py-5">
                                    No category data available
                                </p>

                            )}

                        </div>

                    </div>


                    {/* Recent Products */}
                    <div className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden">

                        <div className="px-5 py-4 border-b border-gray-200">

                            <h3 className="text-base font-bold text-gray-800">
                                Recent Products
                            </h3>

                            <p className="text-xs text-gray-500 mt-1">
                                A quick look at products from your inventory.
                            </p>

                        </div>


                        <div className="overflow-x-auto">

                            <table className="w-full min-w-[600px] text-left">

                                <thead className="bg-gray-50">

                                    <tr>

                                        <th className="px-4 py-3 text-xs font-semibold text-gray-600">
                                            S.No
                                        </th>

                                        <th className="px-4 py-3 text-xs font-semibold text-gray-600">
                                            Product
                                        </th>

                                        <th className="px-4 py-3 text-xs font-semibold text-gray-600">
                                            Price
                                        </th>

                                        <th className="px-4 py-3 text-xs font-semibold text-gray-600">
                                            Category
                                        </th>

                                        <th className="px-4 py-3 text-xs font-semibold text-gray-600">
                                            Stock
                                        </th>

                                    </tr>

                                </thead>


                                <tbody>

                                    {recentProducts.length > 0 ? (

                                        recentProducts.map((item, index) => (

                                            <tr
                                                key={item._id}
                                                className="border-t border-gray-100 hover:bg-gray-50 transition"
                                            >

                                                <td className="px-4 py-3 text-sm text-gray-500">
                                                    {index + 1}
                                                </td>

                                                <td className="px-4 py-3">

                                                    <div className="flex items-center gap-3">

                                                        <img
                                                            src={item.image}
                                                            alt={item.title}
                                                            className="w-10 h-10 rounded-md border border-gray-100 object-contain"
                                                        />

                                                        <span className="text-sm font-medium text-gray-800">
                                                            {item.title}
                                                        </span>

                                                    </div>

                                                </td>

                                                <td className="px-4 py-3 text-sm font-medium text-gray-700">
                                                    ₹{item.price}
                                                </td>

                                                <td className="px-4 py-3">

                                                    <span className={`px-2 py-1 rounded text-xs font-medium ${getCategoryColor(item.category)}`}>
                                                        {item.category}
                                                    </span>

                                                </td>

                                                <td className="px-4 py-3 text-sm text-gray-700">
                                                    {item.stock}
                                                </td>

                                            </tr>

                                        ))

                                    ) : (

                                        <tr>

                                            <td colSpan="5" className="text-center py-8 text-sm text-gray-400">
                                                No products available
                                            </td>

                                        </tr>

                                    )}

                                </tbody>

                            </table>

                        </div>

                    </div>

                </>

            )}

        </div>

    );

}
