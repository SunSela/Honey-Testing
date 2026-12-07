import honeysavewildlife from "../assets/Image/Photo_all_Product/HoneySavewildlife.jpg";
import honeyComb from "../assets/Image/Photo_all_Product/HoneyComb.jpg";
import honeyTube from "../assets/Image/Photo_all_Product/HoneyTube.jpg";
import angelHoney from "../assets/Image/Photo_all_Product/AngelHoney.jpg";
import toothPaste from "../assets/Image/Photo_all_Product/toothpaste.jpg";
import birdNest from "../assets/Image/Photo_all_Product/Birdnestdirnk.png";
import honeyBigSize from "../assets/Image/Photo_all_Product/Honey_Bigsize.jpg";
import beePollen from "../assets/Image/Photo_all_Product/beepolen.jpg";
import beeswax from "../assets/Image/Photo_all_Product/Beeswax.jpg";

// declare variable product
const products = [
  {
    id: 1,
    name: "Honey Save Wildlife",
    description: " Is a good chooise for healthy and  life style 500ml bottle.",
    price: "10",
    category: "Raw Wild Honey",
    label: "BESTSELLER",
    image: honeysavewildlife,
    sizes: [
      { size: "100ml", price: 5 },
      { size: "200ml", price: 20 },
      { size: "500ml", price: 35 },
    ],
  },
  {
    id: 2,
    name: "Raw Honeycomb",
    description: "Natural honeycomb carefully preserved in its own wax cells.",
    price: "5.95",
    category: "Raw Honeycomb",
    label: "FOREST PURE",
    image: honeyComb,
    hideSizeSelector: true,
  },
  {
    id: 3,
    name: "Honey Tube",
    description: "Portable Save Wildlife honey in an easy-to-use tube.",
    price: "1.50",
    category: "Honey Tube",
    label: "SPRING BATCH",
    image: honeyTube,
    hideSizeSelector: true,
  },
  {
    id: 4,
    name: "Angel Honey",
    description: "Pure Save Wildlife honey in a family-size 1-liter bottle.",
    price: "6.00",
    category: "Raw Wild Honey",
    label: "DARK AMBER",
    image: angelHoney,
    sizes: [
      { size: "500g", price: 3.2 },
      { size: "1000g", price: 6 },
    ],
  },
  {
    id: 5,
    name: "Toothpaste",
    description: "Smooth honey in a convenient squeeze bottle.",
    price: "1.75",
    category: "Squeeze Bottle",
    label: "SMALL BATCH",
    image: toothPaste,
    hideSizeSelector: true,
  },
  {
    id: 6,
    name: "Bird Nest Drink",
    description: "Pure Cambodian wild honey in a handy 100ml jar.",
    price: "2.50",
    category: "Raw Wild Honey",
    label: "NEW ARRIVAL",
    image: birdNest,
    hideSizeSelector: true,
  },
  {
    id: 7,
    name: "Honey Big Size",
    description: "Pure Cambodian wild honey available in 1L, 2L, and 5L sizes.",
    price: "7.50",
    category: "Raw Wild Honey",
    label: "BIG SIZE",
    image: honeyBigSize,
    sizes: [
      { size: "1L", price: 7.5 },
      { size: "2L", price: 14.5 },
      { size: "5L", price: 35 },
    ],
  },
  {
    id: 8,
    name: "Bee Pollen",
    description: "Bee pollen in a convenient pack.",
    price: "25",
    category: "Bee Pollen",
    label: "NEW ARRIVAL",
    image: beePollen,
    hideSizeSelector: true,
  },
  {
    id: 9,
    name: "Beeswax",
    description: "Natural beeswax from our beekeeping harvest.",
    price: 15,
    category: "Beeswax",
    label: "NEW ARRIVAL",
    image: beeswax,
    hideSizeSelector: true,
  },
];

export const productSizes = [
  { label: "500ml", multiplier: 1 },
  { label: "200ml", multiplier: 0.6 },
  { label: "100ml", multiplier: 0.35 },
];

export default products;
