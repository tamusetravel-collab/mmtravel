import { lazy, Suspense, type ComponentType } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ErrorBoundary } from "@/components/ErrorBoundary";
import Home from "./pages/Home.tsx";
import Tours from "./pages/Tours.tsx";
import Adventures from "./pages/Adventures.tsx";
import AdventureCategory from "./pages/AdventureCategory.tsx";
import TourDetail from "./pages/TourDetail.tsx";
import About from "./pages/About.tsx";
import Contact from "./pages/Contact.tsx";
import Book from "./pages/Book.tsx";
import Checklist from "./pages/Checklist.tsx";
import Blog from "./pages/Blog.tsx";
import BlogPost from "./pages/BlogPost.tsx";
import NotFound from "./pages/NotFound.tsx";
import { LanguageProvider } from "./i18n/LanguageProvider";
import { CurrencyProvider } from "./i18n/CurrencyProvider";
import { Header } from "./components/Header";
import { Footer } from "./components/Footer";
import { ConciergeChat } from "./components/ConciergeChat";
import { RegistrationModalController } from "./components/RegistrationModal";
import { ScrollToTop } from "./components/ScrollToTop";
import { MobileBookBar } from "./components/MobileBookBar";

const lazyWithRetry = <T extends ComponentType<unknown>>(
  importer: () => Promise<{ default: T }>,
) =>
  lazy(async () => {
    try {
      return await importer();
    } catch (err) {
      const key = "mmtravel-lazy-retry";
      if (typeof window !== "undefined" && !sessionStorage.getItem(key)) {
        sessionStorage.setItem(key, "1");
        window.location.reload();
      }
      throw err;
    }
  });

const Meridian = lazyWithRetry(() => import("./pages/Meridian.tsx"));
const Admin = lazyWithRetry(() => import("./pages/Admin.tsx"));
const Auth = lazyWithRetry(() => import("./pages/Auth.tsx"));

if (typeof window !== "undefined") {
  window.addEventListener("vite:preloadError", () => {
    window.location.reload();
  });
}

const queryClient = new QueryClient();

const PageFallback = () => (
  <div className="flex min-h-[60vh] items-center justify-center pt-28">
    <div className="h-8 w-8 animate-spin rounded-full border-2 border-gold border-t-transparent" />
  </div>
);

const App = () => (
  <QueryClientProvider client={queryClient}>
    <LanguageProvider>
      <CurrencyProvider>
        <TooltipProvider>
          <Toaster />
          <Sonner />
          <BrowserRouter>
            <ScrollToTop />
            <Header />
            <main className="min-h-screen overflow-x-clip pb-16 md:pb-0">
              <ErrorBoundary>
                <Suspense fallback={<PageFallback />}>
                  <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/adventures" element={<Adventures />} />
                    <Route path="/adventures/:category" element={<AdventureCategory />} />
                    <Route path="/tours" element={<Tours />} />
                    <Route path="/tours/:slug" element={<TourDetail />} />
                    <Route path="/about" element={<About />} />
                    <Route path="/contact" element={<Contact />} />
                    <Route path="/book" element={<Book />} />
                    <Route path="/checklist" element={<Checklist />} />
                    <Route path="/meridian" element={<Meridian />} />
                    <Route path="/blog" element={<Blog />} />
                    <Route path="/blog/:slug" element={<BlogPost />} />
                    <Route path="/auth" element={<Auth />} />
                    <Route path="/admin" element={<Admin />} />
                    <Route path="*" element={<NotFound />} />
                  </Routes>
                </Suspense>
              </ErrorBoundary>
            </main>
            <Footer />
            <ConciergeChat />
            <MobileBookBar />
            <RegistrationModalController />
          </BrowserRouter>
        </TooltipProvider>
      </CurrencyProvider>
    </LanguageProvider>
  </QueryClientProvider>
);

export default App;
