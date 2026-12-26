import React, { useCallback, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { IoMdStar } from "react-icons/io";
import { fetchProduct } from "../Services/api";
import useAsync from "../hooks/useAsync";
import AddToCartButton from "../Components/AddToCartButton";
import ErrorMessage from "../Components/ErrorMessage";
import NotFound from "./NotFound";
import { formatPrice } from "../utils/format";

const Details = ({ product }) => {
  const [image, setImage] = useState(product.images[0]);

  return (
    <>
      <div className="grid gap-8 md:grid-cols-2">
        <div className="min-w-0">
          <img
            src={image}
            alt={product.title}
            className="h-80 w-full rounded-xl bg-gray-100 object-contain sm:h-[28rem]"
          />
          {product.images.length > 1 && (
            <div className="mt-3 flex gap-3 overflow-x-auto p-1">
              {product.images.map((src, i) => (
                <button
                  key={src}
                  type="button"
                  aria-label={`Show image ${i + 1}`}
                  aria-pressed={src === image}
                  onClick={() => setImage(src)}
                  className={`h-20 w-20 shrink-0 rounded-lg border-2 bg-gray-100 ${
                    src === image ? "border-black" : "border-transparent"
                  }`}
                >
                  <img src={src} alt="" className="h-full w-full object-contain" />
                </button>
              ))}
            </div>
          )}
        </div>

        <div>
          <p className="text-gray-600">{product.brand}</p>
          <h1 className="text-2xl font-bold sm:text-3xl">{product.title}</h1>
          <p className="mt-2 flex items-center gap-1 text-sm">
            <IoMdStar className="text-amber-500" size={20} aria-hidden="true" />
            <span className="sr-only">Rated </span>
            {product.rating.toFixed(1)} ({product.reviews.length} reviews)
          </p>
          <p className="mt-4 text-3xl font-bold">{formatPrice(product.price)}</p>
          <p className="mt-4 leading-relaxed text-gray-700">
            {product.description}
          </p>
          <AddToCartButton product={product} className="mt-6 w-full py-3 sm:w-64" />
          <dl className="mt-6 grid grid-cols-[auto_1fr] gap-x-6 gap-y-2 text-sm">
            <dt className="text-gray-600">Availability</dt>
            <dd>{product.availabilityStatus}</dd>
            <dt className="text-gray-600">Shipping</dt>
            <dd>{product.shippingInformation}</dd>
            <dt className="text-gray-600">Warranty</dt>
            <dd>{product.warrantyInformation}</dd>
            <dt className="text-gray-600">Returns</dt>
            <dd>{product.returnPolicy}</dd>
          </dl>
        </div>
      </div>

      {product.reviews.length > 0 && (
        <section className="mt-12">
          <h2 className="mb-4 text-xl font-bold">Reviews</h2>
          <ul className="grid gap-4 md:grid-cols-3">
            {product.reviews.map((review, i) => (
              <li key={i} className="rounded-lg border border-gray-200 p-4">
                <p className="font-semibold">{review.reviewerName}</p>
                <p className="text-sm text-gray-600">{review.rating} out of 5</p>
                <p className="mt-2">{review.comment}</p>
              </li>
            ))}
          </ul>
        </section>
      )}
    </>
  );
};

const ProductDetails = () => {
  const { id } = useParams();
  const load = useCallback(() => fetchProduct(id), [id]);
  const { status, data, error, retry } = useAsync(load);

  if (error?.response?.status === 404) return <NotFound />;

  return (
    <div className="page">
      <Link to="/products" className="mb-6 inline-block text-sm font-semibold underline">
        All products
      </Link>
      {status === "loading" && (
        <div
          role="status"
          aria-label="Loading product"
          className="h-96 animate-pulse rounded-xl bg-gray-200"
        />
      )}
      {status === "error" && (
        <ErrorMessage onRetry={retry}>
          We couldn't load this product. Check your connection and try again.
        </ErrorMessage>
      )}
      {status === "success" && <Details key={data.id} product={data} />}
    </div>
  );
};

export default ProductDetails;
