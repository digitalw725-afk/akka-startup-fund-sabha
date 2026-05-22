import { Link } from "react-router-dom"
import contactImage from "../assets/ChatGPT Image May 20, 2026, 11_04_05 AM.png"

const inputClass =
  "w-full px-4 py-3 rounded-lg bg-zinc-900 border border-zinc-700 text-white placeholder:text-gray-500 focus:border-purple-500 focus:outline-none"

const contactChannels = [
  {
    title: "Email",
    value: "hello@akkastartup.com",
    hint: "We reply within 2 business days.",
    icon: "✉",
  },
  {
    title: "Phone",
    value: "+91 98765 43210",
    hint: "Mon–Sat, 10:00 – 18:00 IST.",
    icon: "☎",
  },
  {
    title: "Office",
    value: "Bangalore, Karnataka, India",
    hint: "Visits by appointment for founders & partners.",
    icon: "◎",
  },
]

const inquiryTopics = [
  "Grants & eligibility",
  "Investor intros & pitch review",
  "Startup idea submission",
  "Partnerships & campuses",
  "Press & media",
  "Other",
]

const faqs = [
  {
    q: "How do I get help with a grant application?",
    a: "Email us with your sector and stage, or use the form below and choose “Grants & eligibility”. We also list programs on our Grants page.",
  },
  {
    q: "Can Akka Startup introduce me to investors?",
    a: "Yes. Submit your startup from the home page so we can review fit, then request an investor intro from this form or the Investors page.",
  },
  {
    q: "Do you charge founders to use the platform?",
    a: "Browsing ideas, grants, and resources is free. Some partner programs may have their own fees — we will always disclose that upfront.",
  },
]

