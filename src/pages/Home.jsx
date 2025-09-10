import React from "react";
import Hero from "../components/Hero.jsx";
import Features from "../components/Features.jsx";
import Testimonials from "../components/Testimonials.jsx";
import LimitedOffer from "../components/LimitedOffer.jsx";
import CTABanner from "../components/CTABanner.jsx";
import FAQ from "../components/FAQ.jsx";

export default function Home() {
  return (
    <main className="flex-1">
      <Hero />
      <section className="py-8 bg-white text-center">
        <div className="container-narrow">
          <img src="./images/logos112.jpg" className="w-full max-w-[1237px] mx-auto" alt="Partner Logos" />
        </div>
      </section>
      <Features />
      <Testimonials />
      <LimitedOffer />
      <section className="py-8" />
      <FAQ />
      <CTABanner />
    </main>
  );
}
