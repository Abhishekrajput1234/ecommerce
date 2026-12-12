
import { useState, useEffect } from "react";

export default function Products() {

    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    // Fetch all products
    const fetchProducts = async () => {

        try {

            setLoading(true);
const response = await fetch(
                `${import.meta.env.VITE_API_URL}/getproducts?limit=10000`
            );

            const data = await response.json();

            if (data.success) {
                setProducts(data.productget);
            }

        } catch (error) {

            console.log("Fetch Error:", error);

        } finally {

            setLoading(false);

        }

    };

    useEffect(() => {
        fetchProducts();
    }, []);

    return (

        <div className="w-full min-w-0">

            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">

             
{/* Products Header */}
<div className="bg-white border border-gray-200 rounded-xl px-5 py-4 mb-5 shadow-sm">

    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">

        {/* Left Content */}
        <div className="flex items-start gap-3">

            <div className="w-1 h-12 bg-orange-500 rounded-full"></div>

            <div>
                <h2 className="text-xl font-bold text-gray-800">
                    Products Management
                </h2>

                <p className="text-sm text-gray-500 mt-1">
                    Manage your product inventory, monitor stock levels,
                    and keep your store catalog organized.
                </p>
            </div>

        </div>

      

    </div>

</div>


                <button
                    onClick={fetchProducts}
                    disabled={loading}
                    className="flex items-center justify-center gap-2 bg-orange-500 hover:bg-orange-600 disabled:opacity-60 text-white text-sm font-medium px-4 py-2 rounded-md transition duration-200"
                >
                    <span>↻</span>
                    Refresh
                </button>

            </div>


            {/* Table Container */}
            <div className="bg-white border border-gray-200 rounded-lg shadow-sm overflow-hidden">

                {/* Table Heading */}
                <div className="px-4 py-3 border-b border-gray-200 flex justify-between items-center">

                    <h3 className="text-sm font-semibold text-gray-800">
                        All Products
                    </h3>

                    <span className="text-xs text-gray-500">
                        {products.length} records
                    </span>

                </div>


                {/* Auto Vertical Scroll */}
            <div className="overflow-x-auto overflow-y-auto hide-scrollbar max-h-[calc(100vh-290px)]">
                    {loading ? (

                        <div className="py-12 text-center text-sm text-gray-500">
                            Loading products...
                        </div>

                    ) : (

                        <table className="w-full min-w-[750px] text-left border-collapse">

                            {/* Sticky Table Header */}
                            <thead className="bg-gray-50 sticky top-0 z-10">

                                <tr className="border-b border-gray-200">

                                  
                                    <th className="px-6 py-2.5 text-sm  font-semibold text-gray-600">
                                        Image
                                    </th>

                                    <th className="px-3 py-2.5 text-sm font-semibold text-gray-600">
                                        Product Name
                                    </th>

                                    <th className="px-3 py-2.5 text-sm   font-semibold text-gray-600">
                                        Price
                                    </th>

                                    <th className="px-3 py-2.5 text-sm font-semibold text-gray-600">
                                        Category
                                    </th>

                                    <th className="px-3 py-2.5 text-sm   font-semibold text-gray-600">
                                        Stock
                                    </th>

                                </tr>

                            </thead>


                            {/* Table Body */}
                            <tbody>

                                {products.length > 0 ? (

                                    products.map((item) => (

                                        <tr
                                            key={item._id}
                                            className="border-b border-gray-100 hover:bg-orange-50/40 transition-colors"
                                        >

                                           


                                            <td className="px-6 py-2">

                                                <div className="w-10 h-10 bg-gray-50 shadow-lg border border-gray-100 rounded-md flex items-center justify-center overflow-hidden">

                                                    <img
                                                        src={item.image}
                                                        alt={item.title}
                                                        className="w-full h-full object-contain"
                                                    />

                                                </div>

                                            </td>


                                            <td className="px-3 py-2">

                                                <p className="text-sm font-medium text-gray-800 max-w-[220px] truncate">
                                                    {item.title}
                                                </p>

                                                

                                            </td>


                                            <td className="px-3 py-2 text-sm font-semibold text-gray-700">
                                                ₹{item.price}
                                            </td>


                                            <td className="px-3 py-2">

                                                <span className={`inline-flex px-2 py-1 rounded text-[11px] font-medium ${
                                                    item.category === "Boys"
                                                        ? "bg-blue-50 text-blue-600"
                                                        : item.category === "Girls"
                                                        ? "bg-pink-50 text-pink-600"
                                                        : "bg-purple-50 text-purple-600"
                                                }`}>
                                                    {item.category}
                                                </span>

                                            </td>


                                            <td className="px-3 py-2">

                                                <span className={`text-xs font-medium ${
                                                    item.stock > 0
                                                        ? "text-green-600"
                                                        : "text-red-500"
                                                }`}>
                                                    {item.stock > 0
                                                        ? item.stock
                                                        : "Out of stock"}
                                                </span>

                                            </td>

                                        </tr>

                                    ))

                                ) : (

                                    <tr>
                                        <td
                                            colSpan="6"
                                            className="py-12 text-center text-sm text-gray-400"
                                        >
                                            No products found
                                        </td>
                                    </tr>

                                )}

                            </tbody>

                        </table>

                    )}

                </div>


                {/* Footer */}
                <div className="px-4 py-2.5 border-t border-gray-200 bg-gray-50 flex justify-between items-center">

                    <p className="text-xs text-gray-500">
                        Showing {products.length} products
                    </p>

                    <p className="text-xs text-gray-400">
                        Ecommerce Admin Panel
                    </p>

                </div>

            </div>

        </div>

    );

}
