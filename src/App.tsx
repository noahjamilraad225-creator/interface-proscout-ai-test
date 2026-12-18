import { Suspense, lazy, useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { PillButton } from './components/UI';

const CourtPage = lazy(() => import('./pages/CourtPage').then((m) => ({ default: m.CourtPage })));
const ServicesPage = lazy(() => import('./pages/ServicesPage').then((m) => ({ default: m.ServicesPage })));
const EventsPage = lazy(() => import('./pages/EventsPage').then((m) => ({ default: m.EventsPage })));
const EventDetailPage = lazy(() => import('./pages/EventsPage').then((m) => ({ default: m.EventDetailPage })));
const CommunityPage = lazy(() => import('./pages/CommunityPage').then((m) => ({ default: m.CommunityPage })));
const CoachPage = lazy(() => import('./pages/CoachPage').then((m) => ({ default: m.CoachPage })));
const JoinPage = lazy(() => import('./pages/JoinPage').then((m) => ({ default: m.JoinPage })));
const BlogPage = lazy(() => import('./pages/BlogPage').then((m) => ({ default: m.BlogPage })));
const BlogDetailPage = lazy(() => import('./pages/BlogPage').then((m) => ({ default: m.BlogDetailPage })));
const AboutPage = lazy(() => import('./pages/AboutPage').then((m) => ({ default: m.AboutPage })));
const ContactPage = lazy(() => import('./pages/ContactPage').then((m) => ({ default: m.ContactPage })));
const PrivacyPolicyPage = lazy(() => import('./pages/LegalPage').then((m) => ({ default: m.PrivacyPolicyPage })));
const TermsPage = lazy(() => import('./pages/LegalPage').then((m) => ({ default: m.TermsPage })));

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function NotFoundPage() {
  return (
    <section className="bg-[#111111] text-white py-24 md:py-32 text-center">
      <div className="mx-auto max-w-xl px-5 space-y-5">
        <div className="inline-block rounded-full bg-[#ff5c1a] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#0a0a0a]">
          Page introuvable
        </div>
        <h1 className="font-display text-5xl sm:text-6xl">
          Cette page est introuvable.
        </h1>
        <p className="text-base text-white/80">
          La page que vous recherchez a peut-être été déplacée ou n'existe plus. Revenez à l'accueil de ProScout AI.
        </p>
        <div className="pt-2 flex justify-center">
          <PillButton to="/" label="Retour à l'accueil" tag="Accueil" variant="primary" />
        </div>
      </div>
    </section>
  );
}

export function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className="min-h-screen flex flex-col bg-white text-[#0a0a0a]">
        <Navbar />
        <main className="flex-1">
          <Suspense fallback={<div className="min-h-[60vh] bg-[#111111]" />}>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/services" element={<ServicesPage />} />
              <Route path="/events" element={<EventsPage />} />
              <Route path="/events/:slug" element={<EventDetailPage />} />
              <Route path="/community" element={<CommunityPage />} />
              <Route path="/coach" element={<CoachPage />} />
              <Route path="/join" element={<JoinPage />} />
              <Route path="/blog" element={<BlogPage />} />
              <Route path="/blog/:slug" element={<BlogDetailPage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/court" element={<CourtPage />} />
              <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
              <Route path="/terms" element={<TermsPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </Suspense>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;
