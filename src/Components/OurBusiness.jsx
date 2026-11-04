import { Link } from "react-router-dom";
import angelHoneyImage from "../assets/Image/Image_Our_Business/BusinessCards/angel-honey.jpg";
import birdNestImage from "../assets/Image/Image_Our_Business/BusinessCards/birdnest-beverage.jpg";
import honeyCombImage from "../assets/Image/Image_Our_Business/BusinessCards/raw-honeycomb.jpg";
import honeyTubeImage from "../assets/Image/Image_Our_Business/BusinessCards/honey-tube.jpg";
import forestHoneyImage from "../assets/Image/Image_Our_Business/BusinessCards/wild-forest-honey.jpg";
import toothpasteImage from "../assets/Image/Image_Our_Business/BusinessCards/honey-wellness.jpg";

const businesses = [
  {
    title: "សកម្មភាពយកឃ្មុំ",
    description: "Pure Cambodian honey gathered from forest apiaries.",
    image: forestHoneyImage,
  },
  {
    title: "សំបុកឃ្មុំធម្មជាតិ",
    description: "Natural honeycomb carefully prepared in its own wax cells.",
    image: honeyCombImage,
  },
  {
    title: "Angel Honey",
    description: "A smooth, easy-to-use honey in a convenient squeeze bottle.",
    image: angelHoneyImage,
  },
  {
    title: "Bird's Nest Beverage",
    description: "A ready-to-enjoy drink featuring bird's nest.",
    image: birdNestImage,
  },
  {
    title: "Honey Toothpaste",
    description: "A honey-inspired toothpaste made for everyday oral care.",
    image: toothpasteImage,
  },
  {
    title: "Honey Tube",
    description: "A portable honey tube for easy serving at home or on the go.",
    image: honeyTubeImage,
  },
];

export default function OurBusiness() {
  return (
    <section
      id="business"
      className="bg-[#d74d0d] px-5 py-16 text-white sm:px-6"
    >
      <div className="mx-auto max-w-7xl">
        <header className="mb-10 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-white/75">
            What we make
          </p>
          <h2 className="mt-3 text-3xl font-bold md:text-4xl">Our Business</h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-6 text-white/85">
            Discover our range of honey, wellness, and refreshment products.
          </p>
        </header>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {businesses.map((business) => (
            <Link
              key={business.title}
              to="/business"
              aria-label={`Learn more about ${business.title}`}
              className="group overflow-hidden rounded-lg bg-white text-gray-900 shadow-sm transition hover:-translate-y-1 hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              <div className="aspect-4/3 overflow-hidden bg-[#f3f0e9]">
                <img
                  src={business.image}
                  alt={business.title}
                  loading="lazy"
                  className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <div className="p-5">
                <h3 className="text-lg font-semibold">{business.title}</h3>
                <p className="mt-2 text-sm leading-6 text-gray-600">
                  {business.description}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
