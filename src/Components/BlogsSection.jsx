import blogRecipeImage from "../assets/Image/ImageBlog/Blog1.jpeg";
import blogHoneyImage from "../assets/Image/ImageBlog/Blog2.jpeg";
import blogForestImage from "../assets/Image/ImageBlog/Blog3.jpeg";
import blogWellnessImage from "../assets/Image/ImageBlog/Blog4.jpeg";
import blogCommunityImage from "../assets/Image/ImageBlog/Blog5.jpeg";
import blogCoffeeImage from "../assets/Image/ImageBlog/Blog6.jpg";

const blogs = [
  {
    id: 1,
    category: "RECIPE GUIDE",
    time: "4 min read",
    image: blogRecipeImage,
    title: "Honey Peanut Butter Latte",
    khmer: "ស្វែងយល់ពីរសជាតិ Angel Honey ជាមួយគ្រឿងផ្សំធម្មជាតិ",
    description:
      "Stir a spoonful of raw honey into freshly brewed coffee for a smooth, naturally sweet drink. Let the coffee cool slightly first to preserve the honey's delicate flavor.",
    brand: "Angel Honey",
  },
  {
    id: 2,
    category: "WELLNESS",
    time: "5 min read",
    image: blogWellnessImage,
    title: "Honey Matcha Green Tea",
    khmer: "អត្ថប្រយោជន៍ទឹកឃ្មុំ Angel Honey សម្រាប់សុខភាព",
    description:
      "Cold brew extraction pairing: how stingless bee nectar unlocks notes of wild blackberry and dark caramel in light roasts.",
    brand: "Angel Honey",
  },
  {
    id: 3,
    category: "BARISTA MASTERCLASS",
    time: "6 min read",
    image: blogCoffeeImage,
    title: "Honey  Latte",
    khmer: "បច្ចេកទេសក្នុងការប្រើប្រាស់ទឹកឃ្មុំ",
    description:
      "Temperature rule: why you should never mix unheated raw honey into boiling water above 40°C to preserve prebiotic enzymes.",
    brand: "Angel Honey",
  },
  {
    id: 4,
    category: "HONEY KNOWLEDGE",
    time: "4 min read",
    image: blogHoneyImage,
    title: "Apple Honey Ginger Soda Juice",
    khmer: "ដំណើរការប្រមូលផលទឹកឃ្មុំពីព្រៃធម្មជាតិ",
    description:
      "Learn how careful harvesting helps preserve the character of wild forest honey while respecting local bee colonies.",
    brand: "Angel Honey",
  },
  {
    id: 5,
    category: "FOREST CONSERVATION",
    time: "5 min read",
    image: blogForestImage,
    title: "Honey Mustard Dressing",
    khmer: "ការការពារជម្រកឃ្មុំព្រៃ និងព្រៃឈើ",
    description:
      "Healthy forests give bees the flowers and safe habitats they need. Discover why protecting biodiversity matters.",
    brand: "Angel Honey",
  },
  {
    id: 6,
    category: "OUR COMMUNITY",
    time: "3 min read",
    image: blogCommunityImage,
    title: "Honey lemon Tea",
    khmer: "ការរីកចម្រើនជាមួយសហគមន៍អ្នកចិញ្ចឹមឃ្មុំ",
    description:
      "Local knowledge and sustainable beekeeping help strengthen communities and support responsible honey production.",
    brand: "Angel Honey",
  },
];

function BlogCard({ blog }) {
  return (
    <article className="group overflow-hidden rounded-xl border-2 border-[#FFD54A] bg-[#FFF4C7] transition duration-300 hover:-translate-y-1 hover:shadow-lg">
      {/* Image */}
      <div className="relative h-37.5 overflow-hidden">
        <img
          src={blog.image}
          alt={blog.title}
          loading="lazy"
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />

        {/* Category */}
        <span className="absolute left-3 top-3 rounded-sm bg-black px-3 py-1 text-[9px] font-bold text-[#FFD52D]">
          {blog.category}
        </span>

        {/* Read Time */}
        <span className="absolute bottom-3 right-3 rounded-full bg-[#FFE36B] px-3 py-1 text-[9px] font-bold text-black">
          {blog.time}
        </span>
      </div>

      {/* Content */}
      <div className="flex min-h-43.75 flex-col p-4">
        <h3 className="text-[16px] font-extrabold leading-tight text-[#171717]">
          {blog.title}
        </h3>

        <p className="mt-1 text-[11px] font-bold leading-relaxed text-[#92552A]">
          {blog.khmer}
        </p>

        <p className="mt-2 text-[10px] leading-[1.55] text-[#45413A]">
          {blog.description}
        </p>

        {/* Footer */}
        <div className="mt-auto flex items-center justify-between border-t border-[#F5D66A] pt-3">
          <span className="text-[10px] font-bold text-black">{blog.brand}</span>

          <button
            onClick={() => alert(`Watch video: ${blog.title}`)}
            className="flex items-center gap-2 rounded-full bg-black px-3 py-1.5 text-[10px] font-bold text-[#FFD52D] transition hover:bg-[#D69E00] hover:text-black"
          >
            <span>▶</span>
            <a href="https://www.facebook.com/share/v/19sELAhaRT/">
              {" "}
              Watch Video
            </a>
          </button>
        </div>
      </div>
    </article>
  );
}

export default function BlogSection({ showAll = false, showHeader = true }) {
  const visibleBlogs = showAll ? blogs : blogs.slice(0, 3);

  return (
    <section
      id="blog"
      className="mx-auto w-full max-w-360 px-5 py-8 sm:px-8 lg:px-6"
    >
      {showHeader && (
        <div className="mb-8 flex items-center justify-between gap-4">
          <div>
            <h2 className="text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
              Blog/Tip
            </h2>

            <p className="mt-1 text-[11px] text-[#020202] sm:text-xs">
              Artisan culinary recipes, barista rituals & forest conservation
              tips
            </p>
          </div>

          {!showAll && (
            <button
              onClick={() => alert("See all blogs")}
              className="flex shrink-0 items-center gap-2 rounded-full bg-black px-5 py-2 text-[10px] font-bold text-[#FFD52D] transition hover:bg-[#D69E00] hover:text-black"
            >
              See all
              <span className="text-sm">›</span>
            </button>
          )}
        </div>
      )}

      {/* Blog Grid */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {visibleBlogs.map((blog) => (
          <BlogCard key={blog.id} blog={blog} />
        ))}
      </div>
    </section>
  );
}
