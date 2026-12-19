import { img } from "./images";

export const portfolioFilters = ["All", "Bridal", "Natural", "Glam", "Before & After"];
export const portfolio = [
  { id: 1, category: "Bridal", caption: "Bridal · classic and luminous", src: img("portfolio-1.jpg") },
  { id: 2, category: "Natural", caption: "Natural · skin first", src: img("portfolio-2.jpg") },
  { id: 3, category: "Glam", caption: "Full glam · evening", src: img("portfolio-3.jpg") },
  { id: 4, category: "Before & After", caption: "Transformation · soft glam", before: img("before-1.jpg"), after: img("after-1.jpg") },
  { id: 5, category: "Bridal", caption: "Bridal · soft romantic", src: img("portfolio-4.jpg") },
  { id: 6, category: "Glam", caption: "Glam · bold lip", src: img("portfolio-5.jpg") },
  { id: 7, category: "Natural", caption: "Natural · everyday polish", src: img("portfolio-6.jpg") },
  { id: 8, category: "Before & After", caption: "Transformation · bridal", before: img("before-2.jpg"), after: img("after-2.jpg") },
];
