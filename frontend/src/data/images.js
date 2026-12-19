export const img = (file) => `/images/${file}`;

export const images = {
  hero: img("hero.jpg"),
  about: img("about.jpg"),
  studio: [img("studio-1.jpg"), img("studio-2.jpg"), img("studio-3.jpg")],
};
