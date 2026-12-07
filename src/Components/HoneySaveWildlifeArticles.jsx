import { ArrowUpRight } from "lucide-react";
import communityImage from "../assets/Image/Image_Our_Business/Traning/DSCF6777.jpg";
import productionImage from "../assets/Image/Image_Our_Business/Hravesting/DSCF6936 (1).jpg";
import beekeeperImage from "../assets/Image/Image_Our_Business/Beekeeping/DSCF7053.jpg";
import honeycombImage from "../assets/Image/Image_Our_Business/Traning/DSCF6794.jpg";

// Each article provides its title, cover, source, and external destination.
const articles = [
  {
    title: "The Story Behind Honey Save Wildlife",
    source: "Business Cambodia",
    image:
      "https://business-cambodia.com/cms/assets/8c2d87ee-ae66-4c30-aad2-8b825ca189a2?width=1200&height=630",
    fallbackImage: communityImage,
    description:
      "Learn how Honey Save Wildlife grew through community partnerships, local honey production, and support for wildlife conservation.",
    url: "https://business-cambodia.com/articles/save-wildlife",
  },
  {
    title: "6 Reasons to Choose Honey Save Wildlife",
    source: "Khmerload",
    image:
      "https://s5.kh1.co/__image/w=650,h=381,q=100/6f/6f0cc2ac9179bbf978ef26d5aefcfb2101a862c1.jpg",
    fallbackImage: honeycombImage,
    description:
      "Explore the benefits of locally produced natural honey and how community beekeeping supports Cambodian families.",
    url: "https://www.khmerload.com/article/114689",
  },
  {
    title: "Three Principles Behind Customer Trust",
    source: "Sabay News",
    image:
      "https://cdn.sabay.com/cdn/media.sabay.com/media/sabay-news/Social-/CJ/Sokha/Sokha-26/5dc24797b34f6_1573013340_medium.jpg",
    fallbackImage: productionImage,
    description:
      "Read about the principles of product authenticity, quality, and fair pricing behind the Honey Save Wildlife brand.",
    url: "https://news.sabay.com.kh/article/1173369",
  },
  {
    title: "6 Reasons to Choose Honey Save Wildlife",
    source: "Koh Santepheap Daily",
    image:
      "https://kohsantepheapdaily.com.kh/wp-content/uploads/2020/01/c81e728d9d4c2f636f067f89cc14862c-4-768x449.jpg",
    fallbackImage: beekeeperImage,
    description:
      "Discover how natural honey production can benefit consumers while creating additional income for local communities.",
    url: "https://kohsantepheapdaily.com.kh/article/983984.html",
  },
];

function ArticleCard({ article }) {
  return (
    <article className="group overflow-hidden rounded-xl border-2 border-[#FFD54A] bg-[#FFF4C7] transition duration-300 hover:-translate-y-1 hover:shadow-lg">
      <div className="relative h-37.5 overflow-hidden">
        <a
          href={article.url}
          target="_blank"
          rel="noreferrer"
          aria-label={`Read ${article.title} on ${article.source}`}
        >
          {/* Fall back to a local beekeeping photo if the publisher blocks its cover image. */}
          <img
            src={article.image}
            alt={`${article.source} article cover`}
            loading="lazy"
            onError={(event) => {
              event.currentTarget.onerror = null;
              event.currentTarget.src = article.fallbackImage;
            }}
            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          />
        </a>
        <span className="absolute left-3 top-3 rounded-sm bg-black px-3 py-1 text-[9px] font-bold text-[#FFD52D]">
          {article.source}
        </span>
      </div>

      <div className="flex min-h-43.75 flex-col p-4 text-[#171717]">
        <h3 className="text-[16px] font-extrabold leading-tight">
          {article.title}
        </h3>
        <p className="mt-2 text-[10px] leading-[1.55] text-[#45413A]">
          {article.description}
        </p>

        <div className="mt-auto flex items-center justify-between border-t border-[#F5D66A] pt-3">
          <span className="text-[10px] font-bold text-black">
            Honey Save Wildlife
          </span>
          <a
            href={article.url}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-1 rounded-full bg-black px-3 py-1.5 text-[10px] font-bold text-[#FFD52D] transition hover:bg-[#D69E00] hover:text-black"
          >
            Read Article <ArrowUpRight size={12} />
          </a>
        </div>
      </div>
    </article>
  );
}

export default function HoneySaveWildlifeArticles({
  title = "Honey Save Wildlife",
  eyebrow = "Featured articles",
}) {
  return (
    <section className="mx-auto max-w-7xl px-5 py-10 sm:px-6 sm:py-14">
      <div className="mb-7">
        <p className="text-xs font-bold uppercase tracking-[0.25em] text-amber-300">
          {eyebrow}
        </p>
        <h2 className="mt-2 text-2xl font-extrabold text-white sm:text-3xl">
          {title}
        </h2>
      </div>

      {/* Render one card for every article listed above. */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {articles.map((article) => (
          <ArticleCard key={article.source} article={article} />
        ))}
      </div>
    </section>
  );
}
