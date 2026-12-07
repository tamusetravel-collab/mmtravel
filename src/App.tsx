import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "./pages/NotFound.tsx";
import Home from "./pages/Home.tsx";
import Tours from "./pages/Tours.tsx";
import Adventures from "./pages/Adventures.tsx";
import AdventureCategory from "./pages/AdventureCategory.tsx";
import TourDetail from "./pages/TourDetail.tsx";
import About from "./pages/About.tsx";
import Contact from "./pages/Contact.tsx";
import Book from "./pages/Book.tsx";
import Checklist from "./pages/Checklist.tsx";
import Meridian from "./pages/Meridian.tsx";
import Blog from "./pages/Blog.tsx";
import BlogPost from "./pages/BlogPost.tsx";
import Admin from "./pages/Admin.tsx";
import Auth from "./pages/Auth.tsx";
import { LanguageProvider } from "./i18n/LanguageProvider";
import { CurrencyProvider } from "./i18n/CurrencyProvider";
import { Header } from "./components/Header";
import { Footer } from "./components/Footer";
import { ConciergeChat } from "./components/ConciergeChat";
import { RegistrationModalController } from "./components/RegistrationModal";
import { ScrollToTop } from "./components/ScrollToTop";
import { FloatingRegister } from "./components/FloatingRegister";
import { MobileBookBar } from "./components/MobileBookBar";

const queryClient = new QueryClient();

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
          </main>
          <Footer />
          <ConciergeChat />
          <FloatingRegister />
          <MobileBookBar />
          <RegistrationModalController />
        </BrowserRouter>
      </TooltipProvider>
      </CurrencyProvider>
    </LanguageProvider>
  </QueryClientProvider>
);

export default App;
