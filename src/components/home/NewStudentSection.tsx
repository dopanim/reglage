import { Link } from "react-router-dom";
import { ArrowRight, BookOpen, GraduationCap, MessageCircle, Users } from "lucide-react";
import { Button } from "@/components/ui/button";

 const NewStudentSection = () => {
  return (
    <section className="py-16 lg:py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12 items-start">
          <div>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground leading-tight">
              <span className="text-secondary">New here?</span>
              <br />
              We're here for you
            </h2>

            <p className="mt-4 text-muted-foreground text-lg max-w-xl">
              Find the essentials fast, ask questions, and connect with the community.
            </p>

            <div className="mt-6 flex flex-col sm:flex-row gap-3">
              <Link to="/inscription">
                <Button className="bg-primary text-primary-foreground hover:bg-navy-light">
                  Get started
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
              <Link to="/forum">
                <Button variant="outline" className="border-primary text-primary hover:bg-primary hover:text-primary-foreground">
                  Explore the forum
                </Button>
              </Link>
            </div>

            <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="rounded-2xl bg-card border border-border/50 p-5">
                <div className="flex items-start gap-3">
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <GraduationCap className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-medium text-foreground">Orientation</p>
                    <p className="text-sm text-muted-foreground mt-1">
                      Key steps to start the year the right way.
                    </p>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl bg-card border border-border/50 p-5">
                <div className="flex items-start gap-3">
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-secondary/20 text-secondary-foreground">
                    <BookOpen className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-medium text-foreground">Resources</p>
                    <p className="text-sm text-muted-foreground mt-1">
                      Guides, methods, templates, and tips.
                    </p>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl bg-card border border-border/50 p-5">
                <div className="flex items-start gap-3">
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-accent/10 text-accent">
                    <Users className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-medium text-foreground">Community</p>
                    <p className="text-sm text-muted-foreground mt-1">
                      Meet students and mentors.
                    </p>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl bg-card border border-border/50 p-5">
                <div className="flex items-start gap-3">
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <MessageCircle className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-medium text-foreground">Q&A</p>
                    <p className="text-sm text-muted-foreground mt-1">
                      Ask questions and get help.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-3xl bg-card border border-border/50 p-6 lg:p-8 shadow-sm">
            <div className="flex items-start gap-4">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-secondary/20 text-secondary-foreground">
                <GraduationCap className="h-6 w-6" />
              </div>
              <div>
                <p className="font-display text-xl font-semibold text-foreground">Welcome pack</p>
                <p className="mt-2 text-muted-foreground">
                  Useful links, key contacts, admin steps, and best practices.
                </p>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="rounded-2xl bg-muted/40 p-5">
                <p className="font-medium text-foreground">Admin steps</p>
                <p className="text-sm text-muted-foreground mt-1">Registration, scholarships, documents.</p>
              </div>
              <div className="rounded-2xl bg-muted/40 p-5">
                <p className="font-medium text-foreground">Practical life</p>
                <p className="text-sm text-muted-foreground mt-1">Housing, dining, transportation.</p>
              </div>
            </div>

            <div className="mt-6 flex justify-end">
              <Link to="/forum?category=new%20students">
                <Button variant="ghost" className="text-primary hover:bg-primary/10">
                  Explore the new students space
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default NewStudentSection;
