export const unsplash = (id, width = 1200) =>
  `https://images.unsplash.com/photo-${id}?q=80&w=${width}&auto=format&fit=crop`;

export const unsplashPlus = (id, width = 1200) =>
  `https://plus.unsplash.com/premium_photo-${id}?q=80&w=${width}&auto=format&fit=crop`;
