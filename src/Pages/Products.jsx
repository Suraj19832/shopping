import React from "react";
import ProductBrowser from "../Components/ProductBrowser";
import CategoryTile from "../Components/CategoryTile";
import { unsplash } from "../utils/images";

const collections = [
  { title: "Women's dresses", category: "womens-dresses", image: "1534452203293-494d7ddbf7e0" },
  { title: "Men's shirts", category: "mens-shirts", image: "1516762689617-e1cffcef479d" },
  { title: "Women's shoes", category: "womens-shoes", image: "1509472290917-08d8d47c5fca" },
];

const Products = () => (
  <>
    <div className="relative">
      <img
        src={unsplash("1522682078546-47888fe04e81", 1470)}
        alt=""
        className="h-40 w-full object-cover sm:h-64"
      />
      <div className="absolute inset-0 flex items-center bg-black/50">
        <h1 className="mx-auto w-full max-w-7xl px-4 text-3xl font-bold text-orange-400 sm:px-6 sm:text-5xl">
          ALL PRODUCTS
        </h1>
      </div>
    </div>
    <div className="page">
      <ProductBrowser />
      <section className="mt-16">
        <h2 className="mb-6 text-2xl font-bold">Shop by collection</h2>
        <div className="grid gap-4 sm:grid-cols-3">
          {collections.map((item) => (
            <CategoryTile key={item.category} {...item} />
          ))}
        </div>
      </section>
    </div>
  </>
);

export default Products;
