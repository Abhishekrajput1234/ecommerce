
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function Catalog({ setBuyproduct, setCart, cart }) {

    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState("");
    const [currentPage, setCurrentPage] = useState(1);

    const productsPerPage = 6;
    const navigate = useNavigate();

    // Fetch All Products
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
                        quantity: (product.quantity || 1) + 1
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

    // Search Products
    const filteredProducts = products.filter((item) => {

        const title = (item.title || "").toLowerCase();
        const description = (item.description || "").toLowerCase();
        const searchValue = search.toLowerCase();

        return (
            title.includes(searchValue) ||
            description.includes(searchValue)
        );
    });

    // Pagination Logic
    const totalPages = Math.ceil(
        filteredProducts.length / productsPerPage
    );

    const startIndex = (currentPage - 1) * productsPerPage;
    const endIndex = startIndex + productsPerPage;

    const currentProducts = filteredProducts.slice(
        startIndex,
        endIndex
    );

    // Previous Page
    const previousPage = () => {
        if (currentPage > 1) {
            setCurrentPage(currentPage - 1);
        }
    };

    // Next Page
    const nextPage = () => {
        if (currentPage < totalPages) {
            setCurrentPage(currentPage + 1);
        }
    };

    return (
        <>

            {/* Catalog Header */}
            <div className="max-w-7xl mx-auto px-5 mt-10 mb-8">

                <h1 className="text-3xl md:text-4xl font-bold text-gray-900 tracking-tight">
                    Explore Our{" "}
                    <span className="text-red-600">
                        Full Catalog
                    </span>
                </h1>

                <p className="text-gray-500 text-sm md:text-base mt-3 max-w-2xl leading-relaxed">
                    Discover our complete collection of products. Explore different
                    categories, find your favorite items, and enjoy shopping with us.
                </p>

                <div className="w-16 h-1 bg-red-600 rounded-full mt-5"></div>

            </div>

            {/* Search Bar */}
            <div className="max-w-7xl mx-auto px-5 mb-8">

                <div className="relative max-w-xl">

                    <input
                        type="text"
                        placeholder="Search products by name or description..."
                        value={search}
                        onChange={(e) => {
                            setSearch(e.target.value);
                            setCurrentPage(1);
                        }}
                        className="w-full border border-gray-300 rounded-xl py-3 pl-12 pr-12 outline-none focus:border-red-500 focus:ring-2 focus:ring-red-100 transition duration-300 shadow-sm"
                    />

                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-xl">
                        🔍
                    </span>

                    {search && (
                        <button
                            onClick={() => {
                                setSearch("");
                                setCurrentPage(1);
                            }}
                            className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-red-600 cursor-pointer"
                        >
                            ✕
                        </button>
                    )}

                </div>

                {/* Product Count */}
                <p className="text-sm text-gray-500 mt-2">
                    Showing {filteredProducts.length === 0 ? 0 : startIndex + 1}
                    {" - "}
                    {Math.min(endIndex, filteredProducts.length)}
                    {" of "}
                    {filteredProducts.length} products
                </p>

            </div>

            {/* Loading / Empty / Products */}

            {loading ? (

                <div className="text-center py-16">
                    <p className="text-gray-500 text-lg">
                        Loading products...
                    </p>
                </div>

            ) : products.length === 0 ? (

                <div className="text-center py-16">

                    <div className="text-5xl mb-4">🛍️</div>

                    <h2 className="text-2xl font-bold text-gray-800">
                        No Products Available
                    </h2>

                    <p className="text-gray-500 mt-2">
                        Currently, there are no products available in the catalog.
                    </p>

                </div>

            ) : filteredProducts.length === 0 ? (

                <div className="text-center py-16 px-5">

                    <div className="text-6xl mb-5">🔍</div>

                    <h2 className="text-2xl md:text-3xl font-bold text-gray-800">
                        No Products Found!
                    </h2>

                    <p className="text-gray-500 mt-3 max-w-md mx-auto">
                        Sorry, we couldn't find any products matching{" "}
                        <span className="font-semibold text-red-600">
                            "{search}"
                        </span>.
                    </p>

                    <p className="text-gray-400 text-sm mt-2">
                        Try searching with a different product name.
                    </p>

                    <button
                        onClick={() => {
                            setSearch("");
                            setCurrentPage(1);
                        }}
                        className="bg-red-600 hover:bg-red-700 text-white px-7 py-3 rounded-lg mt-6 font-semibold transition duration-300 cursor-pointer shadow-md hover:shadow-lg"
                    >
                        Clear Search
                    </button>

                </div>

            ) : (

                // Fragment: Product Grid + Pagination
                <>
                    {/* Product Grid */}

                    <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7 px-5 pb-10">

                        {currentProducts.map((item) => {

                            const discount = 30;

                            const originalPrice = Math.round(
                                item.price / (1 - discount / 100)
                            );

                            const rating = item.rating ?? 4.5;
                            const reviews = item.reviewCount ?? 1200;

                            return (

                                <div
                                    key={item._id}
                                    className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border border-gray-100 group"
                                >

                                    {/* Product Image */}

                                    <div className="relative bg-gray-50 p-4">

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

                                        <h2 className="text-lg font-semibold text-gray-800">
                                            {item.title}
                                        </h2>

                                        <p className="text-sm text-gray-500 mt-2 leading-relaxed min-h-10">
                                            {item.description}
                                        </p>

                                        {/* Rating */}

                                        <div className="flex items-center gap-2">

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

                    {/* Pagination - Outside Product Grid */}

                    {totalPages > 1 && (

                        <div className="w-full max-w-7xl mx-auto flex justify-center items-center mt-8 mb-16 px-5">

                            <div className="flex justify-center items-center gap-2 flex-wrap">

                                {/* Previous Button */}

                                <button
                                    onClick={previousPage}
                                    disabled={currentPage === 1}
                                    className={`px-5 h-11 rounded-xl text-sm font-semibold border transition-all duration-300
                                        ${
                                            currentPage === 1
                                                ? "bg-gray-100 text-gray-400 border-gray-200 cursor-not-allowed"
                                                : "bg-white text-gray-700 border-gray-300 hover:bg-red-600 hover:text-white hover:border-red-600"
                                        }`}
                                >
                                    ← Previous
                                </button>

                                {/* Page Numbers */}

                                {Array.from(
                                    { length: totalPages },
                                    (_, index) => index + 1
                                ).map((page) => (

                                    <button
                                        key={page}
                                        onClick={() => setCurrentPage(page)}
                                        className={`w-11 h-11 rounded-xl text-sm font-semibold border transition-all duration-300
                                            ${
                                                currentPage === page
                                                    ? "bg-red-600 text-white border-red-600 shadow-md shadow-red-200"
                                                    : "bg-white text-gray-700 border-gray-300 hover:bg-red-50 hover:text-red-600 hover:border-red-500"
                                            }`}
                                    >
                                        {page}
                                    </button>

                                ))}

                                {/* Next Button */}

                                <button
                                    onClick={nextPage}
                                    disabled={currentPage === totalPages}
                                    className={`px-5 h-11 rounded-xl text-sm font-semibold border transition-all duration-300
                                        ${
                                            currentPage === totalPages
                                                ? "bg-gray-100 text-gray-400 border-gray-200 cursor-not-allowed"
                                                : "bg-white text-gray-700 border-gray-300 hover:bg-red-600 hover:text-white hover:border-red-600"
                                        }`}
                                >
                                    Next →
                                </button>

                            </div>

                        </div>

                    )}

                </>
            )}

        </>
    );
}
