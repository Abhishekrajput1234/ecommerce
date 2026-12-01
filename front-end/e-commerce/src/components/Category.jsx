
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function ShopByCategory() {

    const navigate = useNavigate();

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
        return (
            <div className="py-20 text-center">
                <p className="text-gray-500 text-sm font-medium animate-pulse">
                    Loading categories...
                </p>
            </div>
        );
    }

    // Error UI
    if (error) {
        return (
            <div className="py-20 text-center">
                <p className="text-red-500 font-medium">{error}</p>
            </div>
        );
    }

    return (

        <section className="bg-gray-50 py-16 px-5 md:px-10 lg:py-20">

            <div className="max-w-7xl mx-auto">

                {/* Section Heading */}
                <div className="text-center mb-12">

                    <span className="inline-block text-orange-500 text-sm font-bold uppercase tracking-[3px] mb-3">
                        Explore Our Collection
                    </span>

                    <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900">
                        Shop By Category
                    </h2>

                    <p className="text-gray-500 mt-3 max-w-xl mx-auto text-sm md:text-base">
                        Discover products from your favourite categories
                        and find everything you need in one place.
                    </p>

                    <div className="w-16 h-1 bg-orange-500 rounded-full mx-auto mt-5"></div>

                </div>


                {/* Category Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3  gap-7">

                    {categories.map((item) => (

                        <div
                            key={item.category}
                            onClick={() => navigate(`/category/${item.category}`)}
                            className="relative h-[350px] md:h-[400px] rounded-2xl overflow-hidden group cursor-pointer shadow-md hover:shadow-2xl transition-all duration-500"
                        >

                            {/* Category Image */}
                            <img
                                src={categoryImages[item.category]}
                                alt={item.category}
                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                            />


                            {/* Dark Gradient Overlay */}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-black/5 group-hover:from-black/90 transition-all duration-500"></div>


                            {/* Top Category Label */}
                            <div className="absolute top-5 left-5">

                                <span className="bg-white/20 backdrop-blur-md border border-white/30 text-white text-xs font-semibold uppercase tracking-wider px-4 py-2 rounded-full">
                                    Explore Collection
                                </span>

                            </div>


                            {/* Category Content */}
                            <div className="absolute bottom-0 left-0 w-full p-6 md:p-8 text-white">

                                <h3 className="text-3xl md:text-4xl font-extrabold tracking-wide capitalize transform transition-transform duration-500 group-hover:-translate-y-1">
                                    {item.category}
                                </h3>

                                <p className="mt-2 text-gray-200 text-sm md:text-base">
                                    {item.totalProducts} Products Available
                                </p>


                                {/* Shop Now Button */}
                                <div className="mt-6">

                                    <button className="inline-flex items-center gap-3 bg-orange-500 hover:bg-orange-600 text-white font-semibold cursor-pointer px-6 py-3 rounded-lg transition-all duration-300 group-hover:gap-5 shadow-lg">

                                        Shop Now

                                        <span className="text-xl leading-none">
                                            →
                                        </span>

                                    </button>

                                </div>

                            </div>


                            {/* Hover Border */}
                            <div className="absolute inset-0 rounded-2xl border-2 border-transparent group-hover:border-orange-400 transition-all duration-500 pointer-events-none"></div>

                        </div>

                    ))}

                </div>

            </div>

        </section>

    );

}
