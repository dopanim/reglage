import { useState } from "react";
import { Calendar, MapPin, Clock, Users, ChevronLeft, ChevronRight, Search } from "lucide-react";
import Header from "@/components/layout/Header";
import { Input } from "@/components/ui/input";
import Footer from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const events = [
  {
    id: 1,
    title: "Orientation Night 2024",
    description: "A welcome night for new students. Music, games, and networking!",
    date: "Jan 25, 2026",
    time: "19:00 - 23:00",
    location: "Main Auditorium",
    organizer: "BDE",
    attendees: 234,
    maxAttendees: 300,
    category: "Social",
    image: "🎉",
  },
  {
    id: 2,
    title: "Resume & Interview Workshop",
    description: "Get ready for your career with recruitment experts.",
    date: "Jan 28, 2026",
    time: "14:00 - 17:00",
    location: "Room B102",
    organizer: "Career Services",
    attendees: 45,
    maxAttendees: 50,
    category: "Career",
    image: "💼",
  },
  {
    id: 3,
    title: "Inter-Faculty Football Tournament",
    description: "Come support your faculty during the annual tournament!",
    date: "Feb 1, 2026",
    time: "10:00 - 18:00",
    location: "University Stadium",
    organizer: "University Sports",
    attendees: 156,
    maxAttendees: 500,
    category: "Sports",
    image: "⚽",
  },
  {
    id: 4,
    title: "Talk: AI in Education",
    description: "Discover how AI is transforming higher education.",
    date: "Feb 5, 2026",
    time: "15:00 - 17:00",
    location: "Computer Science Auditorium",
    organizer: "Computer Science Dept.",
    attendees: 89,
    maxAttendees: 150,
    category: "Academic",
    image: "🤖",
  },
  {
    id: 5,
    title: "Book Market",
    description: "Buy and sell textbooks at reduced prices.",
    date: "Feb 10, 2026",
    time: "09:00 - 16:00",
    location: "Main Hall",
    organizer: "Student Association",
    attendees: 67,
    maxAttendees: 200,
    category: "Misc",
    image: "📚",
  },
  {
    id: 6,
    title: "Social Innovation Hackathon",
    description: "48 hours to build tech solutions with social impact.",
    date: "Feb 15-16, 2026",
    time: "All weekend",
    location: "Fab Lab",
    organizer: "Robotics Club",
    attendees: 78,
    maxAttendees: 100,
    category: "Tech",
    image: "💡",
  },
];

const categoryColors: Record<string, string> = {
  "Social": "bg-pink-100 text-pink-700",
  "Career": "bg-blue-100 text-blue-700",
  "Sports": "bg-green-100 text-green-700",
  "Academic": "bg-purple-100 text-purple-700",
  "Misc": "bg-gray-100 text-gray-700",
  "Tech": "bg-orange-100 text-orange-700",
};

const Evenements = () => {
  const [selectedFilter, setSelectedFilter] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredEvents = events.filter((event) => {
    const matchesFilter = selectedFilter === "All" || event.category === selectedFilter;
    const matchesSearch = 
      event.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      event.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      event.organizer.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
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
                Campus Events
              </h1>
              <p className="text-white/80 text-lg mb-6">
                Discover upcoming activities, talks, and events on campus.
              </p>
              {/* Search */}
              <div className="relative max-w-md">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input
                  type="text"
                  placeholder="Search events..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-12 h-12 bg-white border-0 text-foreground"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="container mx-auto px-4 py-8">
          {/* Calendar navigation */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
            <div className="flex items-center gap-4">
              <Button variant="outline" size="icon">
                <ChevronLeft className="h-4 w-4" />
              </Button>
              <h2 className="font-display text-xl font-semibold">January - February 2026</h2>
              <Button variant="outline" size="icon">
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm">
                <Calendar className="h-4 w-4 mr-2" />
                Calendar view
              </Button>
            </div>
          </div>

          {/* Filter tabs */}
          <div className="flex gap-2 overflow-x-auto pb-4 mb-8">
            {['All', 'Social', 'Career', 'Sports', 'Academic', 'Tech'].map((filter) => (
              <Button
                key={filter}
                variant={selectedFilter === filter ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedFilter(filter)}
                className={selectedFilter === filter ? "bg-primary" : ""}
              >
                {filter}
              </Button>
            ))}
          </div>

          {/* Events grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredEvents.map((event) => (
              <div
                key={event.id}
                className="group bg-card rounded-2xl border border-border/50 overflow-hidden hover:border-primary/30 hover:shadow-lg transition-all"
              >
                {/* Event header with emoji */}
                <div className="h-32 bg-gradient-to-br from-primary/10 to-accent/10 flex items-center justify-center">
                  <span className="text-6xl">{event.image}</span>
                </div>

                <div className="p-6">
                  <div className="flex items-center gap-2 mb-3">
                    <Badge className={categoryColors[event.category]}>
                      {event.category}
                    </Badge>
                    <span className="text-sm text-muted-foreground">{event.organizer}</span>
                  </div>

                  <h3 className="font-display text-lg font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
                    {event.title}
                  </h3>

                  <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
                    {event.description}
                  </p>

                  <div className="space-y-2 text-sm text-muted-foreground mb-4">
                    <div className="flex items-center gap-2">
                      <Calendar className="h-4 w-4 text-primary" />
                      {event.date}
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="h-4 w-4 text-primary" />
                      {event.time}
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="h-4 w-4 text-primary" />
                      {event.location}
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t border-border">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Users className="h-4 w-4" />
                      <span>
                        <span className="font-medium text-foreground">{event.attendees}</span>
                        /{event.maxAttendees} attending
                      </span>
                    </div>
                    <Button size="sm" className="bg-primary text-primary-foreground hover:bg-navy-light">
                      Register
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Evenements;
