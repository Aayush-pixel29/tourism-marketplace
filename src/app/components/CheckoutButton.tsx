'use client';

import { useState } from 'react';

interface CheckoutButtonProps {
  amount: number;
  itemName: string;
}

export default function CheckoutButton({ amount, itemName }: CheckoutButtonProps) {
  const [isProcessing, setIsProcessing] = useState(false);

  const handlePayment = () => {
    setIsProcessing(true);

    // Ensure Razorpay script is loaded on the window object
    if (!(window as any).Razorpay) {
      alert("Razorpay SDK failed to load. Are you online?");
      setIsProcessing(false);
      return;
    }

    const options = {
      key: "rzp_test_T7n3AaclNTR7Jq", // Active public test key
      amount: amount * 100, // Razorpay takes amounts in paise (e.g., ₹1200 = 120000 paise)
      currency: "INR",
      name: "Maharashtra Adventure Hub",
      description: `Booking for ${itemName}`,
      image: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=100", // Tiny marketplace logo placeholder
      handler: function (response: any) {
        // This callback triggers automatically upon a successful payment authorized by the user
        alert(`🎉 Payment Successful!\nPayment ID: ${response.razorpay_payment_id}`);
        setIsProcessing(false);
      },
      prefill: {
        name: "Test User",
        email: "testuser@example.com",
        contact: "9876543210",
      },
      theme: {
        color: "#f97316", // Matches our Tailwind orange-500 brand theme
      },
      modal: {
        ondismiss: function () {
          setIsProcessing(false);
        }
      }
    };

    const rzp = new (window as any).Razorpay(options);
    rzp.open();
  };

  return (
    <button
      onClick={handlePayment}
      disabled={isProcessing}
      className="bg-orange-500 hover:bg-orange-600 text-white font-semibold px-6 py-2 rounded-lg transition-colors disabled:opacity-50"
    >
      {isProcessing ? "Opening Gateway..." : `Book Now (₹${amount})`}
    </button>
  );
}
