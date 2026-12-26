import React, { useEffect, useState } from "react";
import { useCart } from "../context/CartContext";

const AddToCartButton = ({ product, className = "" }) => {
  const { items, addItem } = useCart();
  const [justAdded, setJustAdded] = useState(0);

  useEffect(() => {
    if (!justAdded) return undefined;
    const timer = setTimeout(() => setJustAdded(0), 1500);
    return () => clearTimeout(timer);
  }, [justAdded]);

  const inCart = items.find((item) => item.id === product.id)?.quantity ?? 0;
  const soldOut = product.stock === 0;
  const atLimit = !soldOut && inCart >= product.stock;

  let label = "Add to Cart";
  if (soldOut) label = "Out of stock";
  else if (justAdded) label = "Added ✓";
  else if (atLimit) label = "All stock in cart";

  return (
    <button
      type="button"
      disabled={soldOut || atLimit}
      onClick={() => {
        addItem(product);
        setJustAdded((n) => n + 1);
      }}
      className={`btn-primary ${className}`}
    >
      <span aria-live="polite">{label}</span>
    </button>
  );
};

export default AddToCartButton;
