import { BrowserRouter, Routes, Route } from "react-router-dom"
import { AuthProvider } from "./context/AuthContext"
import MainLayout from "./components/MainLayout"
import Navbar from "./components/Navbar"
import HomePage from "./pages/HomePage"
import AboutPage from "./pages/AboutPage"
import StartupIdeasPage from "./pages/StartupIdeasPage"
import GrantsPage from "./pages/GrantsPage"
import GrantApplyPage from "./pages/GrantApplyPage"
import InvestorsPage from "./pages/InvestorsPage"
import BlogPage from "./pages/BlogPage"
import BlogPostPage from "./pages/BlogPostPage"
import CommunityPage from "./pages/CommunityPage"
import ContactPage from "./pages/ContactPage"
import LoginPage from "./pages/LoginPage"
import RegisterPage from "./pages/RegisterPage"
import FounderDashboardPage from "./pages/FounderDashboardPage"
import ProtectedRoute from "./components/ProtectedRoute"
import Footer from "./components/Footer"

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <MainLayout>
          <Navbar />
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/startup-ideas" element={<StartupIdeasPage />} />
            <Route path="/grants" element={<GrantsPage />} />
            <Route path="/grants/apply/:grantId" element={<GrantApplyPage />} />
            <Route path="/investors" element={<InvestorsPage />} />
            <Route path="/blog" element={<BlogPage />} />
            <Route path="/blog/:slug" element={<BlogPostPage />} />
            <Route path="/community" element={<CommunityPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route
              path="/dashboard"
              element={
                <ProtectedRoute>
                  <FounderDashboardPage />
                </ProtectedRoute>
              }
            />
          </Routes>
          <Footer />
        </MainLayout>
      </AuthProvider>
    </BrowserRouter>
  )
}

export default App
