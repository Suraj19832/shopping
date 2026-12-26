import React from "react";
import { Link } from "react-router-dom";
import { unsplash } from "../utils/images";

const CategoryTile = ({ title, category, image }) => (
  <Link
    to={`/products?category=${category}`}
    className="group relative block h-48 overflow-hidden rounded-xl bg-gray-200 sm:h-56"
  >
    <img
      src={unsplash(image, 600)}
      alt=""
      loading="lazy"
      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
    />
    <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent px-4 pb-3 pt-10 text-lg font-semibold text-white">
      {title}
    </span>
  </Link>
);

export default CategoryTile;
