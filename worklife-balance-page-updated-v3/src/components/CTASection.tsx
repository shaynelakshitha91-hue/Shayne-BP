
import React from "react";

export const CTASection = () => {
  const trackingUrl = "https://uplevelrewarded.com/aff_c?offer_id=2899&aff_id=139288";
  return (
    <section className="bg-transparent py-12">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-2xl md:text-3xl font-semibold mb-4">Get Matched in Minutes</h2>
        <p className="text-muted-foreground mb-6">Quick, simple, and designed for flexible schedules.</p>
        <a
          href={trackingUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block px-8 py-4 rounded-2xl text-white font-medium shadow-lg"
          style={{ backgroundColor: "#00B8A9" }}
        >
          Start Now
        </a>
      </div>
    </section>
  );
};

export default CTASection;
