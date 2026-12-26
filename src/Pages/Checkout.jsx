import React, { useState } from "react";
import { Link, Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";
import useForm from "../hooks/useForm";
import FormField from "../Components/FormField";
import OrderSummary from "../Components/OrderSummary";
import { saveOrder } from "../utils/orders";
import { formatPrice } from "../utils/format";

const Checkout = () => {
  const { user } = useAuth();
  const { items, total, promoCode, clearCart } = useCart();
  const [order, setOrder] = useState(null);
  const [failed, setFailed] = useState(false);
  const { fieldProps, handleSubmit } = useForm({
    fullName: `${user.firstName ?? ""} ${user.lastName ?? ""}`.trim(),
    phone: user.phone ?? "",
    address: user.address ?? "",
    city: "",
    pincode: "",
  });

  if (order) {
    return (
      <div className="page py-20 text-center">
        <h1 className="text-3xl font-bold">Order placed</h1>
        <p className="mt-3">
          Order {order.id} · {formatPrice(order.total)} · Cash on delivery
        </p>
        <p className="mt-2 text-sm text-gray-600">
          This is a demo store: the order is saved in this browser only, and
          nothing will be charged or shipped.
        </p>
        <div className="mt-6 flex justify-center gap-3">
          <Link to="/profile" className="btn-primary">
            View orders
          </Link>
          <Link to="/products" className="btn-secondary">
            Keep shopping
          </Link>
        </div>
      </div>
    );
  }

  if (items.length === 0) return <Navigate to="/cartItems" replace />;

  const placeOrder = (delivery) => {
    const saved = saveOrder({
      email: user.email,
      items,
      promoCode,
      total,
      delivery,
    });
    if (!saved) {
      setFailed(true);
      return;
    }
    setOrder(saved);
    clearCart();
  };

  return (
    <div className="page">
      <h1 className="mb-6 text-2xl font-bold sm:text-3xl">Checkout</h1>
      <form
        noValidate
        onSubmit={handleSubmit(placeOrder)}
        className="grid items-start gap-8 lg:grid-cols-[1fr_22rem]"
      >
        <section className="grid gap-4 sm:grid-cols-2">
          <h2 className="text-xl font-bold sm:col-span-2">Delivery details</h2>
          <FormField label="Full name" autoComplete="name" {...fieldProps("fullName")} />
          <FormField label="Phone" type="tel" autoComplete="tel" {...fieldProps("phone")} />
          <FormField
            label="Address"
            autoComplete="street-address"
            className="sm:col-span-2"
            {...fieldProps("address")}
          />
          <FormField label="City" autoComplete="address-level2" {...fieldProps("city")} />
          <FormField
            label="PIN code"
            inputMode="numeric"
            autoComplete="postal-code"
            {...fieldProps("pincode")}
          />
        </section>
        <section
          aria-labelledby="summary-title"
          className="space-y-6 rounded-xl bg-gray-50 p-6"
        >
          <h2 id="summary-title" className="text-xl font-bold">
            Order Summary
          </h2>
          <OrderSummary />
          <p className="text-sm text-gray-600">Payment: cash on delivery</p>
          {failed && (
            <p role="alert" className="text-sm text-red-600">
              Your browser is blocking storage, so the order couldn't be saved.
            </p>
          )}
          <button type="submit" className="btn-primary w-full py-3">
            Place order
          </button>
        </section>
      </form>
    </div>
  );
};

export default Checkout;
