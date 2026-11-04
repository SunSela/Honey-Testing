import wildHoney500ml from "../assets/Image/Photo all Product SCW/500ml.jpg";
import wildHoney100ml from "../assets/Image/Photo all Product SCW/100ml.jpg";
import wildHoney1l from "../assets/Image/Photo all Product SCW/1l.jpg";
import honeyComb from "../assets/Image/Photo all Product SCW/Honey Comb.jpg";
import honeyTube from "../assets/Image/Photo all Product SCW/Honey Tube.jpg";
import angelHoney from "../assets/Image/Photo all Product SCW/AngelHoney.jpg";
import wildHoney200ml from "../assets/Image/Photo all Product SCW/200ml.jpg";
import wildHoney2l from "../assets/Image/Photo all Product SCW/2l.jpg";
import wildHoney5l from "../assets/Image/Photo all Product SCW/5l.jpg";
import saveWildlifeHoney from "../assets/Image/Photo all Product SCW/Honey SaveWildlife.jpg";
import birdNestDrink from "../assets/Image/Photo all Product SCW/Birdnestdirnk.png";
import honeyToothpaste from "../assets/Image/Photo all Product SCW/toothpaste.jpg";

const products = [
  {
    id: 1,
    name: "Wild Forest Honey 500ml",
    description: "Pure Cambodian wild honey in a convenient 500ml bottle.",
    price: "00",
    category: "Raw Wild Honey",
    label: "BESTSELLER",
    image: wildHoney500ml,
  },
  {
    id: 2,
    name: "Raw Honeycomb",
    description: "Natural honeycomb carefully preserved in its own wax cells.",
    price: "00",
    category: "Raw Honeycomb",
    label: "FOREST PURE",
    image: honeyComb,
  },
  {
    id: 3,
    name: "Honey Tube",
    description: "Portable Save Wildlife honey in an easy-to-use tube.",
    price: "00",
    category: "Honey Tube",
    label: "SPRING BATCH",
    image: honeyTube,
  },
  {
    id: 4,
    name: " Honey Savewildlife 1L",
    description: "Pure Save Wildlife honey in a family-size 1-liter bottle.",
    price: "00",
    category: "Raw Wild Honey",
    label: "DARK AMBER",
    image: wildHoney1l,
  },
  {
    id: 5,
    name: "Angel Honey",
    description: "Smooth honey in a convenient squeeze bottle.",
    price: "00",
    category: "Squeeze Bottle",
    label: "SMALL BATCH",
    image: angelHoney,
  },
  {
    id: 6,
    name: "Honey Savewild life 100ml",
    description: "Pure Cambodian wild honey in a handy 100ml jar.",
    price: "00",
    category: "Raw Wild Honey",
    label: "NEW ARRIVAL",
    image: wildHoney100ml,
  },
  {
    id: 7,
    name: "Honey Savewild life 200ml",
    description: "Pure Cambodian wild honey in a compact 200ml jar.",
    price: "00",
    category: "Raw Wild Honey",
    label: "PURE HONEY",
    image: wildHoney200ml,
  },
  {
    id: 8,
    name: "Honey Savewild life 2L",
    description: "A generous 2-liter bottle of pure Save Wildlife honey.",
    price: "00",
    category: "Raw Wild Honey",
    label: "FAMILY SIZE",
    image: wildHoney2l,
  },
  {
    id: 9,
    name: "Honey Savewild life 5L",
    description: "A 5-liter value size of pure Save Wildlife honey.",
    price: "00",
    category: "Raw Wild Honey",
    label: "VALUE SIZE",
    image: wildHoney5l,
  },
  {
    id: 10,
    name: "Honey Savewild life ",
    description: "Pure Save Wildlife honey in a family-size 1-liter bottle.",
    price: "00",
    category: "Raw Wild Honey",
    label: "SAVE WILDLIFE",
    image: saveWildlifeHoney,
  },
  {
    id: 11,
    name: "Bird's Nest Beverage",
    description: "A refreshing ready-to-drink bird's nest beverage.",
    price: "00",
    category: "Beverage",
    label: "READY TO DRINK",
    image: birdNestDrink,
  },
  {
    id: 12,
    name: "Honey Toothpaste",
    description: "Everyday toothpaste featuring honey-inspired ingredients.",
    price: "00",
    category: "Personal Care",
    label: "DAILY CARE",
    image: honeyToothpaste,
  },
];

export const productSizes = [
  { label: "500ml", multiplier: 1 },
  { label: "200ml", multiplier: 0.6 },
  { label: "100ml", multiplier: 0.35 },
];

export default products;
