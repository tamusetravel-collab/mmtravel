import { lazy, Suspense } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Home from "./pages/Home.tsx";
import { LanguageProvider } from "./i18n/LanguageProvider";
import { CurrencyProvider } from "./i18n/CurrencyProvider";
import { Header } from "./components/Header";
import { Footer } from "./components/Footer";
import { ConciergeChat } from "./components/ConciergeChat";
import { RegistrationModalController } from "./components/RegistrationModal";
import { ScrollToTop } from "./components/ScrollToTop";
import { MobileBookBar } from "./components/MobileBookBar";

const Tours = lazy(() => import("./pages/Tours.tsx"));
const Adventures = lazy(() => import("./pages/Adventures.tsx"));
const AdventureCategory = lazy(() => import("./pages/AdventureCategory.tsx"));
const TourDetail = lazy(() => import("./pages/TourDetail.tsx"));
const About = lazy(() => import("./pages/About.tsx"));
const Contact = lazy(() => import("./pages/Contact.tsx"));
const Book = lazy(() => import("./pages/Book.tsx"));
const Checklist = lazy(() => import("./pages/Checklist.tsx"));
const Meridian = lazy(() => import("./pages/Meridian.tsx"));
const Blog = lazy(() => import("./pages/Blog.tsx"));
const BlogPost = lazy(() => import("./pages/BlogPost.tsx"));
const Admin = lazy(() => import("./pages/Admin.tsx"));
const Auth = lazy(() => import("./pages/Auth.tsx"));
const NotFound = lazy(() => import("./pages/NotFound.tsx"));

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
