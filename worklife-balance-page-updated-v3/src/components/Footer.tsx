export const Footer = () => {
  return (
    <footer className="bg-card py-8 border-t border-border">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center space-y-4">
          <p className="text-xs text-muted-foreground leading-relaxed">This page is promotional and is not an employment agency or a job listing. Participation is subject to eligibility and the offer provider's terms; completion of certain steps may be required to qualify.</p>
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};
