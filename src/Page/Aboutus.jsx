import { ArrowUpRight } from "lucide-react";
import directorPhoto from "../assets/Image/Profile/Profiles.jpg";

const images = {
  hero: "https://images.unsplash.com/photo-1471943311424-646960669fbc",
  bee1: "https://images.unsplash.com/photo-1587049352851-8d4e89133924",
  bee2: "https://images.unsplash.com/photo-1558642452-9d2a7deb7f62",
  bee3: "https://images.unsplash.com/photo-1471943311424-646960669fbc",
};

const cultivation = [
  { title: "Bee Keeping", image: images.bee1 },
  { title: "Honey Production", image: images.bee2 },
  { title: "Quality Control", image: images.bee3 },
];

const services = [
  {
    title: "Bee Keeping Consultancy",
    image: images.bee1,
    description: "Professional advice for bee keeping and honey production.",
  },
  {
    title: "Community Beekeeping",
    image: images.bee2,
    description: "Supporting local farmers and communities.",
  },
  {
    title: "Product Development",
    image: images.bee3,
    description: "Developing quality honey products for customers.",
  },
  {
    title: "Environmental Sustainability",
    image: images.bee1,
    description: "Protecting bees and supporting the environment.",
  },
];

function SectionTitle({ children, subtitle }) {
  return (
    <div className="mb-6 text-center sm:mb-8">
      <h2 className="text-xl font-extrabold sm:text-2xl md:text-3xl">
        {children}
      </h2>
      {subtitle && <p className="mt-2 text-sm leading-6">{subtitle}</p>}
    </div>
  );
}

function ImageCard({ image, title }) {
  return (
    <div className="overflow-hidden rounded-xl">
      <img
        src={image}
        alt={title}
        className="h-36 w-full object-cover transition duration-500 hover:scale-105 md:h-52"
      />
    </div>
  );
}

