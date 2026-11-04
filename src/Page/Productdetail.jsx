import { Link, useParams } from "react-router-dom";
import products, { productSizes } from "../Components/Groupproduct";

export default function Productdetail() {
  const { id } = useParams();
  const product = products.find((item) => String(item.id) === String(id));

  if (!product) {
    return (
      <section className="mx-auto max-w-4xl px-5 py-20 text-center sm:px-6">
        <h1 className="text-3xl font-bold text-white">Product not found</h1>
        <Link to="/product" className="mt-6 inline-block rounded-full bg-amber-400 px-5 py-3 font-semibold text-black">
          Back to products
        </Link>
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-7xl px-5 py-20 sm:px-6">
      <div className="grid gap-10 rounded-3xl border border-white/10 bg-[#171719] p-6 md:grid-cols-2 md:p-10">
        <div className="overflow-hidden rounded-2xl bg-[#f5f1e9]">
          <img
            src={product.image}
            alt={product.name}
            className="h-full w-full object-cover"
          />
        </div>

        <div className="flex flex-col justify-center">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-amber-400">
            {product.category}
          </p>
          <h1 className="mt-4 text-4xl font-bold text-white">{product.name}</h1>

          <div className="mt-4 flex items-center gap-3">
            <span className="rounded-full bg-amber-400 px-3 py-1 text-xs font-bold text-black">
              {product.label}
            </span>
            <span className="text-2xl font-bold text-amber-400">${product.price}</span>
          </div>

          <p className="mt-6 text-base leading-7 text-gray-300">{product.description}</p>

          <div className="mt-8">
            <p className="text-sm font-semibold text-white">Available sizes</p>
            <div className="mt-3 flex flex-wrap gap-3">
              {productSizes.map((size) => (
                <button
                  key={size.label}
                  type="button"
                  className="rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm text-white transition hover:border-amber-400 hover:text-amber-300"
                >
                  {size.label}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              to="/contact-card"
              className="rounded-full bg-amber-400 px-6 py-3 font-semibold text-black transition hover:bg-amber-300"
            >
              Order Now
            </Link>
            <Link
              to="/product"
              className="rounded-full border border-white/15 px-6 py-3 font-semibold text-white transition hover:border-amber-400 hover:text-amber-300"
            >
              Back to all products
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
