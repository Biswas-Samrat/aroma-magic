export type FragranceCategory =
  | "Laundry & Cleaning"
  | "Perfume Inspired"
  | "Sweets"
  | "Baby";

export type FragranceGroup = {
  name: FragranceCategory;
  items: string[];
};

export const fragranceGroups: FragranceGroup[] = [
  {
    name: "Laundry & Cleaning",
    items: [
      "Spring Awakening",
      "Fresh Linen",
      "Sea Breeze",
      "Vacay Vibes",
      "Zap French Soap",
      "Lenny Pink Tulips & White Jasmine",
      "Flashy Lemon",
      "Soft Touch",
      "Perfect Pooch",
      "Spanish Pet",
    ],
  },
  {
    name: "Perfume Inspired",
    items: [
      "Alien",
      "Black Opium",
      "Jimmy Blue",
      "Sauvage",
      "Mr Million",
      "Daisys",
      "Denim Jeans",
      "Le Male",
      "Ice Pixie",
      "Just Jimmy Blue",
    ],
  },
  {
    name: "Sweets",
    items: [
      "Pineapple",
      "Watermelon",
      "Marshmallow & Cherry",
      "Snowflake Cookie",
      "Black Cherry",
      "Splash of Melon",
      "Chewy Lemonade",
      "Hot Cross Buns",
      "Cola",
    ],
  },
  {
    name: "Baby",
    items: ["Newborn Cuddles", "Bathe The Baby", "Breathe Easy Baby"],
  },
];
