import React from "react";
import Header from "../components/Header";
import Hero from "../components/Hero";
import StatsSection from "../components/StatsSection";
import FeaturesSection from "../components/FeaturesSection";
import AISearchSection from "../components/AISearchSection";
import ProductsSection from "../components/ProductsSection";
import HowItWorksSection from "../components/HowItWorksSection";
import CTASection from "../components/CTASection";
import Footer from "../components/Footer";

const HomePage: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#002D62] text-white overflow-x-hidden">
      <Header />
      <main>
        <Hero />
        <StatsSection />
        <FeaturesSection />
        <AISearchSection />
        <ProductsSection />
        <HowItWorksSection />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
};

export default HomePage;
