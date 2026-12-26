import React, {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useReducer,
} from "react";
import { readJSON, writeJSON } from "../utils/storage";
import { roundMoney } from "../utils/format";

const STORAGE_KEY = "cart";
export const SHIPPING_FEE = 25;
const PROMO_CODES = { SUNDAY50: 0.5 };

export const isValidPromo = (code) => Object.hasOwn(PROMO_CODES, code);

const emptyCart = { items: [], promoCode: "" };

const maxQuantity = (item) =>
  Number.isFinite(item.stock) ? item.stock : Infinity;

export function cartReducer(state, action) {
  switch (action.type) {
    case "add": {
      const { id, title, brand, price, thumbnail, stock } = action.product;
      const existing = state.items.find((item) => item.id === id);
      const quantity = (existing?.quantity ?? 0) + 1;
      if (quantity > maxQuantity({ stock })) return state;
      const line = { id, title, brand, price, thumbnail, stock, quantity };
      return {
        ...state,
        items: existing
          ? state.items.map((item) => (item.id === id ? line : item))
          : [...state.items, line],
      };
    }
    case "setQuantity":
      return {
        ...state,
        items: state.items.map((item) =>
          item.id === action.id
            ? {
                ...item,
                quantity: Math.min(
                  Math.max(1, action.quantity),
                  maxQuantity(item)
                ),
              }
            : item
        ),
      };
    case "remove":
      return {
        ...state,
        items: state.items.filter((item) => item.id !== action.id),
      };
    case "setPromo":
      return { ...state, promoCode: action.code };
    case "clear":
      return emptyCart;
    default:
      return state;
  }
}

// Totals are always derived from the current items, so the discount can never
// go stale when quantities change.
export function getTotals({ items, promoCode }) {
  const subtotal = roundMoney(
    items.reduce((sum, item) => sum + item.price * item.quantity, 0)
  );
  const discount = roundMoney(subtotal * (PROMO_CODES[promoCode] ?? 0));
  const shipping = items.length > 0 ? SHIPPING_FEE : 0;
  return {
    count: items.reduce((sum, item) => sum + item.quantity, 0),
    subtotal,
    discount,
    shipping,
    total: roundMoney(subtotal - discount + shipping),
  };
}

function loadCart() {
  const saved = readJSON(STORAGE_KEY, emptyCart);
  if (!Array.isArray(saved.items)) return emptyCart;
  return {
    items: saved.items.filter(
      (item) => item && item.id && item.price >= 0 && item.quantity >= 1
    ),
    promoCode: isValidPromo(saved.promoCode) ? saved.promoCode : "",
  };
}

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [cart, dispatch] = useReducer(cartReducer, undefined, loadCart);

  useEffect(() => {
    writeJSON(STORAGE_KEY, cart);
  }, [cart]);

  const value = useMemo(
    () => ({
      ...cart,
      ...getTotals(cart),
      addItem: (product) => dispatch({ type: "add", product }),
      setQuantity: (id, quantity) =>
        dispatch({ type: "setQuantity", id, quantity }),
      removeItem: (id) => dispatch({ type: "remove", id }),
      setPromo: (code) => dispatch({ type: "setPromo", code }),
      clearCart: () => dispatch({ type: "clear" }),
    }),
    [cart]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export const useCart = () => useContext(CartContext);