export default function About() {
  return (
    <main className="bg-[#e94b05] text-justify text-black">
      {/* HERO */}
      <section
        className="relative flex h-64 items-center justify-center bg-cover bg-center sm:h-80 md:h-[480px]"
        style={{
          backgroundImage: `url(${images.hero})`,
        }}
      >
        <div className="absolute inset-0 bg-black/40"></div>

        <h1 className="relative z-10 px-4 text-center text-3xl font-black text-white sm:text-4xl md:text-6xl">
          Business Profile
        </h1>
      </section>

      {/* PROFILE */}
      <section className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 sm:py-12 md:grid-cols-2 md:items-center lg:px-8">
        <div>
          <h2 className="text-2xl font-black sm:text-3xl">SON DYPONG</h2>

          <p className="mt-2 text-sm font-semibold leading-6">
            Managing Director, SCW3PS CO., LTD
          </p>

          <p className="mt-1 text-sm">SCW3PS CO., LTD</p>

          <div className="mt-6 space-y-2 font-bold text-yellow-300 sm:mt-8">
            <p>Marketing Director.</p>
            <p>National Sale Manager</p>
            <p>Business Development Experts</p>
          </div>
        </div>

        <div className="flex flex-col items-center">
          <img
            src={directorPhoto}
            alt="Son Dypong, Managing Director of SCW3PS CO., LTD"
            className="h-72 w-full max-w-sm rounded-2xl object-cover object-top shadow-xl sm:h-[360px] md:h-[420px]"
          />

          <p className="mt-3 font-bold">Previous Experienced</p>
        </div>
      </section>

      {/* HONEY CULTIVATION */}
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
        <p className="text-sm">UNDERSTAND</p>

        <h2 className="text-xl font-black sm:text-2xl">HONEY CULTIVATION</h2>

        <p className="mb-7 font-semibold">& PRODUCTION PROCESS</p>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {cultivation.map((item) => (
            <ImageCard key={item.title} image={item.image} title={item.title} />
          ))}
        </div>

        {/* Pollen vs Nectar */}
        <div className="mt-12 sm:mt-16">
          <SectionTitle>Pollen vs. Nectar</SectionTitle>

          <div className="grid items-center gap-6 md:grid-cols-2">
            <div className="space-y-5 text-sm leading-7">
              <p>
                Pollen is an important source of protein, vitamins and minerals
                for honey bees. Bees collect pollen from flowers to support the
                development and health of their colonies.
              </p>

              <p>
                Nectar is a sweet liquid produced by flowers. Honey bees collect
                nectar and transform it into honey through natural processes
                inside the hive.
              </p>
            </div>

            <img
              src={images.bee2}
              alt="Honey bee collecting nectar"
              className="h-64 w-full rounded-xl object-cover"
            />
          </div>
        </div>
      </section>

      {/* WHO WE ARE */}
      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
        <div className="grid items-center gap-8 md:grid-cols-2">
          <div>
            <h2 className="mb-4 text-2xl font-black">Who we are?</h2>

            <p className="text-sm leading-7">
              We are a professional team dedicated to honey cultivation,
              beekeeping and sustainable business development. Our mission is to
              connect local communities with quality honey production while
              protecting the natural environment.
            </p>
          </div>

          <img
            src={images.bee1}
            alt="Honey bees"
            className="h-52 w-full rounded-xl object-cover sm:h-64"
          />
        </div>
      </section>

      {/* WHAT WE DO */}
      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
        <div className="grid items-center gap-8 md:grid-cols-2">
          <img
            src={images.bee3}
            alt="Honey production"
            className="h-52 w-full rounded-xl object-cover sm:h-64"
          />

          <div>
            <h2 className="mb-4 text-2xl font-black">What we do?</h2>

            <p className="text-sm leading-7">
              SCW3PS CO., LTD focuses on honey cultivation, beekeeping
              consultancy and sustainable business development.
            </p>

            <ol className="mt-5 list-inside list-decimal space-y-2 text-sm">
              <li>Bee keeping consultancy.</li>
              <li>Community beekeeping development.</li>
              <li>Honey product development.</li>
              <li>Environmental protection.</li>
              <li>Quality control and sustainability.</li>
            </ol>
          </div>
        </div>
      </section>

      {/* CORPORATE STATEMENT */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <SectionTitle>Corporate Statement</SectionTitle>

        <div className="grid gap-4 md:grid-cols-2">
          <div className="grid gap-4">
            <div className="rounded-xl bg-white p-5 text-center sm:p-7">
              <h3 className="mb-4 text-xl font-bold">Our Vision</h3>
              <p className="text-justify text-sm leading-6">
                We strive to be one of the leading and trusted responsible
                suppliers of quality honey management and production in
                Cambodia.
              </p>
            </div>

            <div className="rounded-xl bg-white p-5 text-center sm:p-7">
              <h3 className="mb-4 text-xl font-bold">Our Mission</h3>
              <p className="text-justify text-sm leading-6">
                We strive to be one of the leading and sustainable suppliers and
                to promote honey management and production in Cambodia.
              </p>
            </div>
          </div>

          <div className="rounded-xl bg-white p-5 sm:p-7">
            <h3 className="mb-5 text-center text-xl font-bold">Our Values</h3>

            <ol className="list-inside list-decimal space-y-3 text-sm leading-6">
              <li>Enhance Corporate Social Responsibility.</li>
              <li>Embrace Environmental Sustainability.</li>
              <li>Create Social and Economic Impacts.</li>
              <li>Customer & Quality Centric.</li>
              <li>Continuous Business Improvement.</li>
            </ol>
          </div>
        </div>
      </section>

      {/* KEYS TO SUCCESS */}
      <section className="mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-12">
        <SectionTitle>Our Keys to Success</SectionTitle>

        <div className="mx-auto grid max-w-4xl gap-6 md:grid-cols-2">
          <ol className="list-inside list-decimal space-y-4 text-justify text-sm leading-6">
            <li>Creative Beekeeping Association.</li>
            <li>Embrace Environmental Sustainability.</li>
            <li>Create Social and Economic Impacts.</li>
            <li>Customer & Quality Centric.</li>
            <li>Continuous Business Improvement.</li>
          </ol>

          <ol className="list-inside list-decimal space-y-4 text-justify text-sm leading-6">
            <li>Creating Strategic Development.</li>
            <li>Trade & Environmental Sustainability.</li>
            <li>Creating Social and Economic Impacts.</li>
            <li>Customer & Quality Centric.</li>
            <li>Continuous Business Improvement.</li>
          </ol>
        </div>
      </section>

      {/* PRODUCT CHAIN */}
      <section
        id="product"
        className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8"
      >
        <SectionTitle subtitle="Honey Producing Planned 140,000 Liters">
          Product Chain
        </SectionTitle>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {[
            { title: "Type 1", percent: "20%", label: "Bee Bee Community" },
            {
              title: "Type 2",
              percent: "30%",
              label: "Commercial Beekeeping Farmers",
            },
            { title: "Type 3", percent: "50%", label: "Own Production" },
          ].map((item, index) => (
            <div
              key={item.title}
              className="overflow-hidden rounded-xl bg-white p-2"
            >
              <img
                src={[images.bee1, images.bee2, images.bee3][index]}
                alt={item.label}
                className="h-40 w-full rounded-lg object-cover sm:h-48"
              />

              <div className="flex justify-between px-2 pt-3">
                <h3 className="font-bold">{item.title}</h3>
                <span className="font-black">{item.percent}</span>
              </div>

              <p className="px-2 pb-3 pt-1 text-xs text-gray-700">
                {item.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* SERVICES */}
      <section
        id="services"
        className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8"
      >
        <SectionTitle subtitle="Beekeeping Business Consultancy">
          Services
        </SectionTitle>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service) => (
            <div
              key={service.title}
              className="overflow-hidden rounded-lg bg-white p-2"
            >
              <img
                src={service.image}
                alt={service.title}
                className="h-40 w-full rounded-md object-cover sm:h-36"
              />

              <div className="p-2">
                <h3 className="text-sm font-bold sm:min-h-10">
                  {service.title}
                </h3>

                <p className="mt-2 text-xs leading-5 text-gray-600 sm:min-h-16">
                  {service.description}
                </p>

                <a
                  href="#contact"
                  className="mt-3 flex items-center justify-center gap-1 rounded-full bg-orange-500 py-2 text-xs font-bold text-white hover:bg-black"
                >
                  Read More <ArrowUpRight size={13} />
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FOOTER */}
    </main>
  );
}
