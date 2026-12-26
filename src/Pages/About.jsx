import React from "react";
import { motion } from "framer-motion";
import useSlideshow from "../hooks/useSlideshow";
import { unsplash } from "../utils/images";

const photos = [
  "1557821552-17105176677c",
  "1555529669-e69e7aa0ba9a",
  "1521335629791-ce4aec67dd15",
  "1540959733332-eab4deabeeaf",
];

const highlights = [
  {
    title: "Leadership Principles",
    text: "Our Leadership Principles are more than inspirational wall hangings. The 16 principles guide our discussions and decisions every day.",
  },
  {
    title: "Awards and Recognition",
    text: "We are honoured to be recognised for the work we do on behalf of our customers, employees, and communities every day.",
  },
  {
    title: "Facts About E-Commerce",
    text: "Facts about E-COMMERCE, its employees, communities, and customers.",
  },
];

const About = () => {
  const { index } = useSlideshow(photos.length);

  return (
    <div className="page space-y-14">
      <h1 className="text-center text-3xl font-bold sm:text-4xl">About Us</h1>
      <div className="grid items-center gap-8 md:grid-cols-2">
        <motion.img
          key={index}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          src={unsplash(photos[index], 900)}
          alt=""
          className="h-64 w-full rounded-xl object-cover sm:h-80"
        />
        <p className="text-lg font-semibold sm:text-xl">
          We specialize in providing high-quality shirts for every occasion. Our
          shirts are crafted from the finest materials and designed to keep you
          comfortable and stylish.
        </p>
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        {highlights.map(({ title, text }) => (
          <section key={title} className="rounded-xl bg-gray-100 px-6 py-10 text-center">
            <h2 className="mb-3 text-xl font-semibold">{title}</h2>
            <p className="leading-relaxed text-gray-700">{text}</p>
          </section>
        ))}
      </div>
      <p className="leading-relaxed">
        Our Site is guided by four principles: customer obsession rather than
        competitor focus, passion for invention, commitment to operational
        excellence, and long-term thinking. our site strives to be Earth’s most
        customer-centric company, Earth’s best employer, and Earth’s safest
        place to work. Customer reviews, 1-Click shopping, personalized
        recommendations, Prime, Fulfillment by Amazon, AWS, Kindle Direct
        Publishing, Kindle, Career Choice, Fire tablets, Fire TV, Amazon Echo,
        Alexa, Just Walk Out technology, Amazon Studios, and The Climate Pledge
        are some of the things pioneered by E-COMMERCE.
      </p>
      <figure className="mx-auto max-w-3xl text-center">
        <svg
          aria-hidden="true"
          fill="currentColor"
          className="mx-auto mb-6 h-8 w-8 text-gray-400"
          viewBox="0 0 975.036 975.036"
        >
          <path d="M925.036 57.197h-304c-27.6 0-50 22.4-50 50v304c0 27.601 22.4 50 50 50h145.5c-1.9 79.601-20.4 143.3-55.4 191.2-27.6 37.8-69.399 69.1-125.3 93.8-25.7 11.3-36.8 41.7-24.8 67.101l36 76c11.6 24.399 40.3 35.1 65.1 24.399 66.2-28.6 122.101-64.8 167.7-108.8 55.601-53.7 93.7-114.3 114.3-181.9 20.601-67.6 30.9-159.8 30.9-276.8v-239c0-27.599-22.401-50-50-50zM106.036 913.497c65.4-28.5 121-64.699 166.9-108.6 56.1-53.7 94.4-114.1 115-181.2 20.6-67.1 30.899-159.6 30.899-277.5v-239c0-27.6-22.399-50-50-50h-304c-27.6 0-50 22.4-50 50v304c0 27.601 22.4 50 50 50h145.5c-1.9 79.601-20.4 143.3-55.4 191.2-27.6 37.8-69.4 69.1-125.3 93.8-25.7 11.3-36.8 41.7-24.8 67.101l35.9 75.8c11.601 24.399 40.501 35.2 65.301 24.399z" />
        </svg>
        <blockquote className="text-lg leading-relaxed text-gray-700">
          Working to earn and keep our customers’ trust is the single biggest
          driver of E-COMMERCE Day 1 approach. OUR decision-making process asks
          employees to consider whether an action is a one-way
          door—consequential and nearly irreversible—or a two-way door, easy to
          change course and go back. Discover more about who we are through our
          Annual Letters to Shareholders from 1997 through today.
        </blockquote>
        <figcaption className="mt-6">
          <p className="text-sm font-semibold tracking-wider">BEN TENNYSON</p>
          <p className="text-gray-600">Senior Product Designer</p>
        </figcaption>
      </figure>
    </div>
  );
};

export default About;
