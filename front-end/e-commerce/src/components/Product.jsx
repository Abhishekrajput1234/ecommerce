import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function Product({ setBuyproduct, setCart, cart }) {

    const [products, setProducts] = useState([]);

    const navigate = useNavigate();

    // Fetch only 6 products
    const fetchdata = () => {

        fetch(`${import.meta.env.VITE_API_URL}/getproducts?page=1&limit=6`)
            .then((res) => res.json())
            .then((json) => {

                console.log(json);

                setProducts(json.products || json.productget || []);

            })
            .catch((err) => console.log(err));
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
            return;
        }

        setCart([
            ...cart,
            {
                ...item,
                quantity: 1
            }
        ]);

        alert("Product added to cart!");
    };

    return (
        <>

<div className="max-w-7xl mx-auto px-5 mt-8 mb-6">

    <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">

        {/* Product Heading */}
        <div>
            <h1 className="text-3xl md:text-4xl font-bold">
                <span className="text-gray-700">
                    Product
                </span>
                <span className="text-red-600">
                    {" "}List
                </span>
            </h1>

            <p className="text-gray-500 text-sm mt-2">
                Explore our latest collection of products at amazing prices.
            </p>
        </div>

        {/* View Catalog Button */}
        <button
            onClick={() => navigate("/cateloge")}
            className="text-red-600 texy-xl font-semibold cursor-pointer"
        >
            View Full Catalog →
        </button>

    </div>

</div>


            {/* Products */}
            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-5">

                {products.map((item) => (

                    <div
                        key={item._id}
                        className="bg-white shadow-lg rounded-lg p-4"
                    >

                        <img
                            src={item.image}
                            alt={item.title}
                            className="w-full h-60 object-cover rounded"
                        />

                        <h2 className="text-xl font-semibold mt-3">
                            {item.title}
                        </h2>

                        <p className="text-gray-600 mt-2">
                            {item.description}
                        </p>

                        <div className="flex items-center gap-3 mt-3">

                            <span className="text-2xl font-bold text-gray-600">
                                ₹{item.price}
                            </span>

                            <span className="line-through text-gray-400">
                                ₹{Math.floor(item.price * 1.4)}
                            </span>

                            <span className="text-green-600 font-semibold">
                                40% Off
                            </span>

                        </div>

                        <div className="flex flex-col items-center mt-2 px-2">

                            <button
                                onClick={() => addToCart(item)}
                                className="bg-yellow-500 w-full text-white px-3 py-2 rounded-lg hover:bg-yellow-600 mt-3 cursor-pointer"
                            >
                                Add to Cart
                            </button>

                            <button
                                onClick={() => buynow(item)}
                                className="bg-blue-400 text-white px-3 py-2 rounded-lg hover:bg-blue-700 mt-3 w-full cursor-pointer"
                            >
                                Buy Now
                            </button>

                        </div>

                    </div>

                ))}

            </div>

            {/* View Full Catalog Button */}
            

        </>
    );
}