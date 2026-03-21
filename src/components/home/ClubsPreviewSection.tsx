import { Link } from "react-router-dom";
import { ArrowRight, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const clubs = [
  {
    id: 1,
    name: "Robotics Club",
    members: 45,
    category: "Tech",
    image: "🤖",
    isRecruiting: true,
  },
  {
    id: 2,
    name: "Theater Association",
    members: 32,
    category: "Culture",
    image: "🎭",
    isRecruiting: true,
  },
  {
    id: 3,
    name: "University Choir",
    members: 56,
    category: "Music",
    image: "🎵",
    isRecruiting: true,
  },
  {
    id: 4,
    name: "Entrepreneurship Club",
    members: 67,
    category: "Business",
    image: "💼",
    isRecruiting: true,
  },
  {
    id: 5,
    name: "Humanitarian Association",
    members: 89,
    category: "Social",
    image: "❤️",
    isRecruiting: true,
  },
  {
    id: 6,
    name: "Environment Club",
    members: 34,
    category: "Environment",
    image: "🌱",
    isRecruiting: true,
  },
];

const categoryColors: Record<string, string> = {
  Tech: "bg-blue-100 text-blue-700",
  Culture: "bg-purple-100 text-purple-700",
  Arts: "bg-pink-100 text-pink-700",
  Music: "bg-indigo-100 text-indigo-700",
  Business: "bg-amber-100 text-amber-700",
  Social: "bg-red-100 text-red-700",
  Gaming: "bg-green-100 text-green-700",
  Environment: "bg-emerald-100 text-emerald-700",
};

const ClubsPreviewSection = () => {
  return (
    <section className="py-16 lg:py-20 bg-gradient-hero">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10">
          <div>
            <span className="inline-block px-4 py-1.5 rounded-full bg-white/10 text-white text-sm font-medium mb-4">
              Clubs
            </span>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-white">Join a club</h2>
            <p className="mt-3 text-white/80 text-lg max-w-2xl">
              Find a student organization that matches your interests and enjoy campus life.
            </p>
          </div>
          <Link to="/clubs">
            <Button variant="outline" className="border-white/30 text-white hover:bg-white/10">
              View all clubs
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {clubs.map((club) => (
            <div
              key={club.id}
              className="rounded-2xl bg-white/10 backdrop-blur-sm border border-white/10 hover:border-white/20 transition-colors"
            >
              <div className="p-6">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="h-12 w-12 rounded-2xl bg-white/10 flex items-center justify-center">
                      <span className="text-2xl">{club.image}</span>
                    </div>
                    <div>
                      <p className="font-display text-lg font-semibold text-white leading-tight">{club.name}</p>
                      <div className="mt-1 flex items-center gap-2 text-sm text-white/70">
                        <Users className="h-4 w-4" />
                        <span>{club.members} members</span>
                      </div>
                    </div>
                  </div>

                  {club.isRecruiting ? (
                    <Badge className="bg-accent text-accent-foreground">Recruiting</Badge>
                  ) : null}
                </div>

                <div className="mt-4">
                  <Badge className={categoryColors[club.category] ?? "bg-muted text-muted-foreground"}>{club.category}</Badge>
                </div>

                <div className="mt-6 flex justify-end">
                  <Link to="/clubs">
                    <Button variant="ghost" size="sm" className="text-white hover:bg-white/10">
                      View
                      <ArrowRight className="h-4 w-4 ml-1" />
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ClubsPreviewSection;
