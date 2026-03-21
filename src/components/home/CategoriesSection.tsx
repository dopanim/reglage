import { Link } from "react-router-dom";
import { GraduationCap, Home, Building2, Users2, Megaphone, HelpCircle, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const categories = [
  {
    icon: GraduationCap,
    title: "Academic",
    description: "Courses, exams, projects, and learning resources",
    count: 234,
    color: "from-primary to-navy-light",
  },
  {
    icon: Home,
    title: "Campus life",
    description: "Housing, dining, and everyday life on campus",
    count: 156,
    color: "from-accent to-forest-light",
  },
  {
    icon: Building2,
    title: "Administration",
    description: "Registration, scholarships, and administrative procedures",
    count: 89,
    color: "from-secondary to-gold-light",
  },
  {
    icon: Users2,
    title: "Clubs & Associations",
    description: "Student organizations and extracurricular activities",
    count: 67,
    color: "from-accent to-primary",
  },
  {
    icon: Megaphone,
    title: "Classifieds",
    description: "Offers, requests, and opportunities",
    count: 112,
    color: "from-primary to-accent",
  },
  {
    icon: HelpCircle,
    title: "New students",
    description: "A dedicated space for newcomers",
    count: 203,
    color: "from-secondary to-accent",
  },
];

const CategoriesSection = () => {
  return (
    <section className="py-16 lg:py-20 bg-background">
      <div className="container mx-auto px-4">
        {/* Section header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
            Categories
          </span>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground">
            Explore categories
          </h2>
          <p className="mt-3 text-muted-foreground text-lg">
            Quickly find the right place to ask questions and share experiences.
          </p>

          <div className="mt-6 flex justify-center">
            <Link to="/forum">
              <Button variant="outline" className="border-primary text-primary hover:bg-primary hover:text-primary-foreground">
                Browse the forum
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>

        {/* Categories grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((category) => (
            <Link
              key={category.title}
              to={`/forum?category=${category.title.toLowerCase()}`}
              className="group relative overflow-hidden rounded-2xl bg-card p-6 border border-border/50 hover:border-transparent hover:shadow-xl transition-all duration-300"
            >
              {/* Gradient overlay on hover */}
              <div className={`absolute inset-0 bg-gradient-to-br ${category.color} opacity-0 group-hover:opacity-5 transition-opacity duration-300`} />
              
              <div className="relative z-10">
                <div className={`inline-flex p-3 rounded-xl bg-gradient-to-br ${category.color} text-white mb-4`}>
                  <category.icon className="h-6 w-6" />
                </div>
                
                <h3 className="font-display text-lg font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
                  {category.title}
                </h3>
                
                <p className="text-muted-foreground text-sm mb-4">
                  {category.description}
                </p>
                
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">
                    <span className="font-semibold text-foreground">{category.count}</span> discussions
                  </span>
                  <ArrowRight className="h-4 w-4 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CategoriesSection;
