import { Link } from "react-router-dom";
import products from "./Groupproduct";

export default function ProductSection() {
  return (
    <section id="products" className=" px-4 py-16 text-white sm:px-6">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-amber-400">
            From forest to table
          </p>
          <h2 className="mt-3 text-3xl font-bold md:text-4xl">Our Products</h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-gray-400">
            Small-batch honey and pollen, gathered with care from wild forest
            apiaries.
          </p>
          <Link
            to="/product"
            className="mt-4 block w-fit shrink-0 rounded-full bg-amber-500 px-5 py-2 text-left text-[10px] font-bold text-white transition hover:text-black"
          >
            See All Products
          </Link>
          {/* <button className="flex shrink-0 items-center gap-2 rounded-full px-5 py-2 text-[10px] font-bold text-white transition hover:bg-[#D69E00] hover:text-black">
            {""}
            See all blogs
          </button> */}
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {products.slice(0, 7).map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ProductCard({ product }) {
  return (
    <article className="overflow-hidden rounded-xl border-2 border-[#FFD54A] bg-[#FFF4C7] text-[#171717] transition duration-300 hover:-translate-y-1 hover:shadow-lg">
      <div className="relative aspect-4/3 object-fill w-full overflow-hidden bg-[#f5f1e9]">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="block h-full w-full object-cover transition-transform duration-500 hover:scale-105"
        />
        <span className="absolute left-3 top-3 rounded bg-black/75 px-2 py-1 text-[9px] font-semibold tracking-wider text-white">
          {product.label}
        </span>
      </div>

      <div className="p-4">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-[10px] uppercase tracking-wider text-[#92552A]">
              {product.category}
            </p>
            <h3 className="mt-1 text-sm font-semibold">{product.name}</h3>
          </div>
          <span className={`font-bold text-[#171717] ${product.price == null ? "text-sm" : "text-lg"}`}>
            {product.price == null ? "Contact for price" : `$${product.price}`}
          </span>
        </div>
        <p className="mt-2 min-h-10 text-xs leading-5 text-[#45413A]">
          {product.description}
        </p>
        <Link
          to={`/product/${product.id}`}
          className="mt-5 inline-flex rounded-full bg-black px-4 py-2 text-sm font-semibold text-[#FFD52D] transition hover:bg-[#D69E00] hover:text-black"
        >
          Order Now
        </Link>
      </div>
    </article>
  );
}
