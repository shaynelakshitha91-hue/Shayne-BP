import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";

export const FAQSection = () => {
  const ref = useScrollAnimation();
  const faqs = [
    {
      question: "What does a remote assistant do?",
      answer: "Remote assistants help with tasks like scheduling, email management, data entry, customer support, and other administrative duties. The specific role varies by team and company needs.",
    },
    {
      question: "Who is eligible to apply?",
      answer: "Eligibility varies by opportunity and may include factors like location, availability, and basic computer skills. Specific requirements are shared during the application process.",
    },
    {
      question: "How long does the application process take?",
      answer: "Most people complete the initial application in just a few minutes. Matching with opportunities typically happens within a few days, though timelines can vary based on current demand.",
    },
    {
      question: "Do I need prior experience?",
      answer: "Many remote assistant roles welcome beginners. While experience can be helpful, a willingness to learn and strong organizational skills are often more important.",
    },
    {
      question: "How flexible are the hours?",
      answer: "Flexibility varies by role. Many positions offer part-time schedules and the ability to work during hours that fit your lifestyle, though some may have specific availability requirements.",
    },
    {
      question: "What equipment do I need?",
      answer: "Most remote assistant roles require a computer with reliable internet access. Some positions may have additional requirements, which will be specified during the application process.",
    },
  ];

  return (
    <section ref={ref} className="py-16 md:py-24 bg-secondary opacity-0">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-foreground">
            Frequently Asked Questions
          </h2>
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="bg-card rounded-2xl px-6 border-none shadow-sm"
              >
                <AccordionTrigger className="text-left text-foreground hover:text-primary hover:no-underline">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
};
