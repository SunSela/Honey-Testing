import BlogSection from "../Components/BlogsSection";
// import HoneySaveWildlifeArticles from "../Components/HoneySaveWildlifeArticles";
import blogHeroImage from "../assets/Image/ImageBlog/Blog3.jpeg";

export default function Ourblog() {
  return (
    <>
      <section
        className="relative flex min-h-125 items-center justify-center bg-cover bg-center px-5 py-16 sm:min-h-95 md:min-h-115"
        style={{ backgroundImage: `url(${blogHeroImage})` }}
      >
        <div className="absolute inset-0 bg-black/60" aria-hidden="true" />
        <div className="relative z-10 mx-auto max-w-3xl text-center text-white">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-amber-300 sm:text-sm">
            Stories, recipes &amp; tips
          </p>
          <h1 className="mt-4 text-4xl font-extrabold sm:text-5xl md:text-6xl">
            Our Blog
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-white/85 sm:text-base">
            Discover honey recipes, wellness ideas, and stories about the
            communities and forests behind every harvest.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-5 py-10 sm:px-6 sm:py-14">
        <BlogSection showAll showHeader={false} />
      </div>

      {/* <HoneySaveWildlifeArticles /> */}
    </>
  );
}
