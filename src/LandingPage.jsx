
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import HowItWorksStepper from './components/HowItWorksStepper';
import BondsCarousel from './components/BondsCarousel';
import ComparisonTable from './components/ComparisonTable';
import UserReviews from './components/UserReviews';
import FAQSection from './components/FAQSection';
import Footer from './components/Footer';
import Calculator from './components/Calculator';

const LandingPage = () => {
  return (
    <div className="min-h-screen bg-gray-50 font-sans antialiased">
      <Header />

      <main>
        <HeroSection />
        <Calculator />
        <HowItWorksStepper />
        <BondsCarousel />
        <ComparisonTable />
        <UserReviews />
        <FAQSection />
       
      </main>

      <Footer />
    </div>
  );
};

export default LandingPage;
