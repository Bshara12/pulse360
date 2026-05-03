import Navigation from "./components/layout/Navigation";
import ArticlesSection from "./components/sections/ArticlesSection";
import CategoriesSection from "./components/sections/CategoriesSection";
import CTASection from "./components/sections/CTASection";
import FeaturesSection from "./components/sections/FeaturesSection";
import Footer from "./components/sections/Footer";
import HeroSection from "./components/sections/HeroSection";
import TrendingSection from "./components/sections/TrendingSection";

export default function Home() {
  return (
    <div className="bg-black text-white">
      <Navigation />
      <HeroSection />
      <FeaturesSection />
      <ArticlesSection />
      <TrendingSection />
      <CategoriesSection />
      <CTASection />
      <Footer />
    </div>
  );
}
