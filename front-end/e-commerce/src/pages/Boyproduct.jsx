import { useState, useEffect } from "react";

export default function Boyproduct() {

    const [boysProducts, setBoysProducts] = useState([]);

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

    return (

        <div className="max-w-7xl mx-auto py-12">

            <h2 className="text-3xl font-bold mb-6">
                All Boys Products
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-5">

                {boysProducts.map((item) => (

                    <div key={item._id} className="shadow-lg p-4 rounded-lg">

                        <img
                            src={item.image}
                            alt={item.title}
                            className="w-full h-52 object-cover"
                        />

                        <h3 className="font-bold mt-3">
                            {item.title}
                        </h3>

                        <p>₹{item.price}</p>

                    </div>

                ))}

            </div>

        </div>

    );
}