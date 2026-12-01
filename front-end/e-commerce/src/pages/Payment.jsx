
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Payment() {

    const [paymentMethod, setPaymentMethod] = useState("");

    const navigate = useNavigate();

    const placeorder = () => {

        if (!paymentMethod) {
            alert("Please select payment method");
            return;
        }

        else {
            alert("Order placed successfully with " + paymentMethod);
        }

        console.log("Selected payment method:", paymentMethod);

        navigate("/ordersuccess");
    };

    return (
        <div className="min-h-screen bg-gray-100 flex items-center justify-center px-4 py-10">

            {/* Payment Container */}
            <div className="bg-white w-full max-w-lg rounded-2xl shadow-xl p-6 sm:p-10">

                {/* Heading */}
                <div className="text-center mb-8">

                    <div className="w-14 h-14 bg-blue-50 rounded-full flex items-center justify-center mx-auto mb-4">
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="28"
                            height="28"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.8"
                            className="text-blue-600"
                        >
                            <rect x="2" y="5" width="20" height="14" rx="2" />
                            <path d="M2 10h20" />
                        </svg>
                    </div>

                    <h2 className="text-2xl sm:text-3xl font-bold text-gray-800">
                        Payment Methods
                    </h2>

                    <p className="text-gray-500 text-sm mt-2">
                        Select your preferred payment method
                    </p>

                </div>


                {/* Payment Options */}
                <div className="space-y-4">

                    {/* Cash on Delivery */}
                    <label
                        className={`flex items-center gap-4 p-5 rounded-xl border-2 cursor-pointer transition-all duration-300
                        ${paymentMethod === "COD"
                            ? "border-blue-500 bg-blue-50 shadow-sm"
                            : "border-gray-200 hover:border-blue-300 hover:bg-gray-50"
                        }`}
                    >

                        <input
                            type="radio"
                            name="payment"
                            value="COD"
                            checked={paymentMethod === "COD"}
                            onChange={(e) => setPaymentMethod(e.target.value)}
                            className="w-5 h-5 accent-blue-600 cursor-pointer"
                        />

                        <div className="flex-1">

                            <h3 className="font-semibold text-gray-800 text-base">
                                Cash on Delivery
                            </h3>

                            <p className="text-sm text-gray-500 mt-1">
                                Pay when your order arrives
                            </p>

                        </div>

                        <span className="text-2xl">💵</span>

                    </label>


                    {/* UPI Payment */}
                    <label
                        className={`flex items-center gap-4 p-5 rounded-xl border-2 cursor-pointer transition-all duration-300
                        ${paymentMethod === "UPI"
                            ? "border-blue-500 bg-blue-50 shadow-sm"
                            : "border-gray-200 hover:border-blue-300 hover:bg-gray-50"
                        }`}
                    >

                        <input
                            type="radio"
                            name="payment"
                            value="UPI"
                            checked={paymentMethod === "UPI"}
                            onChange={(e) => setPaymentMethod(e.target.value)}
                            className="w-5 h-5 accent-blue-600 cursor-pointer"
                        />

                        <div className="flex-1">

                            <h3 className="font-semibold text-gray-800 text-base">
                                UPI Payment
                            </h3>

                            <p className="text-sm text-gray-500 mt-1">
                                Pay using your UPI ID
                            </p>

                        </div>

                        <span className="text-2xl">📱</span>

                    </label>


                    {/* Credit / Debit Card */}
                    <label
                        className={`flex items-center gap-4 p-5 rounded-xl border-2 cursor-pointer transition-all duration-300
                        ${paymentMethod === "CARD"
                            ? "border-blue-500 bg-blue-50 shadow-sm"
                            : "border-gray-200 hover:border-blue-300 hover:bg-gray-50"
                        }`}
                    >

                        <input
                            type="radio"
                            name="payment"
                            value="CARD"
                            checked={paymentMethod === "CARD"}
                            onChange={(e) => setPaymentMethod(e.target.value)}
                            className="w-5 h-5 accent-blue-600 cursor-pointer"
                        />

                        <div className="flex-1">

                            <h3 className="font-semibold text-gray-800 text-base">
                                Credit / Debit Card
                            </h3>

                            <p className="text-sm text-gray-500 mt-1">
                                Pay using your credit or debit card
                            </p>

                        </div>

                        <span className="text-2xl">💳</span>

                    </label>

                </div>


                {/* Place Order Button */}
                <button
                    onClick={placeorder}
                    className="w-full mt-7 bg-blue-600 hover:bg-blue-700 active:scale-[0.98] text-white font-semibold py-3.5 rounded-xl shadow-md hover:shadow-lg transition-all duration-300 cursor-pointer"
                >
                    Place Order
                </button>


                {/* Secure Payment Text */}
                <div className="flex items-center justify-center gap-2 mt-5 text-gray-400 text-sm">

                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                    >
                        <rect x="3" y="11" width="18" height="11" rx="2" />
                        <path d="M7 11V7a5 5 0 0110 0v4" />
                    </svg>

                    <span>Safe and Secure Checkout</span>

                </div>

            </div>

        </div>
    );
}
