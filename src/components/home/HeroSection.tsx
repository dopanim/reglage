import { Link } from "react-router-dom";
import { ArrowRight, Users, MessageCircle, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";

const HeroSection = () => {
  return (
    <section className="relative overflow-hidden bg-gradient-hero py-20 lg:py-32">
      {/* Background decorations */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-1/2 -right-1/4 w-96 h-96 bg-secondary/20 rounded-full blur-3xl animate-pulse-slow" />
        <div className="absolute -bottom-1/4 -left-1/4 w-80 h-80 bg-accent/20 rounded-full blur-3xl animate-pulse-slow" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary/20 border border-secondary/30 text-secondary mb-8 animate-fade-in">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-secondary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-secondary"></span>
            </span>
            <span className="text-sm font-medium">New community platform</span>
          </div>

          {/* Main heading */}
          <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6 animate-fade-in" style={{ animationDelay: "0.1s" }}>
            Welcome to{" "}
            <span className="text-gradient-gold">University Forum</span>
          </h1>

          {/* Subtitle */}
          <p className="text-lg md:text-xl text-white/80 max-w-2xl mx-auto mb-10 animate-fade-in" style={{ animationDelay: "0.2s" }}>
            The platform that connects students, supports new arrivals, and builds a strong university community.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 justify-center items-stretch mb-16 animate-fade-in" style={{ animationDelay: "0.3s" }}>
            <Link to="/inscription" className="w-full sm:w-auto">
              <Button
                size="lg"
                className="w-full sm:w-auto min-w-[220px] h-12 rounded-full bg-secondary text-secondary-foreground hover:bg-gold-light shadow-gold text-base px-10"
              >
                Join the community
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Link to="/forum" className="w-full sm:w-auto">
              <Button
                size="lg"
                variant="outline"
                className="w-full sm:w-auto min-w-[220px] h-12 rounded-full bg-transparent border-white/70 text-white hover:bg-white/10 hover:text-white text-base px-10"
              >
                Explore the forum
              </Button>
            </Link>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-3xl mx-auto animate-fade-in" style={{ animationDelay: "0.4s" }}>
            <div className="flex flex-col items-center p-6 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/10">
              <Users className="h-8 w-8 text-secondary mb-3" />
              <span className="text-3xl font-bold text-white">2,500+</span>
              <span className="text-sm text-white/70">Active students</span>
            </div>
            <div className="flex flex-col items-center p-6 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/10">
              <MessageCircle className="h-8 w-8 text-secondary mb-3" />
              <span className="text-3xl font-bold text-white">15,000+</span>
              <span className="text-sm text-white/70">Discussions</span>
            </div>
            <div className="flex flex-col items-center p-6 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/10">
              <Calendar className="h-8 w-8 text-secondary mb-3" />
              <span className="text-3xl font-bold text-white">50+</span>
              <span className="text-sm text-white/70">Clubs & events</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
