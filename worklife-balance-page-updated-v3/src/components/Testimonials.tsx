
import React from "react";

const testimonials = [
  {
    name: "Aisha",
    location: "Colombo",
    text: "Easy to start and fits around my family — actually flexible like they said.",
  },
  {
    name: "Marcus",
    location: "Lagos",
    text: "Tasks are straightforward and the support team answers quickly. I gained skills I use daily.",
  },
  {
    name: "Priya",
    location: "Mumbai",
    text: "No long interviews. I set my hours and got results that matched my availability.",
  },
  {
    name: "Diego",
    location: "São Paulo",
    text: "Started part-time and learned useful digital tools — genuinely useful side work.",
  },
];

export const Testimonials = () => {
  return (
    <section className="py-8">
      <div className="container mx-auto px-4 max-w-3xl">
        <h3 className="text-xl font-semibold text-center mb-6">What people are saying</h3>
        <div className="grid gap-4 md:grid-cols-2">
          {testimonials.map((t, i) => (
            <div key={i} className="p-4 rounded-xl shadow-sm bg-card">
              <p className="text-base leading-relaxed">“{t.text}”</p>
              <p className="text-sm text-muted-foreground mt-2">— {t.name}, {t.location}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
