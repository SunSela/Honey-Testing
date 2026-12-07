import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import products from "../Components/Groupproduct";

const categories = [
  "All",
  ...new Set(products.map((product) => product.category)),
];

function ProductCard({ product }) {
  return (
    <article className="overflow-hidden rounded-xl border-2 border-[#FFD54A] bg-[#FFF4C7] text-[#171717] transition duration-300 hover:-translate-y-1 hover:shadow-lg">
      <div className="relative aspect-4/3 w-full overflow-hidden bg-[#f5f1e9]">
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

export default function Allproductpage() {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesCategory =
        selectedCategory === "All" || product.category === selectedCategory;

      const keyword = search.trim().toLowerCase();

      const matchesSearch =
        keyword === "" ||
        product.name.toLowerCase().includes(keyword) ||
        product.description.toLowerCase().includes(keyword) ||
        product.category.toLowerCase().includes(keyword);

      return matchesCategory && matchesSearch;
    });
  }, [search, selectedCategory]);

  return (
    <section className="mx-auto max-w-7xl px-5 py-20 sm:px-6">
      {/* Page Header */}
      <div className="mb-10 text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-amber-400">
          Discover
        </p>

        <h1 className="mt-3 text-4xl font-bold text-white md:text-5xl">
          All Products
        </h1>

        <p className="mx-auto mt-4 max-w-2xl text-sm text-gray-300">
          Explore our best natural honey and wellness products from forest
          harvests.
        </p>
      </div>

      {/* Search and Category */}
      <div className="mb-8 rounded-2xl border border-white/10 bg-[#171719] p-4 shadow-lg">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex-1">
            <label
              htmlFor="product-search"
              className="mb-2 block text-sm font-medium text-white/80"
            >
              Search products
            </label>

            <input
              id="product-search"
              type="text"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search by name, category, or keyword..."
              className="w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm text-white outline-none placeholder:text-white/35 focus:border-amber-400"
            />
          </div>

          <div className="lg:w-65">
            <label
              htmlFor="product-category"
              className="mb-2 block text-sm font-medium text-white/80"
            >
              Category
            </label>

            <select
              id="product-category"
              value={selectedCategory}
              onChange={(event) => setSelectedCategory(event.target.value)}
              className="w-full rounded-xl border border-white/15 bg-[#171719] px-4 py-3 text-sm text-white outline-none focus:border-amber-400"
            >
              {categories.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Results */}
      <div className="mb-6 text-sm text-gray-300">
        Showing{" "}
        <span className="font-semibold text-amber-400">
          {filteredProducts.length}
        </span>{" "}
        result(s)
      </div>

      {/* Product Grid */}
      {filteredProducts.length > 0 ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="rounded-2xl border border-dashed border-white/15 bg-[#171719] p-10 text-center">
          <p className="text-xl font-semibold text-white">No products found</p>

          <p className="mt-2 text-sm text-gray-300">
            Try another search or reset the category filter.
          </p>

          <button
            type="button"
            onClick={() => {
              setSearch("");
              setSelectedCategory("All");
            }}
            className="mt-5 rounded-full bg-amber-400 px-5 py-2 font-semibold text-black"
          >
            Reset filters
          </button>
        </div>
      )}
    </section>
  );
}
