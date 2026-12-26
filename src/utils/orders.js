import { readJSON, writeJSON } from "./storage";

const STORAGE_KEY = "orders";

function readOrders() {
  const orders = readJSON(STORAGE_KEY, []);
  return Array.isArray(orders) ? orders : [];
}

export const getOrders = (email) =>
  readOrders().filter((order) => order.email === email);

export function saveOrder(details) {
  const order = {
    id: Date.now().toString(36).toUpperCase(),
    placedAt: new Date().toISOString(),
    ...details,
  };
  return writeJSON(STORAGE_KEY, [order, ...readOrders()]) ? order : null;
}
