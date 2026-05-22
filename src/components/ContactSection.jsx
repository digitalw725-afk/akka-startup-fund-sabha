import contactImage from "../assets/ChatGPT Image May 20, 2026, 11_04_05 AM.png"

const inputClass =
  "w-full px-4 py-3 rounded-lg bg-zinc-900 border border-zinc-700 text-white placeholder:text-gray-500 focus:border-purple-500 focus:outline-none"

const ContactSection = () => {
  return (
    <section id="contact" className="px-4 sm:px-8 pb-20 scroll-mt-8">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
          <div className="text-white order-2 md:order-1">
            <span className="inline-block text-sm font-semibold text-purple-300 bg-purple-500/20 border border-purple-400/30 px-3 py-1 rounded-full mb-4">
              Contact Us
            </span>
            <h2 className="akka-heading text-3xl sm:text-4xl font-bold text-white leading-tight">
              Get in Touch With Akka Startup
            </h2>
            <p className="mt-4 text-gray-300 text-lg leading-relaxed max-w-md">
              Questions about grants, investors, or joining a community? Send us a message and our
              team will get back to you.
            </p>

            <form className="mt-8 space-y-4" onSubmit={(e) => e.preventDefault()}>
              <div>
                <label htmlFor="contact-name" className="block text-sm font-medium text-gray-200 mb-1.5">
                  Your Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  placeholder="Enter your name"
                  className={inputClass}
                />
              </div>
              <div>
                <label htmlFor="contact-email" className="block text-sm font-medium text-gray-200 mb-1.5">
                  Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  placeholder="you@example.com"
                  className={inputClass}
                />
              </div>
              <div>
                <label htmlFor="contact-message" className="block text-sm font-medium text-gray-200 mb-1.5">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  placeholder="How can we help you?"
                  className={`${inputClass} resize-none`}
                />
              </div>
              <button
                type="submit"
                className="akka-btn w-full sm:w-auto bg-purple-600 text-white px-8 py-3 rounded-lg font-medium hover:bg-purple-700"
              >
                Send Message
              </button>
            </form>
          </div>

          <div className="akka-img-wrap order-1 md:order-2 rounded-2xl h-[320px] sm:h-[380px] md:h-[480px] shadow-lg border border-white/10">
            <img
              src={contactImage}
              alt="Akka Startup team ready to help founders"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  )
}

export default ContactSection
