"use client";

import Link from "next/link";
import { ShoppingCart, ArrowLeft } from "lucide-react";
import { useCart } from "./ContextCart";
import CartItem from "./CartItem";
import { supabase } from "@/lib/supabase";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

const Page = () => {
  const router = useRouter();
  const { cart, cartTotal } = useCart();

  const [settings, setSettings] = useState({
    shipping_rate: 10,
    free_shipping_threshold: 100,
  });

  useEffect(() => {
    const fetchSettings = async () => {
      const { data, error } = await supabase
        .from("setting")
        .select("shipping_rate, free_shipping_threshold")
        .eq("id", 1)
        .single();

      if (error) {
        console.error("Error fetching settings:", error.message);
        return;
      }

      setSettings(data);
    };

    fetchSettings();
  }, []);

  if (cart.length === 0) {
    return (
      <div className="container mx-auto flex flex-col items-center justify-center h-96 text-center px-4">
        <ShoppingCart className="w-16 h-16 text-gray-300 mb-4" />

        <h2 className="text-xl font-bold mb-2">
          Your cart is empty
        </h2>

        <p className="text-gray-500 mb-6">
         You havent added any products to your shopping cart yet
        </p>

        <Link
          href="/products"
          className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-2.5 rounded-md font-medium"
        >
          SHOP NOW
        </Link>
      </div>
    );
  }

  const shipping =
    cartTotal > settings.free_shipping_threshold
      ? 0
      : settings.shipping_rate;

  const total = cartTotal + shipping;

  return (
    <div className="container mx-auto px-4">
      <div className="bg-amber-50 py-4 px-10 rounded-lg mb-8">
        <h2 className="text-sm font-semibold text-orange-400">
          YOUR CART
        </h2>

        <h1 className="font-bold text-2xl">
          Shopping Cart ({cart.length})
        </h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[2fr_1fr] gap-8">
        <div className="border border-gray-100 rounded-lg p-4">
          {cart.map((item) => (
            <CartItem key={item.id} item={item} />
          ))}

          <Link
            href="/products"
            className="inline-flex items-center gap-2 text-orange-500 font-medium mt-4 text-sm"
          >
            <ArrowLeft className="w-4 h-4" />
            Continue Shopping
          </Link>
        </div>

        <div className="border border-gray-100 rounded-lg p-6 h-fit">
          <h2 className="font-bold text-lg mb-4">
            Order Summary
          </h2>

          <div className="space-y-3 text-sm">
            <div className="flex justify-between text-gray-600">
              <span>Subtotal</span>
              <span>${cartTotal.toFixed(2)}</span>
            </div>

            <div className="flex justify-between text-gray-600">
              <span>Shipping</span>
              <span>
                {shipping === 0
                  ? "Free"
                  : `$${shipping.toFixed(2)}`}
              </span>
            </div>

            <div className="border-t border-gray-100 pt-3 flex justify-between font-bold text-base">
              <span>Total</span>
              <span className="text-orange-500">
                ${total.toFixed(2)}
              </span>
            </div>
          </div>

          <button
            onClick={() => router.push("/checkout")}
            className="w-full bg-orange-500 hover:bg-orange-600 text-white py-2.5 rounded-md font-bold text-lg mt-6 cursor-pointer"
          >
            Checkout
          </button>

          <button
            onClick={() => router.push("/checkout")}
            className="w-full bg-gray-300 hover:bg-gray-400 py-2.5 rounded-md font-bold text-lg mt-3 cursor-pointer"
          >
            Buy Now
          </button>
        </div>
      </div>
    </div>
  );
};

export default Page;