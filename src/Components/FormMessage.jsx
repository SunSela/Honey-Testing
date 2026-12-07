import { useState } from "react";
import { ArrowRight, MapPin, Send } from "lucide-react";

const contactEmail = "Keepstudy011@gmail.com";

export default function FormMessage() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("name") ?? "");
    const email = String(formData.get("email") ?? "");
    const subject = String(formData.get("subject") ?? "").trim();
    const message = String(formData.get("message") ?? "");
    const emailSubject = encodeURIComponent(
      subject ? `Website inquiry: ${subject}` : "Website contact request",
    );
    const emailBody = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\nInquiry type: ${subject || "Not specified"}\n\n${message}`,
    );

    window.location.href = `mailto:${contactEmail}?subject=${emailSubject}&body=${emailBody}`;
    setSubmitted(true);
  }

  return (
    <section
      id="contact"
      className="bg-[#11140f] px-5 py-16 text-white sm:px-6 lg:py-24"
    >
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <div className="flex flex-col items-start">
          <p className="border-l-2 border-amber-400 pl-3 text-xs font-semibold uppercase tracking-[0.24em] text-amber-300">
            Get in touch
          </p>
          <h2 className="mt-6 max-w-lg text-4xl font-bold leading-tight sm:text-5xl">
            Let&apos;s talk about what you need.
          </h2>
          <p className="mt-5 max-w-lg text-base leading-7 text-white/65">
            Questions about our honey, products, or partnerships? Send us a
            message and our team will be glad to hear from you.
          </p>

          <div className="mt-8 flex items-start gap-3 text-sm text-white/80">
            <MapPin
              size={19}
              className="mt-0.5 shrink-0 text-amber-400"
              aria-hidden="true"
            />
            <div>
              <p className="font-semibold text-white">Location</p>
              <p className="mt-1 text-white/60">Cambodia</p>
            </div>
          </div>

          <div className="mt-9 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <a
              href="#message-form"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md bg-amber-500 px-5 text-sm font-semibold text-black transition hover:bg-amber-400"
            >
              Telegram <ArrowRight size={16} aria-hidden="true" />
            </a>
            <a
              href="#products"
              className="inline-flex min-h-12 items-center justify-center rounded-md border border-white/20 px-5 text-sm font-semibold text-white transition hover:border-amber-400 hover:text-amber-300"
            >
              WhatApp
            </a>
          </div>
        </div>

        <div
          id="message-form"
          className="border-t border-white/15 pt-8 lg:border-l lg:border-t-0 lg:pl-12 lg:pt-0"
        >
          <h3 className="text-2xl font-semibold">Send a message</h3>
          <p className="mt-2 text-sm text-white/55">
            Fields marked with * are required.
          </p>

          <form className="mt-7 space-y-5" onSubmit={handleSubmit}>
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-2 block text-sm font-medium text-white/80"
                >
                  Name <span className="text-amber-400">*</span>
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  required
                  className="min-h-12 w-full rounded-md border border-white/15 bg-white/5 px-4 text-sm text-white outline-none transition placeholder:text-white/35 focus:border-amber-400"
                  placeholder="Your name"
                />
              </div>
              <div>
                <label
                  htmlFor="contact-email"
                  className="mb-2 block text-sm font-medium text-white/80"
                >
                  Email <span className="text-amber-400">*</span>
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  className="min-h-12 w-full rounded-md border border-white/15 bg-white/5 px-4 text-sm text-white outline-none transition placeholder:text-white/35 focus:border-amber-400"
                  placeholder="you@example.com"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-subject"
                className="mb-2 block text-sm font-medium text-white/80"
              >
                Inquiry Type
              </label>
              <input
                id="contact-subject"
                name="subject"
                type="text"
                className="min-h-12 w-full rounded-md border border-white/15 bg-white/5 px-4 text-sm text-white outline-none transition placeholder:text-white/35 focus:border-amber-400"
                placeholder="Write type"
              />
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="mb-2 block text-sm font-medium text-white/80"
              >
                Message <span className="text-amber-400">*</span>
              </label>
              <textarea
                id="contact-message"
                name="message"
                required
                rows={5}
                className="w-full resize-y rounded-md border border-white/15 bg-white/5 px-4 py-3 text-sm text-white outline-none transition placeholder:text-white/35 focus:border-amber-400"
                placeholder="Write your message..."
              />
            </div>

            <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
              <button
                type="submit"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md bg-amber-500 px-6 text-sm font-semibold text-black transition hover:bg-amber-400"
              >
                <Send size={16} aria-hidden="true" />
                Send message
              </button>
              {submitted && (
                <p role="status" className="text-sm leading-5 text-amber-200">
                  Your email app should open with your request ready. Review it
                  and press Send to deliver your message.
                </p>
              )}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
