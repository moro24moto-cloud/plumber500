import { FloatingActions } from './components/FloatingActions.tsx';
import { Footer } from './components/Footer.tsx';
import { Navbar } from './components/Navbar.tsx';
import { SiteProvider, useSite } from './context/SiteContext.tsx';
import { AboutPage } from './pages/AboutPage.tsx';
import { ArticleDetailPage } from './pages/ArticleDetailPage.tsx';
import { BlogIndexPage } from './pages/BlogIndexPage.tsx';
import { ContactPage } from './pages/ContactPage.tsx';
import { GalleryPage } from './pages/GalleryPage.tsx';
import { HomePage } from './pages/HomePage.tsx';
import { LegalPage } from './pages/LegalPage.tsx';
import { ServiceDetailPage } from './pages/ServiceDetailPage.tsx';
import { ServicesIndexPage } from './pages/ServicesIndexPage.tsx';

function AppRouter() {
  const { currentPath, navigate } = useSite();

  const renderPage = () => {
    if (currentPath === '/') {
      return <HomePage />;
    }
    if (currentPath === '/services') {
      return <ServicesIndexPage />;
    }
    if (currentPath.startsWith('/services/')) {
      const slug = currentPath.slice('/services/'.length).split('/')[0];
      return <ServiceDetailPage slug={slug} />;
    }
    if (currentPath === '/gallery') {
      return <GalleryPage />;
    }
    if (currentPath === '/about') {
      return <AboutPage />;
    }
    if (currentPath === '/blog') {
      return <BlogIndexPage />;
    }
    if (currentPath.startsWith('/blog/')) {
      const slug = currentPath.slice('/blog/'.length).split('/')[0];
      return <ArticleDetailPage slug={slug} />;
    }
    if (currentPath === '/contact') {
      return <ContactPage />;
    }
    if (currentPath === '/privacy-policy') {
      return <LegalPage type="privacy" />;
    }
    if (currentPath === '/terms') {
      return <LegalPage type="terms" />;
    }

    return (
      <div className="py-24 px-4 text-center max-w-xl mx-auto space-y-4">
        <h1 className="font-display text-3xl font-extrabold text-[#102554]">الصفحة غير موجودة</h1>
        <p className="text-slate-600 text-base">
          الرابط الذي طلبته غير متوفر حالياً. يمكنك العودة إلى الصفحة الرئيسية أو تصفح خدماتنا.
        </p>
        <div className="flex items-center justify-center gap-3 pt-2">
          <button
            type="button"
            onClick={() => navigate('/')}
            className="px-5 py-2.5 rounded-lg bg-[#1E3A8A] text-white font-bold text-sm"
          >
            الصفحة الرئيسية
          </button>
          <button
            type="button"
            onClick={() => navigate('/services')}
            className="px-5 py-2.5 rounded-lg border border-slate-300 text-[#102554] font-bold text-sm"
          >
            الخدمات
          </button>
        </div>
      </div>
    );
  };

  return (
    <div dir="rtl" className="min-h-screen flex flex-col bg-[#F7F9FC] text-[#102554]">
      <Navbar />
      <main className="flex-1">{renderPage()}</main>
      <Footer />
      <FloatingActions />
    </div>
  );
}

export default function App() {
  return (
    <SiteProvider>
      <AppRouter />
    </SiteProvider>
  );
}
