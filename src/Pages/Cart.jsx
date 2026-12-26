import React, { useState } from "react";
import { Link } from "react-router-dom";
import { FiMinus, FiPlus } from "react-icons/fi";
import { isValidPromo, useCart } from "../context/CartContext";
import OrderSummary from "../Components/OrderSummary";
import { formatPrice, roundMoney } from "../utils/format";

const CartLine = ({ item }) => {
  const { setQuantity, removeItem } = useCart();
  const { id, title, brand, thumbnail, price, quantity, stock } = item;

  return (
    <li className="flex gap-4 py-5">
      <img
        src={thumbnail}
        alt=""
        className="h-24 w-24 shrink-0 rounded-lg bg-gray-100 object-contain"
      />
      <div className="flex min-w-0 flex-1 flex-col gap-3 sm:flex-row sm:items-center">
        <div className="min-w-0 flex-1">
          <Link to={`/products/${id}`} className="font-semibold hover:underline">
            {title}
          </Link>
          <p className="text-sm text-gray-600">{brand}</p>
          <p className="text-sm">{formatPrice(price)} each</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center rounded-md border border-gray-400">
            <button
              type="button"
              className="p-2.5 disabled:text-gray-300"
              aria-label={`Decrease quantity of ${title}`}
              disabled={quantity <= 1}
              onClick={() => setQuantity(id, quantity - 1)}
            >
              <FiMinus />
            </button>
            <span className="w-8 text-center" aria-live="polite">
              {quantity}
            </span>
            <button
              type="button"
              className="p-2.5 disabled:text-gray-300"
              aria-label={`Increase quantity of ${title}`}
              disabled={quantity >= stock}
              onClick={() => setQuantity(id, quantity + 1)}
            >
              <FiPlus />
            </button>
          </div>
          <span className="w-28 text-right font-semibold">
            {formatPrice(roundMoney(price * quantity))}
          </span>
        </div>
        <button
          type="button"
          className="self-start text-sm font-semibold text-red-600 hover:underline sm:self-center"
          aria-label={`Remove ${title}`}
          onClick={() => removeItem(id)}
        >
          Remove
        </button>
      </div>
    </li>
  );
};

const PromoCode = () => {
  const { promoCode, setPromo } = useCart();
  const [input, setInput] = useState("");
  const [invalid, setInvalid] = useState(false);

  if (promoCode) {
    return (
      <div className="flex items-center justify-between rounded-md bg-green-50 p-3 text-sm text-green-800">
        <span role="status">{promoCode} applied</span>
        <button
          type="button"
          className="font-semibold underline"
          onClick={() => setPromo("")}
        >
          Remove code
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        const code = input.trim().toUpperCase();
        if (isValidPromo(code)) setPromo(code);
        else setInvalid(true);
      }}
    >
      <label htmlFor="promo" className="mb-1 block text-sm font-semibold">
        Promo code
      </label>
      <div className="flex gap-2">
        <input
          id="promo"
          value={input}
          onChange={(e) => {
            setInput(e.target.value);
            setInvalid(false);
          }}
          aria-invalid={invalid}
          aria-describedby="promo-hint"
          className="field min-w-0 flex-1"
        />
        <button type="submit" className="btn-secondary">
          Apply
        </button>
      </div>
      <p
        id="promo-hint"
        aria-live="polite"
        className={`mt-1 text-sm ${invalid ? "text-red-600" : "text-gray-600"}`}
      >
        {invalid ? "That code isn't valid." : "Use SUNDAY50 for 50% off"}
      </p>
    </form>
  );
};

const Cart = () => {
  const { items } = useCart();

  if (items.length === 0) {
    return (
      <div className="page py-24 text-center">
        <h1 className="text-2xl font-bold">Your cart is empty</h1>
        <Link to="/products" className="btn-primary mt-6">
          Browse products
        </Link>
      </div>
    );
  }

  return (
    <div className="page">
      <h1 className="mb-6 text-2xl font-bold sm:text-3xl">Shopping Cart</h1>
      <div className="grid items-start gap-8 lg:grid-cols-[1fr_22rem]">
        <div>
          <ul className="divide-y border-y">
            {items.map((item) => (
              <CartLine key={item.id} item={item} />
            ))}
          </ul>
          <Link to="/products" className="mt-6 inline-block text-sm font-semibold underline">
            Continue shopping
          </Link>
        </div>
        <section
          aria-labelledby="summary-title"
          className="space-y-6 rounded-xl bg-gray-50 p-6"
        >
          <h2 id="summary-title" className="text-xl font-bold">
            Order Summary
          </h2>
          <PromoCode />
          <OrderSummary />
          <Link to="/checkout" className="btn-primary w-full py-3">
            Checkout
          </Link>
        </section>
      </div>
    </div>
  );
};

export default Cart;
