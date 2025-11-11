import { Button } from "@/components/ui/button";
import heroImage from "@/assets/hero-workspace.jpg";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";

export const Hero = () => {
  const ref = useScrollAnimation();
  return (
    <section ref={ref} className="relative overflow-hidden opacity-0">
      <div className="container mx-auto px-4 py-12 md:py-20">
        <div className="grid md:grid-cols-2 gap-8 items-center max-w-6xl mx-auto">
          <div className="space-y-6 text-center md:text-left">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight text-foreground">
              Love staying organized? You'll love this remote assistant role.
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground">
              Flexible hours, real experience, and a supportive team.
            </p>
            <div className="mt-6 flex items-center justify-center md:justify-start space-x-3">
              <a href="https://uplevelrewarded.com/aff_c?offer_id=2899&aff_id=139288" target="_blank" rel="noopener noreferrer" className="px-6 py-3 rounded-2xl text-white font-medium shadow-lg" style={{ backgroundColor: "#00B8A9" }}>Start Now</a>
              <a href="https://uplevelrewarded.com/aff_c?offer_id=2899&aff_id=139288" target="_blank" rel="noopener noreferrer" className="px-6 py-3 rounded-2xl font-medium ring-1 ring-inset ring-gray-200">Learn More</a>
            </div>
            <div>
              <Button variant="cta" size="xl" className="w-full md:w-auto">
                Check Availability
              </Button>
            </div>
          </div>
          <div className="order-first md:order-last">
            <img
              src={heroImage}
              alt="Clean organized home workspace with laptop and coffee"
              className="rounded-2xl shadow-xl w-full h-auto object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
};
