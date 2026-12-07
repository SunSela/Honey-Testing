import { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X, Send, MessageCircle } from "lucide-react";
import scwLogo from "../assets/Logo_scw.png";

// Declare array object store Navigation
const navLinks = [
  { name: "Home", to: "/" },
  { name: "Product", to: "/product" },
  { name: "Blog/Tip", to: "/blog" },
  { name: "Our Business", to: "/business" },
  { name: "Documentary and Interview", to: "/documentary" },
  { name: "About Us", to: "/about" },
  { name: "Our Partner/Client", to: "/partners" },
];

const telegramUrl = "https://t.me/+855313333031";
const whatsappUrl = "https://wa.me/85577393886";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="sticky inset-x-0 top-0 z-50 bg-[#d74d0d] border-white/10 font-['Roboto']  ">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-3 md:px-8">
        <Link to="/" className="shrink-0">
          <img
            src={scwLogo}
            alt="scw profile"
            className="h-16 w-28 object-cover md:h-16"
          />
        </Link>

        <div className="hidden items-center gap-5 lg:flex text-black">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.to}
              className="text-sm font-medium text-white/80 transition hover:text-amber-400"
            >
              {link.name}
            </Link>
          ))}
        </div>

        <div className="hidden shrink-0 items-center gap-2 md:flex">
          <a
            href={telegramUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#131316] px-4 py-3 text-sm font-semibold text-white transition hover:border-sky-400 hover:bg-[#202024]"
          >
            <Send size={18} className="text-sky-400" />
            Telegram
          </a>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#131316] px-4 py-3 text-sm font-semibold text-white transition hover:border-emerald-400 hover:bg-[#202024]"
          >
            <MessageCircle size={19} className="text-emerald-400" />
            WhatsApp
          </a>
        </div>

        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className="rounded-lg p-2 text-white hover:bg-white/10 md:hidden"
          aria-label={isOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={isOpen}
        >
          {isOpen ? <X size={27} /> : <Menu size={27} />}
        </button>
      </div>

      {isOpen && (
        <div className="max-h-[75vh] space-y-1 overflow-y-auto border-t border-white/10 px-5 py-4 md:hidden ">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.to}
              onClick={() => setIsOpen(false)}
              className="block rounded-lg px-3 py-3 text-sm font-medium text-white transition hover:bg-white/10 hover:text-amber-400"
            >
              {link.name}
            </Link>
          ))}

          <div className="grid grid-cols-1 gap-3 pt-4 sm:grid-cols-2">
            <a
              href={telegramUrl}
              target="_blank"
              rel="noreferrer"
              onClick={() => setIsOpen(false)}
              className="flex items-center justify-center gap-2 rounded-full bg-[#131316] px-4 py-3 font-semibold text-white ring-1 ring-white/15"
            >
              <Send size={18} className="text-sky-400" />
              Telegram
            </a>
            <a
              href={telegramUrl}
              target="_blank"
              rel="noreferrer"
              onClick={() => setIsOpen(false)}
              className="flex items-center justify-center gap-2 rounded-full bg-[#131316] px-4 py-3 font-semibold text-white ring-1 ring-white/15"
            >
              <MessageCircle size={19} className="text-emerald-400" />
              WhatsApp
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
