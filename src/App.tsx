import { BrowserRouter, Link, Route, Routes } from 'react-router-dom';
import { ErrorBoundary } from './components/ErrorBoundary';
import { Layout } from './components/Layout';
import { PageHeroBanner } from './components/PageHeroBanner';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { CoursesPage } from './pages/CoursesPage';
import { CourseDetailPage } from './pages/CourseDetailPage';
import { WhyJdaPage } from './pages/WhyJdaPage';
import { GalleryPage } from './pages/GalleryPage';
import { FounderPage } from './pages/FounderPage';
import { ContactPage } from './pages/ContactPage';
import { LegalPage } from './pages/LegalPage';
import { AdminAuthProvider } from './context/AdminAuthContext';
import { AdminLoginPage } from './pages/admin/AdminLoginPage';
import { AdminDashboardPage } from './pages/admin/AdminDashboardPage';

function NotFoundPage() {
  return (
    <PageHeroBanner
      kicker="Page Not Found"
      title="We could not find that page"
      subtitle="The link you followed may be unavailable. Return to the Jangalmahal Digital Academy homepage or explore our learning programs."
    >
      <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
        <Link
          to="/"
          className="inline-flex items-center justify-center px-6 py-3.5 text-sm font-semibold text-[#08090C] bg-[#FF8A00] hover:bg-[#FFA02E] rounded-xl transition-colors"
        >
          Go to Home
        </Link>
        <Link
          to="/courses"
          className="inline-flex items-center justify-center px-6 py-3.5 text-sm font-semibold text-white bg-white/[0.06] hover:bg-white/[0.12] border border-white/15 rounded-xl transition-colors"
        >
          View Courses
        </Link>
      </div>
    </PageHeroBanner>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <BrowserRouter>
        <AdminAuthProvider>
          <Routes>
            {/* Private JDA Admin Portal (Completely separate from public website layout) */}
            <Route path="/admin/login" element={<AdminLoginPage />} />
            <Route path="/admin" element={<AdminDashboardPage />} />
            <Route path="/admin/*" element={<AdminDashboardPage />} />

            {/* Public Jangalmahal Digital Academy Website */}
            <Route element={<Layout />}>
              <Route path="/" element={<HomePage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/courses" element={<CoursesPage />} />
              <Route path="/courses/:slug" element={<CourseDetailPage />} />
              <Route path="/why-jda" element={<WhyJdaPage />} />
              <Route path="/gallery" element={<GalleryPage />} />
              <Route path="/founder" element={<FounderPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/privacy-policy" element={<LegalPage type="privacy" />} />
              <Route path="/terms-and-conditions" element={<LegalPage type="terms" />} />
              <Route path="*" element={<NotFoundPage />} />
            </Route>
          </Routes>
        </AdminAuthProvider>
      </BrowserRouter>
    </ErrorBoundary>
  );
}
