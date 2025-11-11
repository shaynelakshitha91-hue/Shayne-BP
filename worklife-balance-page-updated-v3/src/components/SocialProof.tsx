import { Progress } from "@/components/ui/progress";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";

export const SocialProof = () => {
  const ref = useScrollAnimation();
  return (
    <section ref={ref} className="bg-card py-12 opacity-0">
      <div className="container mx-auto px-4">
        <div className="max-w-2xl mx-auto text-center space-y-4">
          <p className="text-sm text-muted-foreground">
            Over 3,200 people applied this week.
          </p>
          <Progress value={67} className="h-2" />
        </div>
      </div>
    </section>
  );
};
