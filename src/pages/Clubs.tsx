import { useState } from "react";
import { Link } from "react-router-dom";
import { Users, ArrowRight, Search } from "lucide-react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";

const clubs = [
  {
    id: 1,
    name: "Robotics Club",
    description: "Design and program robots, and take part in competitions.",
    members: 45,
    category: "Tech",
    image: "🤖",
    isRecruiting: true,
  },
  {
    id: 2,
    name: "Theater Association",
    description: "Theater classes, improv sessions, and annual performances.",
    members: 32,
    category: "Culture",
    image: "🎭",
    isRecruiting: true,
  },
  {
    id: 3,
    name: "Photo Club",
    description: "Workshops, photo walks, and campus exhibitions.",
    members: 28,
    category: "Arts",
    image: "📷",
    isRecruiting: false,
  },
  {
    id: 4,
    name: "University Choir",
    description: "Weekly rehearsals and concerts during campus events.",
    members: 56,
    category: "Music",
    image: "🎵",
    isRecruiting: true,
  },
  {
    id: 5,
    name: "Entrepreneurship Club",
    description: "Build startup projects, get mentorship, and network.",
    members: 67,
    category: "Business",
    image: "💼",
    isRecruiting: true,
  },
  {
    id: 6,
    name: "Humanitarian Association",
    description: "Solidarity actions, fundraisers, and development projects.",
    members: 89,
    category: "Social",
    image: "❤️",
    isRecruiting: true,
  },
  {
    id: 7,
    name: "Debate Club",
    description: "Debates and preparation for public speaking competitions.",
    members: 23,
    category: "Culture",
    image: "🎤",
    isRecruiting: false,
  },
  {
    id: 8,
    name: "Video Games Club",
    description: "Esports tournaments, gaming sessions, and game development.",
    members: 78,
    category: "Gaming",
    image: "🎮",
    isRecruiting: true,
  },
  {
    id: 9,
    name: "Environment Club",
    description: "Eco-awareness, community gardens, and green actions.",
    members: 34,
    category: "Environment",
    image: "🌱",
    isRecruiting: true,
  },
];

const categoryColors: Record<string, string> = {
  "Tech": "bg-blue-100 text-blue-700",
  "Culture": "bg-purple-100 text-purple-700",
  "Arts": "bg-pink-100 text-pink-700",
  "Music": "bg-indigo-100 text-indigo-700",
  "Business": "bg-amber-100 text-amber-700",
  "Social": "bg-red-100 text-red-700",
  "Gaming": "bg-green-100 text-green-700",
  "Environment": "bg-emerald-100 text-emerald-700",
};

const Clubs = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const allCategories = ["All", ...new Set(clubs.map((c) => c.category))];

  const filteredClubs = clubs.filter((club) => {
    const matchesSearch = club.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      club.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === "All" || club.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />

      <main className="flex-1">
        {/* Page header */}
        <div className="bg-gradient-hero py-12 lg:py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl">
              <h1 className="font-display text-3xl md:text-4xl font-bold text-white mb-4">
                Clubs & Associations
              </h1>
              <p className="text-white/80 text-lg mb-8">
                Join a club and develop your passions within the university community.
              </p>

              {/* Search */}
              <div className="flex gap-3 max-w-2xl">
                <div className="relative flex-1">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                  <Input
                    type="text"
                    placeholder="Search a club..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-12 h-12 bg-white border-0 text-foreground"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="container mx-auto px-4 py-12">
          {/* Filter tabs */}
          <div className="flex gap-2 overflow-x-auto pb-4 mb-8">
            {allCategories.map((cat) => (
              <Button
                key={cat}
                variant={selectedCategory === cat ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedCategory(cat)}
                className={selectedCategory === cat ? "bg-primary" : ""}
              >
                {cat}
              </Button>
            ))}
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            <div className="bg-card p-6 rounded-xl border border-border/50 text-center">
              <span className="text-3xl font-bold text-primary">25+</span>
              <p className="text-sm text-muted-foreground mt-1">Active clubs</p>
            </div>
            <div className="bg-card p-6 rounded-xl border border-border/50 text-center">
              <span className="text-3xl font-bold text-accent">500+</span>
              <p className="text-sm text-muted-foreground mt-1">Members</p>
            </div>
            <div className="bg-card p-6 rounded-xl border border-border/50 text-center">
              <span className="text-3xl font-bold text-secondary">100+</span>
              <p className="text-sm text-muted-foreground mt-1">Events/year</p>
            </div>
            <div className="bg-card p-6 rounded-xl border border-border/50 text-center">
              <span className="text-3xl font-bold text-primary">15</span>
              <p className="text-sm text-muted-foreground mt-1">Recruiting</p>
            </div>
          </div>

          {/* Clubs grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredClubs.map((club) => (
              <div
                key={club.id}
                className="group bg-card rounded-2xl border border-border/50 overflow-hidden hover:border-primary/30 hover:shadow-lg transition-all"
              >
                {/* Club header */}
                <div className="h-28 bg-gradient-to-br from-primary/10 to-accent/10 flex items-center justify-center relative">
                  <span className="text-5xl">{club.image}</span>
                  {club.isRecruiting && (
                    <Badge className="absolute top-4 right-4 bg-accent text-accent-foreground">
                      Recruiting
                    </Badge>
                  )}
                </div>

                <div className="p-6">
                  <div className="flex items-center gap-2 mb-3">
                    <Badge className={categoryColors[club.category]}>
                      {club.category}
                    </Badge>
                  </div>

                  <h3 className="font-display text-lg font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
                    {club.name}
                  </h3>

                  <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
                    {club.description}
                  </p>

                  <div className="flex items-center justify-between pt-4 border-t border-border">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Users className="h-4 w-4" />
                      <span>{club.members} members</span>
                    </div>
                    <Button variant="ghost" size="sm" className="text-primary hover:bg-primary/10">
                      View more
                      <ArrowRight className="h-4 w-4 ml-1" />
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* CTA */}
          <div className="mt-12 text-center">
            <p className="text-muted-foreground mb-4">
              Want to create your own club?
            </p>
            <Link to="/clubs/proposer">
              <Button className="bg-primary text-primary-foreground hover:bg-navy-light">
                Propose a new club
              </Button>
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Clubs;
