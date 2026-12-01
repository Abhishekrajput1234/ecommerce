
import { useState, useEffect } from 'react';

export default function Electronic() {

    const [electronic, setElectronic] = useState([]);

    const fetchelectronic = () => {

        fetch(`${import.meta.env.VITE_API_URL}/getproducts?category=Electronics`)
            .then(response => response.json())
            .then(data => {
                setElectronic(data.productget);
            })
            .catch(error => console.log(error));

    };

    useEffect(() => {
        fetchelectronic();
    }, []);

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

            {/* Product Grid */}
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">

                {electronic.map((item) => (

                    <div
                        key={item._id}
                        className="overflow-hidden rounded-xl bg-white shadow-md transition duration-300 hover:-translate-y-1 hover:shadow-xl"
                    >

                        {/* Product Image */}
                        <div className="flex h-56 items-center justify-center bg-gray-100 p-4">

                            <img
                                src={item.image}
                                alt={item.title}
                                className="h-full w-full object-contain"
                            />

                        </div>

                        {/* Product Details */}
                        <div className="p-4">

                            <h3 className="truncate text-lg font-semibold text-gray-800">
                                {item.title}
                            </h3>

                            <p className="mt-2 text-xl font-bold text-orange-600">
                                ₹{item.price}
                            </p>

                            <p className="mt-2 line-clamp-2 text-sm text-gray-500">
                                {item.description}
                            </p>

                            {/* Stock */}
                            <p className={`mt-3 text-sm font-medium ${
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

            {/* No Products */}
            {electronic.length === 0 && (
                <p className="mt-10 text-center text-gray-500">
                    No electronic products available.
                </p>
            )}

        </div>
    );
}
