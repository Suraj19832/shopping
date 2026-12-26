import React from "react";
import { Link } from "react-router-dom";
import { IoMdStar } from "react-icons/io";
import AddToCartButton from "./AddToCartButton";
import { formatPrice } from "../utils/format";

const ProductCard = ({ product }) => (
  <article
    aria-label={product.title}
    className="flex flex-col rounded-xl border border-gray-200 bg-white p-3 transition-shadow hover:shadow-lg sm:p-4"
  >
    <Link to={`/products/${product.id}`} className="group flex flex-1 flex-col">
      <div className="overflow-hidden rounded-lg bg-gray-100">
        <img
          src={product.thumbnail}
          alt=""
          loading="lazy"
          className="h-36 w-full object-contain transition-transform duration-300 group-hover:scale-105 sm:h-52"
        />
      </div>
      <h3 className="mt-3 line-clamp-2 text-sm font-semibold sm:text-base">
        {product.title}
      </h3>
      <p className="text-xs text-gray-500">{product.brand}</p>
    </Link>
    <div className="my-3 flex items-center justify-between">
      <span className="font-bold">{formatPrice(product.price)}</span>
      <span className="flex items-center text-sm text-gray-700">
        <IoMdStar className="text-amber-500" size={18} aria-hidden="true" />
        <span className="sr-only">Rated </span>
        {product.rating.toFixed(1)}
      </span>
    </div>
    <AddToCartButton product={product} className="w-full" />
  </article>
);

export default ProductCard;
