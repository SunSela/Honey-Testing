import heroImage from "../assets/Image/Image_Our_Business/Background_OurBusiness.jpg";
import communityImage from "../assets/Image/Image_Our_Business/Traning/DSCF6777.jpg";
import productionImage from "../assets/Image/Image_Our_Business/Hravesting/DSCF6936 (1).jpg";
import honeycombImage from "../assets/Image/Image_Our_Business/Traning/DSCF6794.jpg";
import beekeeperImage from "../assets/Image/Image_Our_Business/Beekeeping/DSCF7053.jpg";
import trainingImage from "../assets/Image/Image_Our_Business/Traning/DSCF6907.jpg";
import teamworkImage from "../assets/Image/Image_Our_Business/Traning/bg1.jpg";
import apiaryImage from "../assets/Image/Image_Our_Business/Beekeeping/DSCF7182.jpg";

const businessImages = {
  hero: heroImage,
  group: communityImage,
  fire: productionImage,
  honeycomb: honeycombImage,
  beekeeper: beekeeperImage,
  training: trainingImage,
  teamwork: teamworkImage,
  apiary: apiaryImage,
};

const gallerySections = [
  {
    title: "ការចិញ្ចឹមឃ្មុំ (Apiculture/Beekeeping)",
    description:
      "សកម្មភាពចិញ្ចឹមឃ្មុំ និងការផលិតទឹកឃ្មុំប្រកបដោយគុណភាព។ យើងផ្តោតលើការបណ្តុះបណ្តាល ការចែករំលែកចំណេះដឹង និងការអភិវឌ្ឍសហគមន៍អ្នកចិញ្ចឹមឃ្មុំ។",
    images: [
      businessImages.honeycomb,
      businessImages.beekeeper,
      businessImages.training,
      businessImages.apiary,
    ],
  },
  {
    title: "ការបណ្តុះបណ្តាលសហគមន៍ (Community Training)",
    description:
      "យើងគាំទ្រសហគមន៍តាមរយៈការបណ្តុះបណ្តាលបច្ចេកទេសថ្មីៗ ដើម្បីបង្កើនជំនាញ និងលើកកម្ពស់ការចិញ្ចឹមឃ្មុំប្រកបដោយនិរន្តរភាព។",
    images: [
      businessImages.teamwork,
      businessImages.apiary,
      businessImages.training,
      businessImages.beekeeper,
    ],
  },
  {
    title: "ការអភិវឌ្ឍផលិតកម្ម (Production Development)",
    description:
      "ការអភិវឌ្ឍផលិតកម្ម និងការគ្រប់គ្រងដំណើរការប្រមូលផល ដើម្បីធានាបាននូវគុណភាព និងសុវត្ថិភាពនៃផលិតផលទឹកឃ្មុំ។",
    images: [
      businessImages.fire,
      businessImages.group,
      businessImages.honeycomb,
      businessImages.training,
    ],
  },
  {
    title: "ការអភិរក្សបរិស្ថាន (Environmental Protection)",
    description:
      "យើងចូលរួមថែរក្សាបរិស្ថាន ការពារសត្វឃ្មុំ និងលើកកម្ពស់ការប្រើប្រាស់ធនធានធម្មជាតិប្រកបដោយការទទួលខុសត្រូវ។",
    images: [
      businessImages.apiary,
      businessImages.group,
      businessImages.training,
      businessImages.teamwork,
    ],
  },
];

function GallerySection({ section }) {
  return (
    <section className="mb-8">
      <h2 className="mb-2 text-base font-bold text-white md:text-xl">
        {section.title}
      </h2>

      <div className="grid grid-cols-2 gap-2">
        {section.images.map((image, index) => (
          <div key={index} className="overflow-hidden rounded-lg">
            <img
              src={image}
              alt={`${section.title} ${index + 1}`}
              className="h-28 w-full object-cover transition duration-500 hover:scale-105 sm:h-40 md:h-56"
              loading="lazy"
            />
          </div>
        ))}
      </div>

      <p className="mt-2 text-xs leading-6 text-white md:text-sm">
        {section.description}
      </p>
    </section>
  );
}

export default function OurBusiness() {
  return (
    <main className="bg-[#e84905]">
      {/* Hero banner */}
      <section className="relative h-57.5 overflow-hidden sm:h-87.5 md:h-120">
        <img
          src={businessImages.hero}
          alt="Our Business Activities"
          className="h-full w-full object-cover object-center"
        />

        <div className="absolute inset-0 bg-black/10" />
      </section>

      {/* Our Business */}
      <section className="mx-auto max-w-7xl px-4 py-8 md:px-8 md:py-12">
        <h1 className="mb-7 text-center text-2xl font-extrabold text-white md:text-4xl">
          Our Business
        </h1>

        {/* Main business gallery */}
        <div className="grid grid-cols-2 gap-3 md:gap-5">
          <div className="grid gap-3">
            <img
              src={businessImages.group}
              alt="Community activities"
              className="h-28 w-full rounded-lg object-cover sm:h-48 md:h-60"
            />

            <img
              src={businessImages.training}
              alt="Beekeeping training"
              className="h-28 w-full rounded-lg object-cover sm:h-48 md:h-60"
            />
          </div>

          <img
            src={businessImages.fire}
            alt="Traditional honey production"
            className="h-full min-h-59 w-full rounded-lg object-cover sm:min-h-99 md:min-h-123"
          />
        </div>

        {/* Business activities */}
        <div className="mt-10 md:mt-16">
          {gallerySections.map((section, index) => (
            <GallerySection key={index} section={section} />
          ))}
        </div>
      </section>
    </main>
  );
}
