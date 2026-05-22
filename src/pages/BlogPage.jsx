import { useMemo, useState } from "react"
import { Link } from "react-router-dom"
import { allBlogPosts, blogCategories } from "../data/blogPosts"

const categoryLabels = {
  fundraising: "Fundraising",
  grants: "Grants",
  product: "Product & MVP",
  pitch: "Pitch & narrative",
  growth: "Growth",
}

const BlogPage = () => {
  const [active, setActive] = useState("all")

  const filtered = useMemo(() => {
    if (active === "all") return allBlogPosts
    return allBlogPosts.filter((p) => p.category === active)
  }, [active])

  return (
    <div className="pb-20">
      <section className="px-4 sm:px-8 pt-12 pb-10">
        <div className="max-w-6xl mx-auto text-center">
          <span className="inline-block text-sm font-semibold text-purple-300 bg-purple-500/20 border border-purple-400/30 px-3 py-1 rounded-full">
            Founder blog
          </span>
          <h1 className="mt-6 text-4xl sm:text-5xl md:text-6xl font-bold text-white leading-tight">
            Guides on grants, pitching, and building
          </h1>
          <p className="mt-6 text-gray-300 text-lg max-w-3xl mx-auto leading-relaxed">
            Practical articles aligned with Akka Startup Fund Sabha — fundraising, government and
            partner grants, MVP scope, pitch narrative, and early growth. Read here, then use the
            homepage flows to submit ideas and discover programs.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <a
              href="/#learning-resources"
              className="bg-purple-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-purple-700 transition-colors"
            >
              Learning on homepage
            </a>
            <Link
              to="/contact"
              className="border border-white/30 text-white px-6 py-3 rounded-lg font-medium hover:bg-white/10 transition-colors"
            >
              Suggest a topic
            </Link>
          </div>
        </div>
      </section>

      <section className="px-4 sm:px-8 pb-6">
        <div className="max-w-6xl mx-auto grid sm:grid-cols-3 gap-4 text-center">
          <div className="rounded-2xl border border-white/15 bg-black/40 backdrop-blur-sm px-4 py-6">
            <p className="text-3xl font-bold text-white">{allBlogPosts.length}</p>
            <p className="mt-1 text-sm text-gray-400">Articles</p>
          </div>
          <div className="rounded-2xl border border-white/15 bg-black/40 backdrop-blur-sm px-4 py-6">
            <p className="text-3xl font-bold text-purple-400">{blogCategories.length - 1}</p>
            <p className="mt-1 text-sm text-gray-400">Topic areas</p>
          </div>
          <div className="rounded-2xl border border-white/15 bg-black/40 backdrop-blur-sm px-4 py-6">
            <p className="text-3xl font-bold text-orange-400">India-first</p>
            <p className="mt-1 text-sm text-gray-400">Grants &amp; ecosystem context</p>
          </div>
        </div>
      </section>

      <section className="px-4 sm:px-8 pb-8">
        <div className="max-w-6xl mx-auto rounded-3xl border border-white/20 bg-black/40 backdrop-blur-md p-6 sm:p-8">
          <h2 className="text-lg font-semibold text-white text-center sm:text-left">
            Browse by topic
          </h2>
          <p className="mt-2 text-sm text-gray-400 text-center sm:text-left max-w-2xl">
            Tap a filter to narrow the list. Each card opens the full article.
          </p>
          <div className="mt-6 flex flex-wrap justify-center sm:justify-start gap-2">
            {blogCategories.map(({ id, label }) => (
              <button
                key={id}
                type="button"
                onClick={() => setActive(id)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  active === id
                    ? "bg-purple-600 text-white"
                    : "bg-white/5 text-gray-300 border border-white/15 hover:bg-white/10"
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 sm:px-8 pb-16">
        <div className="max-w-6xl mx-auto">
          <p className="text-sm text-gray-400 mb-6">
            Showing {filtered.length} article{filtered.length === 1 ? "" : "s"}
            {active !== "all" ? ` in “${blogCategories.find((c) => c.id === active)?.label}”` : ""}.
          </p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((post) => (
              <article
                key={post.slug}
                className="rounded-2xl border border-white/15 bg-black/35 overflow-hidden flex flex-col hover:border-purple-500/40 transition-colors"
              >
                <div className="p-6 flex flex-col flex-1">
                  <span className="text-xs font-semibold text-purple-300 uppercase tracking-wide">
                    {categoryLabels[post.category] ?? post.category}
                  </span>
                  <h2 className="mt-3 text-xl font-bold text-white leading-snug">{post.title}</h2>
                  <p className="mt-3 text-sm text-gray-400 leading-relaxed flex-1">{post.excerpt}</p>
                  <p className="mt-4 text-xs text-gray-500">
                    {post.date} · {post.readTime}
                  </p>
                  <Link
                    to={`/blog/${post.slug}`}
                    className="mt-5 inline-flex items-center text-sm font-medium text-purple-400 hover:text-purple-300 transition-colors"
                  >
                    Read article →
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 sm:px-8">
        <div className="max-w-6xl mx-auto rounded-3xl bg-gradient-to-r from-purple-600/85 to-orange-500/85 p-[1px]">
          <div className="rounded-3xl bg-black/85 px-8 py-10 text-center">
            <p className="text-white font-semibold text-lg">Want this in your inbox?</p>
            <p className="mt-2 text-gray-400 text-sm max-w-lg mx-auto">
              We are expanding newsletters for founders. Until then, bookmark the blog and pair it
              with the grants and investor pages on Akka Startup.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <Link
                to="/investors"
                className="bg-white text-gray-900 px-6 py-3 rounded-lg font-medium hover:bg-gray-100 transition-colors"
              >
                Investors
              </Link>
              <Link
                to="/about"
                className="border border-white/30 text-white px-6 py-3 rounded-lg font-medium hover:bg-white/10 transition-colors"
              >
                About Akka Startup
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default BlogPage
