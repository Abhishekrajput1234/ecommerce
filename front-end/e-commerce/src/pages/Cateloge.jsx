
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function Catalog({ setBuyproduct, setCart, cart }) {

    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    const navigate = useNavigate();

    // Fetch all products
    const fetchdata = async () => {
        try {

            const response = await fetch(
                `${import.meta.env.VITE_API_URL}/getproducts?limit=10000`
            );

            const json = await response.json();

            setProducts(json.products || json.productget || []);

        } catch (error) {

            console.log(error);

        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchdata();
    }, []);

    // Buy Now
    const buynow = (item) => {
        setBuyproduct(item);
        navigate("/buynow");
    };

    // Add to Cart
    const addToCart = (item) => {

        const alreadyExists = cart.find(
            (product) => product._id === item._id
        );

        if (alreadyExists) {

            const updatedCart = cart.map((product) =>
                product._id === item._id
                    ? {
                        ...product,
                        quantity: product.quantity + 1
                    }
                    : product
            );

            setCart(updatedCart);

        } else {

            setCart([
                ...cart,
                {
                    ...item,
                    quantity: 1
                }
            ]);

        }

        alert("Product added to cart!");
    };

    return (
        <>

            {/* Catalog Header */}
            <div className="max-w-7xl mx-auto px-5 mt-10 mb-10">

                <h1 className="text-3xl md:text-4xl font-bold text-gray-900 tracking-tight">
                    Explore Our <span className="text-red-600">Full Catalog</span>
                </h1>

                <p className="text-gray-500 text-sm md:text-base mt-3 max-w-2xl leading-relaxed">
                    Discover our complete collection of products. Explore different
                    categories, find your favorite items, and enjoy shopping with us.
                </p>

                <div className="w-16 h-1 bg-red-600 rounded-full mt-5"></div>

            </div>

            {/* Loading */}
            {loading ? (

                <p className="text-center text-gray-500 py-10">
                    Loading products...
                </p>

            ) : products.length === 0 ? (

                <p className="text-center text-gray-500 py-10">
                    No products found.
                </p>

            ) : (

                /* Product Grid */
                <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7 px-5 pb-10">

                    {products.map((item) => {

                        // Demo discount: 30%
                        const discount = 30;

                        const originalPrice = Math.round(
                            item.price / (1 - discount / 100)
                        );

                        // Use backend rating when available
                        const rating = item.rating ?? 4.5;
                        const reviews = item.reviewCount ?? 1200;

                        return (

                            <div
                                key={item._id}
                                className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border border-gray-100 group"
                            >

                                {/* Product Image */}
                                <div className="relative bg-gray-50 p-4">

                                    {/* Discount Badge */}
                                    <span className="absolute top-4 left-4 bg-red-600 text-white text-xs font-bold px-3 py-1.5 rounded-md z-10">
                                        {discount}% OFF
                                    </span>

                                    <img
                                        src={item.image}
                                        alt={item.title}
                                        className="w-full h-60 object-contain mix-blend-multiply group-hover:scale-105 transition-transform duration-300"
                                    />

                                </div>

                                {/* Product Details */}
                                <div className="p-5">

                                    <h2 className="text-lg font-semibold text-gray-800 ">
                                        {item.title}
                                    </h2>

                                    <p className="text-sm text-gray-500 mt-2 leading-relaxed  min-h-10">
                                        {item.description}
                                    </p>

                                    {/* Rating */}
                                    <div className="flex items-center gap-2 ">

                                        <div className="flex items-center gap-0.5 text-yellow-500">
                                            {"★★★★★".split("").map((star, index) => (
                                                <span key={index}>
                                                    {index < Math.round(rating) ? "★" : "☆"}
                                                </span>
                                            ))}
                                        </div>

                                        <span className="text-sm font-semibold text-gray-700">
                                            {rating}
                                        </span>

                                        <span className="text-xs text-gray-400">
                                            ({Number(reviews).toLocaleString("en-IN")} reviews)
                                        </span>

                                    </div>

                                    {/* Price Section */}
                                    <div className="flex items-center flex-wrap gap-2 mt-4">

                                        <span className="text-2xl font-bold text-gray-900">
                                            ₹{item.price}
                                        </span>

                                        <span className="text-sm text-gray-400 line-through">
                                            ₹{originalPrice}
                                        </span>

                                        <span className="text-sm font-semibold text-green-600">
                                            Save ₹{originalPrice - item.price}
                                        </span>

                                    </div>

                                    {/* Buttons */}
                                    <div className="flex flex-col gap-3 mt-5">

                                        <button
                                            onClick={() => addToCart(item)}
                                            className="w-full bg-yellow-500 hover:bg-yellow-600 text-white font-semibold py-3 rounded-lg transition duration-200 cursor-pointer"
                                        >
                                            Add to Cart
                                        </button>

                                        <button
                                            onClick={() => buynow(item)}
                                            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg transition duration-200 cursor-pointer"
                                        >
                                            Buy Now
                                        </button>

                                    </div>

                                </div>

                            </div>

                        );

                    })}

                </div>

            )}

        </>
    );
}
