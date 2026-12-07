import { Play } from "lucide-react";
import HoneySaveWildlifeArticles from "../Components/HoneySaveWildlifeArticles";
import documentaryHero from "../assets/Image/Image_Our_Business/Background_OurBusiness.jpg";
import beeFarmVideo from "../assets/Video/BEE FARM sub title Final.mov";
import communityImage from "../assets/Image/Image_Our_Business/Traning/DSCF6777.jpg";
import productionImage from "../assets/Image/Image_Our_Business/Hravesting/DSCF6936 (1).jpg";
import beekeeperImage from "../assets/Image/Image_Our_Business/Beekeeping/DSCF7053.jpg";

const stories = [
  {
    title: "The People Behind Our Honey",
    category: "DOCUMENTARY",
    duration: "12:30",
    image: communityImage,
    description:
      "Meet the beekeepers and community members who protect Cambodia's forests and produce natural honey with care.",
  },
  {
    title: "A Day in the Apiary",
    category: "INTERVIEW",
    duration: "08:45",
    image: beekeeperImage,
    youtubeVideoId: "Ep1SCR3E1fQ",
    description:
      "An inside look at daily beekeeping activities, from checking hives to preparing a sustainable harvest.",
  },
  {
    title: "From Hive to Harvest",
    category: "DOCUMENTARY",
    duration: "10:15",
    image: productionImage,
    youtubeVideoId: "hI5wPW_COA8",
    youtubeStartTime: 38,
    description:
      "Follow the complete journey of honey as it moves from the forest hive to quality production and packaging.",
  },
];

const youtubeVideoId = "xIQ46kMghbA";

function StoryCard({ story }) {
  const videoId = story.youtubeVideoId || youtubeVideoId;
  const storyYoutubeUrl = `https://www.youtube.com/watch?v=${videoId}${story.youtubeStartTime ? `&t=${story.youtubeStartTime}s` : ""}`;
  const storyThumbnail = `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`;

  return (
    <article className="group overflow-hidden rounded-xl border-2 border-[#FFD54A] bg-[#FFF4C7] text-black transition duration-300 hover:-translate-y-1 hover:shadow-xl">
      <a
        href={storyYoutubeUrl}
        target="_blank"
        rel="noreferrer"
        className="relative block h-52 overflow-hidden sm:h-56"
        aria-label={`Watch ${story.title} on YouTube`}
      >
        <img
          src={storyThumbnail}
          alt={`${story.title} YouTube thumbnail`}
          loading="lazy"
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-linear-to-t from-black/50 via-transparent to-transparent" />

        <span className="absolute left-3 top-3 rounded-sm bg-black px-3 py-1 text-[9px] font-bold text-[#FFD52D]">
          {story.category}
        </span>

        <span className="absolute bottom-3 right-3 rounded-full bg-[#FFE36B] px-3 py-1 text-[9px] font-bold text-black">
          {story.duration}
        </span>

        <span className="absolute left-1/2 top-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white bg-black/70 text-[#FFD52D] shadow-lg transition duration-300 group-hover:scale-110 group-hover:bg-[#d74d0d]">
          <Play size={24} fill="currentColor" />
        </span>
      </a>

      <div className="flex min-h-48 flex-col p-5">
        <h2 className="text-lg font-extrabold leading-tight">{story.title}</h2>
        <p className="mt-3 text-sm leading-6 text-[#45413A]">
          {story.description}
        </p>

        <a
          href={storyYoutubeUrl}
          target="_blank"
          rel="noreferrer"
          className="mt-auto flex w-fit items-center gap-2 rounded-full bg-black px-4 py-2 text-xs font-bold text-[#FFD52D] transition hover:bg-[#D69E00] hover:text-black"
        >
          <Play size={13} fill="currentColor" />
          Watch on YouTube
        </a>
      </div>
    </article>
  );
}

export default function DocumentaryInterview() {
  return (
    <main>
      <section
        className="relative flex min-h-screen items-center justify-center overflow-hidden px-5 py-16"
      >
        <video
          src={beeFarmVideo}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster={documentaryHero}
          aria-hidden="true"
          tabIndex={-1}
          className="pointer-events-none absolute inset-0 z-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 z-10 bg-black/60" aria-hidden="true" />
        <div className="relative z-20 mx-auto max-w-3xl text-center text-white">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-amber-300 sm:text-sm">
            Stories from our community
          </p>
          <h1 className="mt-4 text-4xl font-extrabold sm:text-5xl md:text-6xl">
            Documentary &amp; Interview
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-white/85 sm:text-base">
            Explore the people, forests and beekeeping traditions behind every
            harvest through our documentaries and interviews.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-10 sm:px-6 sm:py-14">
        <div className="mb-7 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-amber-300">
              Our videos
            </p>
            <h2 className="mt-2 text-2xl font-extrabold text-white sm:text-3xl">
              Stories &amp; Interviews
            </h2>
          </div>
          <p className="text-sm text-white/75">
            {stories.length} video stories
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {stories.map((story) => (
            <StoryCard key={story.title} story={story} />
          ))}
        </div>
      </section>

      <HoneySaveWildlifeArticles
        title="Documentary Article"
        eyebrow="In the news"
      />
    </main>
  );
}
