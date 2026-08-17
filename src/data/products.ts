export type Product = {
  id: string;
  name: string;
  descriptor: string;
  price: string;
  image: string;
  alt: string;
  category: string;
  badge?: string;
};

export const products: Product[] = [
  {
    id: "snapbars",
    name: "Snapbars",
    descriptor: "Soft wax melts for a quick, cosy scent lift.",
    price: "£3.50",
    image: "/Product/Snapbars.jpg",
    alt: "Aroma Magic Snapbars",
    category: "Wax Melts",
    badge: "Popular",
  },
  {
    id: "clam-shell",
    name: "Clam Shell",
    descriptor: "Six melts, beautifully blended and ready to glow.",
    price: "£3.75",
    image: "/Product/Clam Shell.jpg",
    alt: "Aroma Magic Clam Shell wax melts",
    category: "Wax Melts",
  },
  {
    id: "magic-mouses",
    name: "Magic Mouses",
    descriptor: "A charming little pack of four sweet scents.",
    price: "£2.50",
    image: "/Product/Magic Mouses.jpg",
    alt: "Aroma Magic Magic Mouses",
    category: "Wax Melts",
  },
  {
    id: "scoop-of-magic",
    name: "Scoop of Magic Collection",
    descriptor: "A curated bundle of favourites and fresh finds.",
    price: "£7",
    image: "/Product/Scoop.jpg",
    alt: "Aroma Magic Scoop of Magic Collection",
    category: "Collections",
    badge: "Best seller",
  },
  {
    id: "room-spray",
    name: "Room Spray",
    descriptor: "Instant fragrance for freshening every corner.",
    price: "£6",
    image: "/Product/Room Spray.jpg",
    alt: "Aroma Magic Room Spray",
    category: "Fragrance",
  },
  {
    id: "car-freshener",
    name: "Car Freshener",
    descriptor: "Take your favourite scent with you on the road.",
    price: "from £4",
    image: "/Product/Car Freshener.jpg",
    alt: "Aroma Magic Car Freshener",
    category: "Car Fresheners",
  },
  {
    id: "mystery-box",
    name: "Mystery Box",
    descriptor: "A surprise bundle of lovely Aroma Magic goodies.",
    price: "from £10",
    image: "/Product/Mystery Box.jpg",
    alt: "Aroma Magic Mystery Box",
    category: "Gifts",
  },
  {
    id: "flower-bouquet",
    name: "Flower Bouquets",
    descriptor: "A thoughtful gift with a fragrant finish.",
    price: "from £25",
    image: "/Product/Flower Bouquets.jpg",
    alt: "Aroma Magic Flower Bouquets",
    category: "Gifts",
  },
];
