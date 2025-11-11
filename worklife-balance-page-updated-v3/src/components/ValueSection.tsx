import { Home, TrendingUp, Heart } from "lucide-react";
import { Card } from "@/components/ui/card";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";

export const ValueSection = () => {
  const ref = useScrollAnimation();
  const benefits = [
    {
      icon: Home,
      text: "Balance home life + income",
    },
    {
      icon: TrendingUp,
      text: "Learn new digital skills",
    },
    {
      icon: Heart,
      text: "Stay productive without burnout",
    },
  ];

  return (
    <section ref={ref} className="py-16 md:py-24 opacity-0">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-foreground">
            Why people are loving remote assistant roles
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {benefits.map((benefit, index) => {
              const Icon = benefit.icon;
              return (
                <Card
                  key={index}
                  className="p-8 text-center space-y-4 shadow-md hover:shadow-lg transition-shadow"
                >
                  <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary/10">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                  <p className="text-base font-medium text-foreground">
                    {benefit.text}
                  </p>
                </Card>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
