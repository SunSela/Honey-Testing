import { useEffect, useState } from "react";
import { ArrowRight, Play, X } from "lucide-react";
import myBackground from "../assets/Image/Image_Our_Business/Background_OurBusiness.jpg";

const storyVideoUrl = "https://www.facebook.com/reel/2739819649707322";
const storyEmbedUrl = `https://www.facebook.com/plugins/video.php?href=${encodeURIComponent(storyVideoUrl)}&show_text=false&autoplay=true`;

export default function Hero() {
  const [isVideoOpen, setIsVideoOpen] = useState(false);

  useEffect(() => {
    if (!isVideoOpen) return undefined;

    function handleKeyDown(event) {
      if (event.key === "Escape") setIsVideoOpen(false);
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isVideoOpen]);

  return (
    <section
      id="home"
      className="relative flex min-h-180 items-center justify-center overflow-hidden bg-cover bg-center px-5 pb-16 pt-32 sm:pt-36"
    >
      <img
        src={myBackground}
        alt=""
        aria-hidden="true"
        className="absolute inset-0 h-full w-full object-cover object-center"
      />

      {/* Dark overlay for text readability */}
      <div className="absolute inset-0 bg-black/60" />

      {/* Golden glow */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(180,100,0,0.25),transparent_65%)]" />

      {/* Bottom fade */}
      <div className="absolute inset-x-0 bottom-0 h-40  from-[#0b0a08] to-transparent" />

      {/* Hero content */}
      <div className="relative z-10 mx-auto w-full max-w-4xl text-center">
        <div className="mb-7 inline-flex max-w-full items-center gap-2 rounded-full border border-amber-400/25 bg-black/40 px-4 py-2 text-xs text-amber-300 backdrop-blur-md">
          <span className="h-2 w-2 shrink-0 rounded-full bg-amber-400" />
          Wild Rainforest Harvest • 100% Raw &amp; Unfiltered
        </div>

        <h1 className="font-sans text-5xl font-bold leading-tight tracking-tight text-white sm:text-7xl md:text-8xl">
          Our Bee
        </h1>

        <h2 className="mt-1 bg-linear-to-r from-amber-500 via-amber-100 to-amber-500 bg-clip-text font-serif text-5xl italic leading-tight text-transparent sm:text-6xl md:text-8xl">
          Our Community
        </h2>

        <p className="mx-auto mt-6 max-w-2xl text-sm leading-7 text-gray-200 sm:text-base">
          Small-batch, single-origin honey harvested sustainably from deep
          virgin forest apiaries. Every purchase helps protect wild bee
          sanctuaries, restore native flora, and support generations of forest
          beekeepers.
        </p>

        <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <a
            href="#products"
            className="group inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-amber-500 px-7 py-4 font-semibold text-black shadow-lg shadow-amber-500/20 transition hover:-translate-y-1 hover:bg-amber-400 sm:w-auto"
          >
            Explore Our Honey Jars
            <ArrowRight
              size={18}
              className="transition-transform group-hover:translate-x-1"
            />
          </a>

          <button
            type="button"
            onClick={() => setIsVideoOpen(true)}
            className="inline-flex min-h-12 w-full items-center justify-center gap-3 rounded-xl border border-white/20 bg-white/10 px-7 py-4 font-medium text-white backdrop-blur-md transition hover:bg-white/20 sm:w-auto"
          >
            <Play size={15} fill="currentColor" className="text-amber-400" />
            Watch Video Story
          </button>
        </div>
      </div>

      {isVideoOpen && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          onClick={() => setIsVideoOpen(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Our Bee, Our Community video story"
            className="relative w-full max-w-4xl overflow-hidden rounded-xl border border-white/15 bg-black shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setIsVideoOpen(false)}
              aria-label="Close video"
              className="absolute right-3 top-3 z-10 rounded-full bg-black/70 p-2 text-white transition hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-amber-400"
            >
              <X size={22} />
            </button>
            <div className="aspect-video w-full">
              <iframe
                src={storyEmbedUrl}
                title="Our Bee, Our Community video story on Facebook"
                className="h-full w-full"
                allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              />
            </div>
            <a
              href={storyVideoUrl}
              target="_blank"
              rel="noreferrer"
              className="block px-4 py-3 text-center text-sm text-white/75 underline underline-offset-4 hover:text-white"
            >
              If the video doesn't load, watch it on Facebook
            </a>
          </div>
        </div>
      )}
    </section>
  );
}
