import { useState } from "react";
import { Link } from "react-router-dom";
import { Star, MessageCircle, Award, Search, GraduationCap } from "lucide-react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";

 const mentors = [
  {
    id: 1,
    name: "Dr. Amina Tchatchoua",
    avatar: "AT",
    faculty: "Computer Science",
    specialty: "Web Development, Python",
    rating: 4.9,
    reviews: 67,
    answeredQuestions: 234,
    experience: "5 years",
    bio: "Passionate about tech and supporting new students. Available for programming mentorship.",
    isTopMentor: true,
    isAvailable: true,
  },
  {
    id: 2,
    name: "Jean-Paul Nkengne",
    avatar: "JN",
    faculty: "Economics",
    specialty: "Finance, Accounting",
    rating: 4.8,
    reviews: 45,
    answeredQuestions: 156,
    experience: "4 years",
    bio: "Former top student. I help you navigate economics studies and prepare for your career.",
    isTopMentor: true,
    isAvailable: true,
  },
  {
    id: 3,
    name: "Marie-Claire Biya",
    avatar: "MB",
    faculty: "Medicine",
    specialty: "Exam prep, Study methods",
    rating: 4.7,
    reviews: 89,
    answeredQuestions: 312,
    experience: "6 years",
    bio: "Medical resident. I share study methods and advice to help you succeed.",
    isTopMentor: false,
    isAvailable: false,
  },
  {
    id: 4,
    name: "Emmanuel Fotso",
    avatar: "EF",
    faculty: "Law",
    specialty: "Civil law, Legal methodology",
    rating: 4.6,
    reviews: 34,
    answeredQuestions: 98,
    experience: "3 years",
    bio: "PhD candidate in law. I help you understand core subjects and improve your approach.",
    isTopMentor: false,
    isAvailable: true,
  },
  {
    id: 5,
    name: "Sophie Ngando",
    avatar: "SN",
    faculty: "Humanities",
    specialty: "Languages, Academic writing",
    rating: 4.9,
    reviews: 56,
    answeredQuestions: 187,
    experience: "4 years",
    bio: "Literature lecturer. I help you improve your written and oral communication.",
    isTopMentor: true,
    isAvailable: true,
  },
  {
    id: 6,
    name: "Pierre Kamga",
    avatar: "PK",
    faculty: "Civil Engineering",
    specialty: "Mathematics, Physics",
    rating: 4.5,
    reviews: 28,
    answeredQuestions: 76,
    experience: "2 years",
    bio: "Engineering student passionate about teaching STEM subjects.",
    isTopMentor: false,
    isAvailable: true,
  },
];

const Mentors = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedFaculty, setSelectedFaculty] = useState("All");

  const allFaculties = ["All", ...new Set(mentors.map((m) => m.faculty))];

  const filteredMentors = mentors.filter((mentor) => {
    const matchesSearch =
      mentor.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      mentor.specialty.toLowerCase().includes(searchQuery.toLowerCase()) ||
      mentor.faculty.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFaculty = selectedFaculty === "All" || mentor.faculty === selectedFaculty;
    return matchesSearch && matchesFaculty;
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
                Mentorship Program
              </h1>
              <p className="text-white/80 text-lg mb-8">
                Connect with experienced students who can guide you through your academic journey.
              </p>

              {/* Search */}
              <div className="flex gap-3">
                <div className="relative flex-1">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                  <Input
                    type="text"
                    placeholder="Search by name, faculty, or specialty..."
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
            {allFaculties.map((fac) => (
              <Button
                key={fac}
                variant={selectedFaculty === fac ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedFaculty(fac)}
                className={selectedFaculty === fac ? "bg-primary" : ""}
              >
                {fac}
              </Button>
            ))}
          </div>

          {/* How it works */}
          <div className="bg-card rounded-2xl border border-border/50 p-8 mb-12">
            <h2 className="font-display text-xl font-semibold text-center mb-8">
              How does mentorship work?
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="w-12 h-12 rounded-full bg-primary/10 text-primary flex items-center justify-center mx-auto mb-4">
                  <span className="font-bold">1</span>
                </div>
                <h3 className="font-semibold mb-2">Find a mentor</h3>
                <p className="text-sm text-muted-foreground">
                  Browse profiles and find a mentor in your field.
                </p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 rounded-full bg-secondary/20 text-secondary-foreground flex items-center justify-center mx-auto mb-4">
                  <span className="font-bold">2</span>
                </div>
                <h3 className="font-semibold mb-2">Reach out</h3>
                <p className="text-sm text-muted-foreground">
                  Send a message to introduce yourself and ask questions.
                </p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 rounded-full bg-accent/10 text-accent flex items-center justify-center mx-auto mb-4">
                  <span className="font-bold">3</span>
                </div>
                <h3 className="font-semibold mb-2">Grow together</h3>
                <p className="text-sm text-muted-foreground">
                  Get personalized advice and track your progress.
                </p>
              </div>
            </div>
          </div>

          {/* Mentors grid */}
          <h2 className="font-display text-2xl font-semibold mb-6">Our mentors</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredMentors.map((mentor) => (
              <div
                key={mentor.id}
                className="group bg-card rounded-2xl border border-border/50 p-6 hover:border-primary/30 hover:shadow-lg transition-all"
              >
                {/* Header */}
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 rounded-full bg-primary flex items-center justify-center text-primary-foreground font-bold text-lg">
                      {mentor.avatar}
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors">
                        {mentor.name}
                      </h3>
                      <p className="text-sm text-muted-foreground">{mentor.faculty}</p>
                    </div>
                  </div>
                  {mentor.isTopMentor && (
                    <Badge className="bg-secondary/20 text-secondary-foreground">
                      <Award className="h-3 w-3 mr-1" />
                      Top
                    </Badge>
                  )}
                </div>

                {/* Specialty */}
                <div className="flex items-center gap-2 mb-3">
                  <GraduationCap className="h-4 w-4 text-primary" />
                  <span className="text-sm text-muted-foreground">{mentor.specialty}</span>
                </div>

                {/* Bio */}
                <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                  {mentor.bio}
                </p>

                {/* Stats */}
                <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
                  <div className="flex items-center gap-1">
                    <Star className="h-4 w-4 text-secondary fill-secondary" />
                    <span className="font-medium text-foreground">{mentor.rating}</span>
                    <span>({mentor.reviews})</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <MessageCircle className="h-4 w-4" />
                    <span>{mentor.answeredQuestions} answers</span>
                  </div>
                </div>

                {/* Action */}
                <div className="pt-4 border-t border-border flex items-center justify-between">
                  <Badge
                    variant={mentor.isAvailable ? "default" : "secondary"}
                    className={mentor.isAvailable ? "bg-accent text-accent-foreground" : ""}
                  >
                    {mentor.isAvailable ? "Available" : "Unavailable"}
                  </Badge>
                  <Button
                    size="sm"
                    disabled={!mentor.isAvailable}
                    className="bg-primary text-primary-foreground hover:bg-navy-light"
                  >
                    <MessageCircle className="h-4 w-4 mr-2" />
                    Contact
                  </Button>
                </div>
              </div>
            ))}
          </div>

          {/* Become a mentor CTA */}
          <div className="mt-12 text-center bg-primary/5 rounded-2xl p-8">
            <h3 className="font-display text-xl font-semibold mb-2">
              Are you an experienced student?
            </h3>
            <p className="text-muted-foreground mb-6">
              Share your experience and help new students settle in successfully.
            </p>
            <Link to="/mentors/devenir">
              <Button className="bg-primary text-primary-foreground hover:bg-navy-light">
                Become a mentor
              </Button>
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Mentors;
