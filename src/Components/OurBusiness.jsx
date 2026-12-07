import { Link } from "react-router-dom";
import harvestingImage from "../assets/Image/Image_Our_Business/Hravesting/DSCF7117.jpg";
import beekeepingImage from "../assets/Image/Image_Our_Business/Beekeeping/DSCF7182.jpg";
import trainingImage from "../assets/Image/Image_Our_Business/Traning/DSCF6907.jpg";
import productionImage from "../assets/Image/Image_Our_Business/Hravesting/DSCF7312.jpg";

const businesses = [
  {
    title: "សកម្មភាពយកឃ្មុំ",
    description: "Pure Cambodian honey gathered from forest apiaries.",
    image: harvestingImage,
  },
  {
    title: "សំបុកឃ្មុំធម្មជាតិ",
    description: "Natural honeycomb carefully prepared in its own wax cells.",
    image: beekeepingImage,
  },
  {
    title: "Traning",
    description: "A smooth, easy-to-use honey in a convenient squeeze bottle.",
    image: trainingImage,
  },
  {
    title: "ការប្រមូលទឹកឃ្មុំ",
    description: "A ready-to-enjoy drink featuring bird's nest.",
    image: productionImage,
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
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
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
