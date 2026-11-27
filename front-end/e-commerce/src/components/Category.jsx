
import React, { useState, useEffect } from "react";

export default function ShopByCategory() {

    // Store category data
    const [categories, setCategories] = useState([]);

    // Loading state
    const [loading, setLoading] = useState(true);

    // Error state
    const [error, setError] = useState("");

    // Category images
    const categoryImages = {
        Boys: "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=500",
        Girls: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=500",
        Electronics: "https://images.unsplash.com/photo-1498049794561-7780e7231661?w=500"
    };

    // Fetch categories from backend
    const getCategories = async () => {

        try {

           const response = await fetch(
    `${import.meta.env.VITE_API_URL}/getcategoryproducts`
);

const data = await response.json();

          

            if (!response.ok || !data.success) {
                throw new Error(data.message || "Failed to fetch categories");
            }

            // Store API data in state
            setCategories(data.categories);

        } catch (error) {

            console.log("Category Fetch Error:", error);
            setError(error.message);

        } finally {

            setLoading(false);

        }

    };

    // Call API when component loads
    useEffect(() => {
        getCategories();
    }, []);

    // Loading UI
    if (loading) {
        return <p className="text-center py-10">Loading categories...</p>;
    }

    // Error UI
    if (error) {
        return <p className="text-center py-10 text-red-500">{error}</p>;
    }

    return (

        <section className="py-12 px-5 md:px-10">

            <h2 className="text-3xl font-bold text-center mb-8">
                Shop By Category
            </h2>

            <div className=" max-w-7xl mx-auto  grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

                {categories.map((item) => (

                    <div
                        key={item.category}
                        className="relative h-72 rounded-xl overflow-hidden group cursor-pointer"
                    >

                        {/* Category Image */}
                        <img
                            src={categoryImages[item.category]}
                            alt={item.category}
                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                        />

                        {/* Overlay */}
                        <div className="absolute inset-0 bg-black/40 flex flex-col items-center justify-center text-white">

                            <h3 className="text-2xl font-bold">
                                {item.category}
                            </h3>

                            <p className="mt-2">
                                {item.totalProducts} Products
                            </p>

                            <button className="mt-4 bg-orange-500 px-6 py-2 rounded-md hover:bg-orange-600">
                                Shop Now
                            </button>

                        </div>

                    </div>

                ))}

            </div>

        </section>

    );

}
