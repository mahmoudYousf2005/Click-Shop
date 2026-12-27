"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useCart } from "../cart/ContextCart";

const CheckoutPage = () => {
  const { cart, cartTotal, checkout } = useCart();
  const router = useRouter();

  const [address, setAddress] = useState("");
  const [processing, setProcessing] = useState(false);

  const [settings] = useState({
    shipping_rate: 10,
    free_shipping_threshold: 100,
  });

  const shipping =
    cartTotal > settings.free_shipping_threshold
      ? 0
      : settings.shipping_rate;

  const total = cartTotal + shipping;

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!address.trim()) {
      alert("Please enter your shipping address");
      return;
    }

    setProcessing(true);

    try {
      const order = await checkout(address);

      if (order) {
        router.push("/products");
      }
    } catch (error) {
      console.error("Checkout error:", error);
      alert("Something went wrong. Please try again.");
    } finally {
      setProcessing(false);
    }
  };

  if (cart.length === 0) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <h2 className="text-2xl font-bold mb-4">
          Your cart is empty
        </h2>
        <Link
          href="/products"
          className="text-orange-500 font-semibold"
        >
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold mb-8">
        Checkout
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

        {/* Customer Information */}
        <form
          onSubmit={handleSubmit}
          className="border rounded-xl p-6"
        >
          <h2 className="text-xl font-bold mb-6">
            Shipping Information
          </h2>

          <label className="block mb-2 font-medium">
            Shipping Address
          </label>

          <textarea
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            placeholder="Enter your full address"
            rows={4}
            required
            className="w-full border rounded-lg p-3 outline-none focus:border-orange-500"
          />

          <button
            type="submit"
            disabled={processing}
            className="w-full bg-orange-500 hover:bg-orange-600 disabled:opacity-50 text-white font-bold py-3 rounded-lg mt-6"
          >
            {processing ? "Processing..." : "Place Order"}
          </button>
        </form>

        {/* Order Summary */}
        <div className="border rounded-xl p-6 h-fit">
          <h2 className="text-xl font-bold mb-6">
            Order Summary
          </h2>

          <div className="space-y-4">
            {cart.map((item) => (
              <div
                key={item.id}
                className="flex justify-between gap-4 border-b pb-3"
              >
                <div>
                  <p className="font-medium">
                    {item.title}
                  </p>
                  <p className="text-sm text-gray-500">
                    Quantity: {item.quantity}
                  </p>
                </div>

                <p className="font-semibold">
                  ${(item.price * item.quantity).toFixed(2)}
                </p>
              </div>
            ))}
          </div>

          <div className="space-y-3 mt-6">
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span>${cartTotal.toFixed(2)}</span>
            </div>

            <div className="flex justify-between">
              <span>Shipping</span>
              <span>
                {shipping === 0
                  ? "Free"
                  : `$${shipping.toFixed(2)}` }
              </span>
            </div>

            <div className="flex justify-between border-t pt-4 font-bold text-lg">
              <span>Total</span>
              <span className="text-orange-500">
                ${total.toFixed(2)}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;