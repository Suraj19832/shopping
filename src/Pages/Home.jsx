import React, { useMemo } from "react";
import { Link } from "react-router-dom";
import { BsArrowLeftCircleFill, BsArrowRightCircleFill } from "react-icons/bs";
import Service from "./Service";
import Gallery from "./Gallery";
import { fetchCatalog } from "../Services/api";
import useAsync from "../hooks/useAsync";
import useSlideshow from "../hooks/useSlideshow";
import ProductGrid, { ProductGridSkeleton } from "../Components/ProductGrid";
import ErrorMessage from "../Components/ErrorMessage";
import { unsplash } from "../utils/images";

const slides = [
  "1441986300917-64674bd600d8",
  "1553531889-56cc480ac5cb",
  "1521335629791-ce4aec67dd15",
  "1550344071-13ecada2a91d",
  "1556905055-8f358a7a47b2",
];

const TopRated = () => {
  const { status, data, retry } = useAsync(fetchCatalog);
  const products = useMemo(
    () =>
      [...(data?.products ?? [])]
        .sort((a, b) => b.rating - a.rating)
        .slice(0, 4),
    [data]
  );

  return (
    <section>
      <div className="mb-6 flex items-baseline justify-between">
        <h2 className="text-2xl font-bold">Top rated</h2>
        <Link to="/products?sort=rating" className="text-sm font-semibold underline">
          See all
        </Link>
      </div>
      {status === "loading" && <ProductGridSkeleton count={4} />}
      {status === "error" && (
        <ErrorMessage onRetry={retry}>We couldn't load the products.</ErrorMessage>
      )}
      {status === "success" && <ProductGrid products={products} />}
    </section>
  );
};

const Slideshow = () => {
  const { index, next, previous } = useSlideshow(slides.length);
  return (
    <section aria-label="Store photos" className="relative">
      <img
        src={unsplash(slides[index], 1470)}
        alt=""
        className="h-56 w-full rounded-xl object-cover sm:h-[600px]"
      />
      <button
        type="button"
        aria-label="Previous photo"
        onClick={previous}
        className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-white"
      >
        <BsArrowLeftCircleFill size={36} />
      </button>
      <button
        type="button"
        aria-label="Next photo"
        onClick={next}
        className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-white"
      >
        <BsArrowRightCircleFill size={36} />
      </button>
    </section>
  );
};

const Home = () => (
  <>
    <section className="relative">
      <img
        src={unsplash("1483985988355-763728e1935b", 1470)}
        alt=""
        className="h-[26rem] w-full object-cover sm:h-[34rem]"
      />
      <div className="absolute inset-0 flex items-center bg-gradient-to-r from-black/75 to-black/10">
        <div className="mx-auto w-full max-w-7xl px-4 text-white sm:px-6">
          <h1 className="max-w-xl text-3xl font-extrabold sm:text-5xl">
            Discover Your Next Adventure
          </h1>
          <p className="mt-4 max-w-md text-lg sm:text-2xl">
            Shop our latest arrivals and unleash your style
          </p>
          <Link
            to="/products"
            className="mt-6 inline-block rounded-md bg-orange-500 px-6 py-3 font-semibold text-black transition-colors hover:bg-orange-400"
          >
            Shop now
          </Link>
        </div>
      </div>
    </section>

    <div className="page space-y-14">
      <Service />
      <TopRated />
      <Slideshow />
      <section className="grid gap-4 md:grid-cols-[2fr_3fr]">
        <h2 className="text-2xl font-bold sm:text-3xl">
          MEDAL WORTHY BRANDS TO BAG
        </h2>
        <div>
          <p className="leading-relaxed text-gray-700">
            At E-Commerce you will find myriad options in smart formal shirts
            and trousers, cool T-shirts and jeans, or kurta and pyjama
            combinations for men. Wear your attitude with printed T-shirts.
            Create the back-to-campus vibe with varsity T-shirts and distressed
            jeans.
          </p>
          <div className="mt-5 flex gap-3">
            <Link to="/mens" className="btn-primary">
              Shop mens
            </Link>
            <Link to="/about" className="btn-secondary">
              Learn more
            </Link>
          </div>
        </div>
      </section>
      <Gallery />
    </div>
  </>
);

export default Home;