const ContactPage = () => (
  <div className="pb-20">
    <section className="px-4 sm:px-8 pt-12 pb-10">
      <div className="max-w-6xl mx-auto text-center">
        <span className="inline-block text-sm font-semibold text-purple-300 bg-purple-500/20 border border-purple-400/30 px-3 py-1 rounded-full">
          Contact Akka Startup Fund Sabha
        </span>
        <h1 className="mt-6 text-4xl sm:text-5xl md:text-6xl font-bold text-white leading-tight">
          We are here for founders, partners &amp; campuses
        </h1>
        <p className="mt-6 text-gray-300 text-lg max-w-3xl mx-auto leading-relaxed">
          Ask about grants, investor matching, submitting your startup idea, or collaborating with
          Akka Startup. Use the form, email, or phone — whichever is easiest for you.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3 text-sm">
          <Link to="/grants" className="text-purple-400 hover:text-purple-300">
            Grants
          </Link>
          <span className="text-gray-600">·</span>
          <Link to="/investors" className="text-purple-400 hover:text-purple-300">
            Investors
          </Link>
          <span className="text-gray-600">·</span>
          <a href="/#submit-idea" className="text-purple-400 hover:text-purple-300">
            Submit idea
          </a>
          <span className="text-gray-600">·</span>
          <Link to="/about" className="text-purple-400 hover:text-purple-300">
            About
          </Link>
        </div>
      </div>
    </section>

    <section className="px-4 sm:px-8 pb-12">
      <div className="max-w-6xl mx-auto grid sm:grid-cols-3 gap-4">
        {contactChannels.map(({ title, value, hint, icon }) => (
          <div
            key={title}
            className="rounded-2xl border border-white/15 bg-black/40 backdrop-blur-sm p-6 text-center sm:text-left"
          >
            <span className="text-2xl" aria-hidden="true">
              {icon}
            </span>
            <h2 className="mt-3 text-sm font-semibold text-gray-400 uppercase tracking-wide">
              {title}
            </h2>
            <p className="mt-2 text-white font-medium">{value}</p>
            <p className="mt-2 text-xs text-gray-500 leading-relaxed">{hint}</p>
          </div>
        ))}
      </div>
    </section>

    <section className="px-4 sm:px-8 pb-16">
      <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-10 lg:gap-14 items-start">
        <div className="rounded-3xl border border-white/15 bg-black/40 backdrop-blur-md p-6 sm:p-8">
          <h2 className="text-2xl font-bold text-white">Send us a message</h2>
          <p className="mt-2 text-gray-400 text-sm">
            Fields marked with context help us route your note to the right person on our team.
          </p>

          <form className="mt-8 space-y-5" onSubmit={(e) => e.preventDefault()}>
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="page-contact-name" className="block text-sm font-medium text-gray-200 mb-1.5">
                  Full name
                </label>
                <input
                  id="page-contact-name"
                  type="text"
                  autoComplete="name"
                  placeholder="Your name"
                  className={inputClass}
                />
              </div>
              <div>
                <label htmlFor="page-contact-email" className="block text-sm font-medium text-gray-200 mb-1.5">
                  Email
                </label>
                <input
                  id="page-contact-email"
                  type="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  className={inputClass}
                />
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="page-contact-phone" className="block text-sm font-medium text-gray-200 mb-1.5">
                  Phone <span className="text-gray-500 font-normal">(optional)</span>
                </label>
                <input
                  id="page-contact-phone"
                  type="tel"
                  autoComplete="tel"
                  placeholder="+91 …"
                  className={inputClass}
                />
              </div>
              <div>
                <label htmlFor="page-contact-topic" className="block text-sm font-medium text-gray-200 mb-1.5">
                  Topic
                </label>
                <select id="page-contact-topic" className={inputClass}>
                  {inquiryTopics.map((t) => (
                    <option key={t} value={t} className="bg-zinc-900 text-white">
                      {t}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label htmlFor="page-contact-org" className="block text-sm font-medium text-gray-200 mb-1.5">
                Startup or organisation <span className="text-gray-500 font-normal">(optional)</span>
              </label>
              <input
                id="page-contact-org"
                type="text"
                placeholder="Company or college name"
                className={inputClass}
              />
            </div>

            <div>
              <label htmlFor="page-contact-message" className="block text-sm font-medium text-gray-200 mb-1.5">
                Message
              </label>
              <textarea
                id="page-contact-message"
                rows={5}
                placeholder="Tell us what you need — grants, investor intros, partnership, or general support."
                className={`${inputClass} resize-none`}
              />
            </div>

            <button
              type="submit"
              className="w-full sm:w-auto bg-purple-600 text-white px-8 py-3 rounded-lg font-medium hover:bg-purple-700 transition-colors"
            >
              Send message
            </button>
          </form>
        </div>

        <div className="space-y-6">
          <div className="rounded-2xl overflow-hidden border border-white/10 shadow-xl h-56 sm:h-72 lg:h-80">
            <img
              src={contactImage}
              alt="Akka Startup team supporting founders"
              className="w-full h-full object-cover object-center"
            />
          </div>

          <div className="rounded-2xl border border-white/15 bg-black/35 p-6">
            <h3 className="font-bold text-white">What happens next?</h3>
            <ol className="mt-4 space-y-3 text-sm text-gray-300 list-decimal list-inside">
              <li>We acknowledge your message by email.</li>
              <li>A team member may ask for a one-pager or deck if you requested investor or grant help.</li>
              <li>We connect you to the right internal owner or partner — usually within a few days.</li>
            </ol>
          </div>

          <div className="rounded-2xl border border-orange-500/25 bg-orange-500/5 p-6">
            <h3 className="font-bold text-orange-100">Prefer the homepage form?</h3>
            <p className="mt-2 text-sm text-gray-300">
              If you are primarily submitting a startup idea for review, use the dedicated flow on the home page — it captures fields investors and grant reviewers expect.
            </p>
            <a
              href="/#submit-idea"
              className="inline-block mt-4 text-sm font-medium text-orange-300 hover:text-orange-200"
            >
              Go to Submit Startup Idea →
            </a>
          </div>
        </div>
      </div>
    </section>

    <section className="px-4 sm:px-8 pb-16">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-2xl font-bold text-white text-center mb-2">Common questions</h2>
        <p className="text-center text-gray-400 text-sm mb-10 max-w-xl mx-auto">
          Quick answers — still unsure? Use the form above and we will respond personally.
        </p>
        <div className="grid md:grid-cols-3 gap-6">
          {faqs.map(({ q, a }) => (
            <article
              key={q}
              className="rounded-2xl border border-white/10 bg-black/30 p-6"
            >
              <h3 className="font-semibold text-white text-sm leading-snug">{q}</h3>
              <p className="mt-3 text-gray-400 text-sm leading-relaxed">{a}</p>
            </article>
          ))}
        </div>
      </div>
    </section>

    <section className="px-4 sm:px-8">
      <div className="max-w-6xl mx-auto rounded-3xl bg-gradient-to-r from-purple-600/85 to-orange-500/85 p-[1px]">
        <div className="rounded-3xl bg-black/85 px-8 py-10 sm:py-12 text-center">
          <p className="text-white font-semibold text-xl">Explore while you wait</p>
          <p className="mt-3 text-gray-400 text-sm max-w-lg mx-auto">
            Browse grants, investor profiles, and startup ideas — all part of the same Akka Startup journey.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              to="/grants"
              className="bg-purple-600 hover:bg-purple-500 text-white px-6 py-3 rounded-lg font-medium transition-colors"
            >
              All grants
            </Link>
            <Link
              to="/investors"
              className="bg-orange-500 hover:bg-orange-400 text-white px-6 py-3 rounded-lg font-medium transition-colors"
            >
              All investors
            </Link>
            <Link
              to="/startup-ideas"
              className="border border-white/35 text-white px-6 py-3 rounded-lg font-medium hover:bg-white/10 transition-colors"
            >
              Startup ideas
            </Link>
          </div>
        </div>
      </div>
    </section>
  </div>
)

export default ContactPage
