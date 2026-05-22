import { Link, useParams } from "react-router-dom"
import { getPostBySlug } from "../data/blogPosts"

const categoryLabels = {
  fundraising: "Fundraising",
  grants: "Grants",
  product: "Product & MVP",
  pitch: "Pitch & narrative",
  growth: "Growth",
}

const BlogPostPage = () => {
  const { slug } = useParams()
  const post = slug ? getPostBySlug(slug) : undefined

  if (!post) {
    return (
      <div className="pb-20 px-4 sm:px-8 pt-16 max-w-3xl mx-auto text-center">
        <h1 className="text-3xl font-bold text-white">Article not found</h1>
        <p className="mt-4 text-gray-400">
          That post may have moved. Browse all articles on the blog.
        </p>
        <Link
          to="/blog"
          className="inline-block mt-8 bg-purple-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-purple-700 transition-colors"
        >
          Back to blog
        </Link>
      </div>
    )
  }

  const catLabel = categoryLabels[post.category] ?? post.category

  return (
    <article className="pb-20">
      <div className="px-4 sm:px-8 pt-10 pb-6 max-w-3xl mx-auto">
        <Link
          to="/blog"
          className="text-sm font-medium text-purple-400 hover:text-purple-300 transition-colors"
        >
          ← All articles
        </Link>
        <p className="mt-6 text-sm text-gray-400">
          <span className="text-purple-300 font-medium">{catLabel}</span>
          <span className="mx-2">·</span>
          {post.date}
          <span className="mx-2">·</span>
          {post.readTime}
        </p>
        <h1 className="mt-4 text-3xl sm:text-4xl md:text-5xl font-bold text-white leading-tight">
          {post.title}
        </h1>
        <p className="mt-6 text-lg text-gray-300 leading-relaxed">{post.excerpt}</p>
      </div>

      <div className="px-4 sm:px-8 max-w-3xl mx-auto space-y-10">
        {post.sections.map((s) => (
          <section key={s.heading}>
            <h2 className="text-xl font-bold text-white">{s.heading}</h2>
            <p className="mt-3 text-gray-300 leading-relaxed">{s.body}</p>
          </section>
        ))}
      </div>

      <div className="px-4 sm:px-8 mt-14 max-w-3xl mx-auto rounded-2xl border border-white/15 bg-black/40 p-8">
        <p className="text-white font-semibold">Put this into practice</p>
        <p className="mt-2 text-sm text-gray-400">
          Submit your startup idea, explore grants, or join a community to get feedback from mentors.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <a
            href="/#submit-idea"
            className="bg-purple-600 text-white px-5 py-2.5 rounded-lg text-sm font-medium hover:bg-purple-700 transition-colors"
          >
            Submit idea
          </a>
          <Link
            to="/grants"
            className="border border-white/25 text-white px-5 py-2.5 rounded-lg text-sm font-medium hover:bg-white/10 transition-colors"
          >
            Grants
          </Link>
          <Link
            to="/community"
            className="border border-white/25 text-white px-5 py-2.5 rounded-lg text-sm font-medium hover:bg-white/10 transition-colors"
          >
            Communities
          </Link>
        </div>
      </div>
    </article>
  )
}

export default BlogPostPage
