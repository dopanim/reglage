import { MessageSquare, UserCheck, CalendarDays, BookOpen, Shield, Users } from "lucide-react";

const features = [
  {
    icon: MessageSquare,
    title: "Discussion forums",
    description: "Ask questions, share experiences, and get answers from the university community.",
    color: "bg-primary/10 text-primary",
  },
  {
    icon: UserCheck,
    title: "Mentorship program",
    description: "Connect with experienced students who can guide you through your academic journey.",
    color: "bg-secondary/20 text-secondary-foreground",
  },
  {
    icon: CalendarDays,
    title: "Events & activities",
    description: "Discover campus events, register, and never miss an opportunity.",
    color: "bg-accent/10 text-accent",
  },
  {
    icon: BookOpen,
    title: "Academic resources",
    description: "Access guides, tutorials, and resources to succeed throughout the year.",
    color: "bg-primary/10 text-primary",
  },
  {
    icon: Shield,
    title: "Moderated space",
    description: "A safe and supportive environment, supervised by dedicated moderators.",
    color: "bg-destructive/10 text-destructive",
  },
  {
    icon: Users,
    title: "Clubs & associations",
    description: "Join clubs, take part in activities, and grow your network.",
    color: "bg-accent/10 text-accent",
  },
];

const FeaturesSection = () => {
  return (
    <section className="py-20 lg:py-28 bg-background">
      <div className="container mx-auto px-4">
        {/* Section header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-secondary/10 text-secondary text-sm font-medium mb-4">
            Features
          </span>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
            Everything you need to succeed
          </h2>
          <p className="text-muted-foreground text-lg">
            A complete platform designed to support students at every step of their journey.
          </p>
        </div>

        {/* Features grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className="group p-8 rounded-2xl bg-card border border-border/50 hover:border-primary/30 hover:shadow-lg transition-all duration-300"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className={`inline-flex p-3 rounded-xl ${feature.color} mb-5`}>
                <feature.icon className="h-6 w-6" />
              </div>
              <h3 className="font-display text-xl font-semibold text-foreground mb-3 group-hover:text-primary transition-colors">
                {feature.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
