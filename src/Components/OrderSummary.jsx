import React from "react";
import { useCart } from "../context/CartContext";
import { formatPrice } from "../utils/format";

const Row = ({ label, children, className = "" }) => (
  <div className={`flex justify-between ${className}`}>
    <dt>{label}</dt>
    <dd>{children}</dd>
  </div>
);

const OrderSummary = () => {
  const { count, subtotal, discount, promoCode, shipping, total } = useCart();
  return (
    <dl className="space-y-3 text-sm">
      <Row label={`Items (${count})`}>{formatPrice(subtotal)}</Row>
      {discount > 0 && (
        <Row label={`Promo ${promoCode}`} className="text-green-700">
          −{formatPrice(discount)}
        </Row>
      )}
      <Row label="Standard shipping">{formatPrice(shipping)}</Row>
      <Row label="Total" className="border-t pt-3 text-base font-bold">
        {formatPrice(total)}
      </Row>
    </dl>
  );
};

export default OrderSummary;
