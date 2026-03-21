import { Link } from "react-router-dom";
import { Calendar, Clock, MapPin, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const events = [
  {
    id: 1,
    title: "Orientation Night 2024",
    date: "Jan 25, 2026",
    time: "19:00 - 23:00",
    location: "Main Auditorium",
    category: "Social",
    image: "🎉",
  },
  {
    id: 2,
    title: "Resume & Interview Workshop",
    date: "Jan 28, 2026",
    time: "14:00 - 17:00",
    location: "Room B102",
    category: "Career",
    image: "💼",
  },
  {
    id: 3,
    title: "Talk: AI in Education",
    date: "Feb 5, 2026",
    time: "15:00 - 17:00",
    location: "Computer Science Auditorium",
    category: "Academic",
    image: "🤖",
  },
];

const categoryColors: Record<string, string> = {
  Social: "bg-pink-100 text-pink-700",
  Career: "bg-blue-100 text-blue-700",
  Sports: "bg-green-100 text-green-700",
  Academic: "bg-purple-100 text-purple-700",
  Misc: "bg-gray-100 text-gray-700",
  Tech: "bg-orange-100 text-orange-700",
};

const EventsPreviewSection = () => {
  return (
    <section className="py-16 lg:py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10">
          <div>
            <span className="inline-block px-4 py-1.5 rounded-full bg-secondary/10 text-secondary text-sm font-medium mb-4">
              Events
            </span>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground">Don't miss out</h2>
            <p className="mt-3 text-muted-foreground text-lg max-w-2xl">
              Discover upcoming events and take part in campus life.
            </p>
          </div>
          <Link to="/evenements">
            <Button variant="outline" className="border-primary text-primary hover:bg-primary hover:text-primary-foreground">
              View all events
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {events.map((event) => (
            <div
              key={event.id}
              className="group bg-card rounded-2xl border border-border/50 overflow-hidden hover:border-primary/30 hover:shadow-lg transition-all"
            >
              <div className="h-40 bg-gradient-to-br from-primary/10 to-accent/10 flex items-center justify-center">
                <span className="text-6xl">{event.image}</span>
              </div>
              <div className="p-6">
                <div className="flex items-center gap-2 mb-3">
                  <Badge className={categoryColors[event.category] ?? "bg-muted text-muted-foreground"}>{event.category}</Badge>
                </div>

                <h3 className="font-display text-lg font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
                  {event.title}
                </h3>

                <div className="space-y-2 text-sm text-muted-foreground">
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

                <div className="pt-5 mt-5 border-t border-border flex justify-end">
                  <Link to="/evenements">
                    <Button variant="ghost" size="sm" className="text-primary hover:bg-primary/10">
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

export default EventsPreviewSection;
