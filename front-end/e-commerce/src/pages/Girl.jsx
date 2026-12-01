
import { useState, useEffect } from "react";

export default function Girl() {

    const [girlsProducts, setGirlsProducts] = useState([]);

    const fetchGirlsProducts = async () => {

        try {

            const response = await fetch(
                `${import.meta.env.VITE_API_URL}/getproducts?category=Girls`
            );

            if (!response.ok) {
                throw new Error("Failed to fetch girls products");
            }

            const data = await response.json();

            setGirlsProducts(data.productget || []);

        } catch (error) {
            console.error("Error fetching girls' products:", error);
        }
    };

    useEffect(() => {
        fetchGirlsProducts();
    }, []);

    return (
        <div className="max-w-7xl mx-auto px-4 py-12">

            {/* Heading */}
            <h2 className="text-3xl font-bold mb-8 text-gray-800">
                All Girls Products
            </h2>

            {/* Products Grid */}
            {girlsProducts.length === 0 ? (

                <p className="text-gray-500 text-center py-10">
                    No products found.
                </p>

            ) : (

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">

                    {girlsProducts.map((item) => (

                        <div
                            key={item._id}
                            className="bg-white shadow-md rounded-xl overflow-hidden hover:shadow-xl transition duration-300"
                        >

                            {/* Product Image */}
                            <div className="h-56 bg-gray-100 p-4">
                                <img
                                    src={item.image}
                                    alt={item.title}
                                    className="w-full h-full object-contain"
                                />
                            </div>

                            {/* Product Details */}
                            <div className="p-4">

                                <h3 className="text-xl font-semibold text-gray-800">
                                    {item.title}
                                </h3>

                                <p className="text-orange-600 text-lg font-bold mt-2">
                                    ₹{item.price}
                                </p>

                                <p className="text-gray-500 text-sm mt-2 line-clamp-2">
                                    {item.description}
                                </p>

                                <p className={`text-sm font-medium mt-3 ${
                                    item.stock > 0
                                        ? "text-green-600"
                                        : "text-red-500"
                                }`}>
                                    {item.stock > 0 ? "In Stock" : "Out of Stock"}
                                </p>

                            </div>

                        </div>

                    ))}

                </div>

            )}

        </div>
    );
}
