
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function Boyproduct({ setBuyproduct, cart, setCart }) {

    const [boysProducts, setBoysProducts] = useState([]);

    const navigate = useNavigate();

    useEffect(() => {

        const fetchBoysProducts = async () => {
            try {
                const response = await fetch(
                    `${import.meta.env.VITE_API_URL}/getproducts?category=Boys`
                );

                const data = await response.json();

                setBoysProducts(data.productget || []);

            } catch (error) {
                console.log(error);
            }
        };

        fetchBoysProducts();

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

        <div className="max-w-7xl mx-auto py-12 px-4">

            {/* Heading */}

{/* Professional Boys Collection Heading */}


{/* Premium Collection Heading */}

<div className="mb-10">

    {/* Small Label */}
    <div className="flex items-center gap-3 mb-3">

        <span className="text-blue-600 text-xs font-bold tracking-[3px] uppercase">
            Boys Collection
        </span>

        <span className="w-10 h-[2px] bg-blue-600"></span>

    </div>

    {/* Main Heading */}
    <div className="flex flex-wrap items-end justify-between gap-4">

        <div>

            <h2 className="text-4xl md:text-5xl font-extrabold
            text-gray-900 tracking-tight mb-3">

                Discover Your
                <span className="text-blue-600"> Style.</span>

            </h2>

            <p className="text-gray-500 text-sm md:text-base
            max-w-xl leading-relaxed">

                Explore our latest boys collection, featuring
                stylish outfits and everyday essentials.

            </p>

        </div>

        {/* Product Count */}
      <div className="flex items-center gap-2 pb-1
    bg-blue-50 border border-blue-100
    px-4 py-2 rounded-xl shadow-sm">

    <span className="text-2xl font-bold text-blue-600">
        {boysProducts.length}
    </span>

    <span className="text-sm font-semibold text-gray-600">
        Products
    </span>

</div>

    </div>

    {/* Bottom Border */}
    <div className="mt-6 border-b border-gray-200"></div>

</div>

            {/* Product Grid */}

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

                {boysProducts.map((item) => (

                    <div
                        key={item._id}
                        className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition duration-300"
                    >

                        {/* Product Image */}

                        <div className="w-full h-64 flex items-center justify-center p-4">

                            <img
                                src={item.image}
                                alt={item.title}
                                className="w-full h-full object-contain"
                            />

                        </div>

                        {/* Product Details */}

                        <div className="p-4">

                            {/* Title */}

                            <h3 className="text-xl font-semibold mb-3">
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

                            <p className="text-gray-500 mb-4">
                                {item.description}
                            </p>

                            {/* Price and Discount */}

                            <div className="flex items-center gap-3 mb-5 flex-wrap">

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

                            {/* Add to Cart Button */}

                            <button
                                onClick={() => addtocart(item)}
                                className="w-full bg-yellow-500 hover:bg-yellow-600 text-white font-semibold py-2.5 rounded-lg mb-3 transition"
                            >
                                Add to Cart
                            </button>

                            {/* Buy Now Button */}

                            <button
                                onClick={() => buynow(item)}
                                className="w-full bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2.5 rounded-lg transition"
                            >
                                Buy Now
                            </button>

                        </div>

                    </div>

                ))}

            </div>

        </div>

    );
}
