const PageLayout = ({ title, description }) => {
  return (
    <section className="text-white min-h-screen flex items-center justify-center px-8">
      <div className="text-center max-w-3xl">
        <h1 className="text-5xl font-bold leading-tight">{title}</h1>
        {description && (
          <p className="text-gray-400 mt-6 text-lg">{description}</p>
        )}
      </div>
    </section>
  )
}

export default PageLayout
