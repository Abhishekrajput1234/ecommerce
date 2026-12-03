
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function Electronic({ setBuyproduct, cart, setCart }) {

    const [electronic, setElectronic] = useState([]);

    const navigate = useNavigate();

    // Fetch Electronic Products
    const fetchelectronic = async () => {

        try {

            const response = await fetch(
                `${import.meta.env.VITE_API_URL}/getproducts?category=Electronics`
            );

            if (!response.ok) {
                throw new Error("Failed to fetch electronic products");
            }

            const data = await response.json();

            setElectronic(data.productget || []);

        } catch (error) {

            console.log("Error fetching electronic products:", error);

        }

    };

    useEffect(() => {

        fetchelectronic();

    }, []);

    // Add to Cart
    const addtocart = (item) => {

        const alreadyAdded = cart.some(
            (product) => product._id === item._id
        );

        if (alreadyAdded) {

            alert("Product already added!");
            return;

        }

        setCart([...cart, item]);

        alert("Product added to cart!");

    };

    // Buy Now
    const buynow = (item) => {

        setBuyproduct(item);

        navigate("/buynow");

    };

    return (

        <div className="min-h-screen bg-gray-50 px-4 py-10 sm:px-8 lg:px-16">

            {/* Heading */}

            <div className="mb-8">

                <h2 className="text-3xl font-bold text-gray-800">
                    Electronic Products
                </h2>

                <p className="mt-2 text-gray-500">
                    Explore our latest electronic products.
                </p>

            </div>

            {/* No Products */}

            {electronic.length === 0 ? (

                <p className="mt-10 text-center text-gray-500">
                    No electronic products available.
                </p>

            ) : (

                /* Product Grid */

                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">

                    {electronic.map((item) => (

                        <div
                            key={item._id}
                            className="overflow-hidden rounded-xl bg-white shadow-md transition duration-300 hover:-translate-y-1 hover:shadow-xl"
                        >

                            {/* Product Image */}

                            <div className="flex h-64 items-center justify-center bg-white p-4">

                                <img
                                    src={item.image}
                                    alt={item.title}
                                    className="h-full w-full object-contain"
                                />

                            </div>

                            {/* Product Details */}

                            <div className="p-4">

                                {/* Title */}

                                <h3 className="mb-3 truncate text-xl font-semibold text-gray-800">
                                    {item.title}
                                </h3>

                                {/* Rating and Reviews */}

                                <div className="mb-3 flex items-center justify-between">

                                    <div className="flex items-center gap-2">

                                        <div className="flex text-lg text-yellow-500">

                                            {[1, 2, 3, 4, 5].map((star) => (

                                                <span key={star}>
                                                    {star <= Math.round(item.rating || 0)
                                                        ? "★"
                                                        : "☆"}
                                                </span>

                                            ))}

                                        </div>

                                        <span className="text-sm text-gray-700">
                                            ({item.rating || 0})
                                        </span>

                                    </div>

                                    <span className="text-sm font-semibold text-gray-600">

                                        {new Intl.NumberFormat("en", {
                                            notation: "compact",
                                            maximumFractionDigits: 1
                                        }).format(item.reviewCount || 0)}

                                        {" "}Reviews

                                    </span>

                                </div>

                                {/* Description */}

                                <p className="mb-4 line-clamp-2 text-sm text-gray-500">
                                    {item.description}
                                </p>

                                {/* Price and Discount */}

                                <div className="mb-4 flex flex-wrap items-center gap-3">

                                    <span className="text-2xl font-bold text-gray-700">
                                        ₹{item.price}
                                    </span>

                                    {item.originalPrice > item.price && (

                                        <>

                                            <span className="text-gray-400 line-through">
                                                ₹{item.originalPrice}
                                            </span>

                                            <span className="font-semibold text-green-600">

                                                {Math.round(
                                                    ((item.originalPrice - item.price) /
                                                        item.originalPrice) * 100
                                                )}% Off

                                            </span>

                                        </>

                                    )}

                                </div>

                                {/* Stock Status */}

                                <p className={`mb-3 text-sm font-medium ${
                                    item.stock > 0
                                        ? "text-green-600"
                                        : "text-red-500"
                                }`}>

                                    {item.stock > 0
                                        ? "In Stock"
                                        : "Out of Stock"}

                                </p>

                                {/* Add to Cart */}

                                <button
                                    onClick={() => addtocart(item)}
                                    disabled={item.stock <= 0}
                                    className="mb-3 w-full rounded-lg bg-yellow-500 py-2.5 font-semibold text-white transition hover:bg-yellow-600 disabled:cursor-not-allowed disabled:bg-gray-400"
                                >
                                    Add to Cart
                                </button>

                                {/* Buy Now */}

                                <button
                                    onClick={() => buynow(item)}
                                    disabled={item.stock <= 0}
                                    className="w-full rounded-lg bg-blue-500 py-2.5 font-semibold text-white transition hover:bg-blue-600 disabled:cursor-not-allowed disabled:bg-gray-400"
                                >
                                    Buy Now
                                </button>

                            </div>

                        </div>

                    ))}

                </div>

            )}

        </div>

    );

}
