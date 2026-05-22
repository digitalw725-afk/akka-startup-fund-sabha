import backgroundImage from "../assets/Purple and Blue Modern Company Meeting Zoom Virtual Background.png"

const MainLayout = ({ children }) => {
  return (
    <div className="relative min-h-screen isolate">
      {/* Full-page background image (site-wide) */}
      <div className="fixed inset-0 -z-20 overflow-hidden" aria-hidden="true">
        <img
          src={backgroundImage}
          alt=""
          className="h-full w-full object-cover object-center"
        />
      </div>
      {/* Dark overlay so text stays readable */}
      <div className="fixed inset-0 -z-10 bg-black/55" aria-hidden="true" />
      <div className="relative z-0 min-h-screen">{children}</div>
    </div>
  )
}

export default MainLayout
