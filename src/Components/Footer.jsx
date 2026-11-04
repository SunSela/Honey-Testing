import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { FaTelegramPlane, FaWhatsapp } from "react-icons/fa";

const exploreLinks = [
  { label: "Home", href: "#home" },
  { label: "Products", href: "#products" },
  { label: "Our business", href: "#business" },
  { label: "Stories & tips", href: "#blog" },
];

// Declare variable menu footer
const companyLinks = [
  { label: "Our clients", href: "#partners" },
  { label: "Contact us", href: "#contact" },
  { label: "Cambodia", href: "#contact" },
];

export default function Footer() {
  const [subscribed, setSubscribed] = useState(false);

  function handleSubscribe(event) {
    event.preventDefault();
    setSubscribed(true);
    event.currentTarget.reset();
  }

  return (
    <footer className="bg-[#0d100c] px-5 pb-6 pt-14 text-white sm:px-6">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-10 border-b border-white/10 pb-12 sm:grid-cols-2 lg:grid-cols-[1.6fr_0.8fr_0.8fr] lg:gap-16">
          <div className="max-w-md">
            <a href="#home" className="text-xl font-bold tracking-wide">
              SCW3PS <span className="text-amber-400">CO., LTD</span>
            </a>
            <p className="mt-4 text-sm leading-6 text-white/60">
              Forest-sourced honey and natural products, made with care for
              people and the wild places we share.
            </p>

            <form className="mt-6" onSubmit={handleSubscribe}>
              <label
                htmlFor="footer-email"
                className="mb-2 block text-sm font-medium text-white/85"
              >
                Get occasional updates
              </label>
              <div className="flex max-w-md gap-2">
                <input
                  id="footer-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  placeholder="Email address"
                  className="min-h-11 min-w-0 flex-1 rounded-md border border-white/15 bg-white/5 px-3 text-sm text-white outline-none placeholder:text-white/35 focus:border-amber-400"
                />
                <button
                  type="submit"
                  aria-label="Subscribe to email updates"
                  title="Subscribe"
                  className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-amber-500 text-black transition hover:bg-amber-400"
                >
                  <ArrowRight size={18} aria-hidden="true" />
                </button>
              </div>
              {subscribed && (
                <p role="status" className="mt-2 text-xs text-amber-200">
                  Thanks. Email signup is not connected yet.
                </p>
              )}
            </form>
          </div>

          <nav aria-label="Explore">
            <h2 className="text-sm font-semibold">Explore</h2>
            <ul className="mt-4 space-y-3">
              {exploreLinks.map((link) => (
                <li key={link.label}>
                  <a
                    className="text-sm text-white/60 transition hover:text-amber-300"
                    href={link.href}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Company">
            <h2 className="text-sm font-semibold">Company</h2>
            <ul className="mt-4 space-y-3">
              {companyLinks.map((link) => (
                <li key={link.label}>
                  <a
                    className="text-sm text-white/60 transition hover:text-amber-300"
                    href={link.href}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="flex flex-col gap-2 pt-5 text-xs text-white/45 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} SCW3PS CO., LTD All rights reserved.
          </p>
          <div className="hidden shrink-0 items-center gap-2 md:flex">
            <a
              href="https://t.me/+85577393886"
              aria-label="Contact us on Telegram"
              title="Telegram"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-[#131316] text-sky-400 transition hover:border-sky-400 hover:bg-[#202024]"
            >
              <FaTelegramPlane size={20} aria-hidden="true" />
            </a>

            <a
              href="https://t.me/+85577393886"
              aria-label="Contact us on Telegram"
              title="Telegram"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-[#131316] text-green-400 transition hover:border-green-500 hover:bg-[#202024]"
            >
              {" "}
              <FaWhatsapp size={20} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
