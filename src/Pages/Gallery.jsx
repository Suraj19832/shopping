import React from "react";
import { unsplash, unsplashPlus } from "../utils/images";

const photos = [
  { src: unsplash("1567113463300-102a7eb3cb26", 700) },
  { src: unsplash("1490114538077-0a7f8cb49891", 700) },
  { src: unsplash("1532561685579-890e8f61456a", 1000), wide: true },
  { src: unsplashPlus("1664876514393-43d54a364888", 1000), wide: true },
  { src: unsplash("1556011299-650a931cbfae", 700) },
  { src: unsplash("1535984052160-77931dbfe0d5", 700) },
];

// Purely decorative, so the images are hidden from screen readers.
const Gallery = () => (
  <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
    {photos.map(({ src, wide }) => (
      <img
        key={src}
        src={src}
        alt=""
        loading="lazy"
        className={`h-48 w-full rounded-xl object-cover sm:h-72 ${
          wide ? "col-span-2" : ""
        }`}
      />
    ))}
  </div>
);

export default Gallery;
