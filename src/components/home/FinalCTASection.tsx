import { Link } from "react-router-dom";
import { CheckCircle2, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const items = [
  "Access to forum discussions and categories",
  "Campus events and upcoming activities",
  "Clubs & associations to grow your passions",
  "Mentorship and community support",
];

const FinalCTASection = () => {
  return (
    <section className="py-16 lg:py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="rounded-3xl bg-muted/30 border border-border/50 p-8 lg:p-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12 items-start">
            <div>
              <span className="inline-block px-4 py-1.5 rounded-full bg-secondary/10 text-secondary text-sm font-medium mb-4">
                Community
              </span>
              <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground leading-tight">
                Ready to join the community?
              </h2>
              <p className="mt-4 text-muted-foreground text-lg max-w-xl">
                Create your account and start connecting with students, mentors, and clubs.
              </p>

              <div className="mt-7 flex flex-col sm:flex-row gap-3">
                <Link to="/inscription">
                  <Button className="bg-primary text-primary-foreground hover:bg-navy-light">
                    Create my account
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
                <Link to="/connexion">
                  <Button variant="outline" className="border-primary text-primary hover:bg-primary hover:text-primary-foreground">
                    I already have an account
                  </Button>
                </Link>
              </div>
            </div>

            <div className="rounded-2xl bg-card border border-border/50 p-6 lg:p-7">
              <p className="font-display text-lg font-semibold text-foreground">What you get</p>
              <div className="mt-4 space-y-3">
                {items.map((text) => (
                  <div key={text} className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-accent mt-0.5" />
                    <p className="text-muted-foreground">{text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FinalCTASection;
