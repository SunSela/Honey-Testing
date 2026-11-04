import luckyLogo from "../assets/Image/LogoOurClient/Lucky.png";
import ChimmongLogo from "../assets/Image/LogoOurClient/Chipmong.jpg";
import MakroLogo from "../assets/Image/LogoOurClient/makro.png";
import BayonLogo from "../assets/Image/LogoOurClient/bayon.jpg";
import Safefylogo from "../assets/Image/LogoOurClient/safety.jpg";
import Greenat from "../assets/Image/LogoOurClient/Greenat.jpg";
import FreshshopLogo from "../assets/Image/LogoOurClient/Freshshop.jpg";
import AngkorLogo from "../assets/Image/LogoOurClient/Angkor.jpg";
import clogo from "../assets/Image/LogoOurClient/Clogo.jpg";
import esupermartLogo from "../assets/Image/LogoOurClient/ESupermart.jpg";
import hclLogo from "../assets/Image/LogoOurClient/HCL.png";
import foodyLogo from "../assets/Image/LogoOurClient/Foody.png";
import jomkaLogo from "../assets/Image/LogoOurClient/jomka.jpg";
import olympicLogo from "../assets/Image/LogoOurClient/Olympic.png";
import thaihoutLogo from "../assets/Image/LogoOurClient/thaihout.png";
import SamboLogo from "../assets/Image/LogoOurClient/Sambo.png";
import NaturalMarket from "../assets/Image/LogoOurClient/NaturalMarket.jpg";
import Sevenmart from "../assets/Image/LogoOurClient/sevenmart.jpg";

const clients = [
  {
    name: "Lucky",
    logo: luckyLogo,
  },
  {
    name: "Makro",
    logo: MakroLogo,
  },
  {
    name: "Chipmong",
    logo: ChimmongLogo,
  },
  {
    name: "Bayon",
    logo: BayonLogo,
  },
  {
    name: "Safety",
    logo: Safefylogo,
  },
  {
    name: "Greenat",
    logo: Greenat,
  },
  {
    name: "Freshshop",
    logo: FreshshopLogo,
  },
  {
    name: "Angkor",
    logo: AngkorLogo,
  },
  {
    name: "Clogo",
    logo: clogo,
  },
  {
    name: "Esupermart",
    logo: esupermartLogo,
  },
  {
    name: "HCL",
    logo: hclLogo,
  },
  {
    name: "Foody",
    logo: foodyLogo,
  },
  {
    name: "Jomka",
    logo: jomkaLogo,
  },
  {
    name: "Olympic",
    logo: olympicLogo,
  },
  {
    name: "Thaihout",
    logo: thaihoutLogo,
  },
  {
    name: "Sambo",
    logo: SamboLogo,
  },
  {
    name: "NaturalMarket",
    logo: NaturalMarket,
  },
  {
    name: "sevenmart",
    logo: Sevenmart,
  },
];

export default function ClientSection() {
  return (
    <section id="partners" className="bg-[#d74d0d] py-20 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <div className="text-center mb-12">
          <p className="text-sm font-semibold tracking-[0.3em] text-amber-50 uppercase">
            Trusted By
          </p>

          <h2 className="text-3xl md:text-4xl font-bold text-blue-50 mt-3">
            Our Clients
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-amber-50">
            Building lasting partnerships with retailers and communities to
            bring quality honey and natural products to more people.
          </p>
        </div>

        {/* Client Logos */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6 items-center">
          {clients.map((client) => (
            <div
              key={client.name}
              className="group flex h-28 items-center justify-center rounded-xl border border-gray-100 bg-gray-50 p-5 transition hover:-translate-y-1 hover:shadow-lg sm:p-6"
            >
              <img
                src={client.logo}
                alt={`${client.name} logo`}
                loading="lazy"
                className="max-h-16 max-w-full object-contain transition duration-300 group-hover:scale-105"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
