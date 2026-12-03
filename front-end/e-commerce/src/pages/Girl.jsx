
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function Girl({ setBuyproduct, cart, setCart }) {

    const [girlsProducts, setGirlsProducts] = useState([]);

    const navigate = useNavigate();

    // Fetch Girls Products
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

        <div className="max-w-7xl mx-auto px-4 py-12">

            {/* Heading */}

          
{/* Girls Collection Heading */}

<div className="mb-10">

    {/* Small Label */}
    <div className="flex items-center gap-3 mb-3">

        <span className="text-pink-600 text-sm font-bold tracking-[3px] uppercase">
            Girls Collection
        </span>

        <span className="w-10 h-[2px] bg-pink-500"></span>

    </div>

    {/* Main Heading */}
    <div className="flex flex-wrap items-end justify-between gap-4">

        <div>

            <h2 className="text-3xl md:text-4xl font-extrabold
            text-gray-900 tracking-tight mb-3">

                Discover Your
                <span className="text-pink-600"> Style.</span>

            </h2>

            <p className="text-gray-500 text-sm md:text-base
            max-w-xl leading-relaxed">

                Explore our latest girls collection, featuring
                beautiful styles, everyday essentials and
                trending fashion.

            </p>

        </div>

        {/* Product Count */}
        <div className="flex items-center gap-2
        bg-pink-50 border border-pink-100
        px-4 py-2 rounded-xl shadow-sm">

            <span className="text-2xl font-bold text-pink-600">
                {girlsProducts.length}
            </span>

            <span className="text-sm font-semibold text-gray-600">
                Products
            </span>

        </div>

    </div>

    {/* Bottom Border */}
    <div className="mt-6 border-b border-gray-200"></div>

</div>


            {/* Products Grid */}

            {girlsProducts.length === 0 ? (

                <p className="text-gray-500 text-center py-10">
                    No products found.
                </p>

            ) : (

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-6">

                    {girlsProducts.map((item) => (

                        <div
                            key={item._id}
                            className="bg-white shadow-md rounded-xl overflow-hidden hover:shadow-xl transition duration-300"
                        >

                            {/* Product Image */}

                            <div className="h-64 bg-white flex items-center justify-center p-4">

                                <img
                                    src={item.image}
                                    alt={item.title}
                                    className="w-full h-full object-contain"
                                />

                            </div>

                            {/* Product Details */}

                            <div className="p-4">

                                {/* Product Title */}

                                <h3 className="text-xl font-semibold text-gray-800 mb-3">
                                    {item.title}
                                </h3>

                                {/* Rating and Reviews */}

                                <div className="flex justify-between items-center mb-3">

                                    <div className="flex items-center gap-2">

                                        <div className="flex text-yellow-500 text-lg">

                                            {[1, 2, 3, 4, 5].map((star) => (

                                                <span key={star}>
                                                    {star <= Math.round(item.rating || 0)
                                                        ? "★"
                                                        : "☆"}
                                                </span>

                                            ))}

                                        </div>

                                        <span className="text-gray-700 text-sm">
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

                                <p className="text-gray-500 text-sm mb-4 line-clamp-2">
                                    {item.description}
                                </p>

                                {/* Price and Discount */}

                                <div className="flex items-center gap-3 flex-wrap mb-4">

                                    <span className="text-2xl font-bold text-gray-700">
                                        ₹{item.price}
                                    </span>

                                    {item.originalPrice > item.price && (

                                        <>

                                            <span className="text-gray-400 line-through">
                                                ₹{item.originalPrice}
                                            </span>

                                            <span className="text-green-600 font-semibold">
                                                {Math.round(
                                                    ((item.originalPrice - item.price) /
                                                        item.originalPrice) * 100
                                                )}% Off
                                            </span>

                                        </>

                                    )}

                                </div>

                                {/* Stock Status */}

                                <p className={`text-sm font-medium mb-3 ${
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
                                    className="w-full bg-yellow-500 hover:bg-yellow-600 disabled:bg-gray-400 text-white font-semibold py-2.5 rounded-lg mb-3 transition"
                                >
                                    Add to Cart
                                </button>

                                {/* Buy Now */}

                                <button
                                    onClick={() => buynow(item)}
                                    disabled={item.stock <= 0}
                                    className="w-full bg-blue-500 hover:bg-blue-600 disabled:bg-gray-400 text-white font-semibold py-2.5 rounded-lg transition"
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
