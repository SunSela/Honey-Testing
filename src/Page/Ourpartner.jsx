import partnerHeroImage from "../assets/Background.jpg";
import khmerEnterpriseLogo from "../assets/Image/Image_Our_Partner/image1.png";
import cwsLogo from "../assets/Image/Image_Our_Partner/image2.jpg";
import capredLogo from "../assets/Image/Image_Our_Partner/image4.jpg";
import saveCambodiaWildlifeLogo from "../assets/Image/Image_Our_Partner/image_03.png";

const partners = [
  { name: "Khmer Enterprise", logo: khmerEnterpriseLogo },
  { name: "CWS", logo: cwsLogo },
  { name: "CAPRED", logo: capredLogo },
  { name: "Save Cambodia's Wildlife", logo: saveCambodiaWildlifeLogo },
];

export default function Ourpartner() {
  return (
    <>
      <section
        className="relative flex min-h-75 items-center justify-center bg-cover bg-center px-5 py-16 sm:min-h-95 md:min-h-115"
        style={{ backgroundImage: `url(${partnerHeroImage})` }}
      >
        <div className="absolute inset-0 bg-black/55" aria-hidden="true" />
        <div className="relative z-10 mx-auto max-w-3xl text-center text-white">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-amber-300 sm:text-sm">
            Growing together
          </p>
          <h1 className="mt-4 text-4xl font-extrabold sm:text-5xl md:text-6xl">
            Our Partners &amp; Clients
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-white/85 sm:text-base">
            We are proud to work with trusted retailers and community partners
            who share our commitment to quality and responsible sourcing.
          </p>
        </div>
      </section>

      <section className="bg-[#d74d0d] px-5 py-14 sm:px-6 sm:py-20">
        <div className="mx-auto max-w-7xl">
          <header className="mb-10 text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-amber-50">
              Working together
            </p>
            <h2 className="mt-3 text-3xl font-bold text-white sm:text-4xl">
              Our Partners
            </h2>
          </header>

          <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 sm:gap-8">
            {partners.map((partner) => (
              <article
                key={partner.name}
                className="flex min-h-48 items-center justify-center rounded-2xl border border-white/60 bg-white p-8 shadow-lg sm:min-h-60 sm:p-10"
              >
                <img
                  src={partner.logo}
                  alt={`${partner.name} logo`}
                  className="max-h-36 w-full object-contain sm:max-h-44"
                  loading="lazy"
                />
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
