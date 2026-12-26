import React from "react";
import { render } from "@testing-library/react";
import App from "./App";

export const catalog = {
  categories: [
    { slug: "laptops", name: "Laptops" },
    { slug: "mens-shirts", name: "Mens Shirts" },
    { slug: "mens-shoes", name: "Mens Shoes" },
  ],
  products: [
    { id: 1, title: "Zen Laptop", brand: "Asus", category: "laptops", price: 900, rating: 4.1, stock: 5, thumbnail: "a.webp" },
    { id: 2, title: "Air Laptop", brand: "Apple", category: "laptops", price: 1200, rating: 4.9, stock: 2, thumbnail: "b.webp" },
    { id: 3, title: "Check Shirt", brand: "Gigabyte", category: "mens-shirts", price: 30, rating: 3.2, stock: 9, thumbnail: "c.webp" },
    { id: 4, title: "Air Trainers", brand: "Nike", category: "mens-shoes", price: 150, rating: 4.5, stock: 0, thumbnail: "d.webp" },
  ],
};

export const account = {
  firstName: "Asha",
  lastName: "Roy",
  phone: "9876543210",
  email: "asha@example.com",
  password: "password1",
};

export function renderAt(path) {
  window.history.pushState(null, "", path);
  return render(<App />);
}

export function seed(entries) {
  Object.entries(entries).forEach(([key, value]) =>
    localStorage.setItem(key, JSON.stringify(value))
  );
}
