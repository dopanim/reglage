import { useEffect, useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { Search, Filter, MessageCircle, ThumbsUp, Eye, Clock, User, ChevronRight, Plus } from "lucide-react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";

const categories = [
  { name: "All", count: 861 },
  { name: "Academic", count: 234 },
  { name: "Campus life", count: 156 },
  { name: "Administration", count: 89 },
  { name: "Clubs", count: 67 },
  { name: "Classifieds", count: 112 },
  { name: "New students", count: 203 },
];

const threads = [
  {
    id: 1,
    title: "How do I register for retake exams?",
    author: "Marie K.",
    avatar: "MK",
    category: "Administration",
    replies: 12,
    views: 234,
    likes: 8,
    lastActivity: "2 hours ago",
    isSolved: true,
    isPinned: true,
  },
  {
    id: 2,
    title: "Looking for a roommate near campus",
    author: "Jean-Pierre M.",
    avatar: "JP",
    category: "Campus life",
    replies: 5,
    views: 89,
    likes: 3,
    lastActivity: "4 hours ago",
    isSolved: false,
    isPinned: false,
  },
  {
    id: 3,
    title: "Tips for first-year math courses",
    author: "Amina B.",
    avatar: "AB",
    category: "Academic",
    replies: 23,
    views: 456,
    likes: 15,
    lastActivity: "6 hours ago",
    isSolved: true,
    isPinned: false,
  },
  {
    id: 4,
    title: "The robotics club is recruiting! 🤖",
    author: "Robotics Club",
    avatar: "RC",
    category: "Clubs",
    replies: 8,
    views: 178,
    likes: 22,
    lastActivity: "1 day ago",
    isSolved: false,
    isPinned: true,
  },
  {
    id: 5,
    title: "Where to eat cheap near campus?",
    author: "Thomas E.",
    avatar: "TE",
    category: "Campus life",
    replies: 31,
    views: 567,
    likes: 45,
    lastActivity: "1 day ago",
    isSolved: true,
    isPinned: false,
  },
  {
    id: 6,
    title: "New here! Questions about the start of term",
    author: "Sarah L.",
    avatar: "SL",
    category: "New students",
    replies: 18,
    views: 312,
    likes: 12,
    lastActivity: "2 days ago",
    isSolved: false,
    isPinned: false,
  },
];

const Forum = () => {
  const [searchParams] = useSearchParams();
  const categoryFromUrl = useMemo(() => {
    const value = searchParams.get("category");
    return value ? decodeURIComponent(value) : null;
  }, [searchParams]);

  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    if (!categoryFromUrl) return;
    const normalized = categoryFromUrl.trim().toLowerCase();
    const match = categories.find((c) => c.name.toLowerCase() === normalized);
    if (match) setSelectedCategory(match.name);
  }, [categoryFromUrl]);

  const filteredThreads = threads.filter((thread) => {
    const matchesCategory = selectedCategory === "All" || thread.category === selectedCategory;
    const matchesSearch = thread.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      thread.author.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      
      <main className="flex-1">
        {/* Page header */}
        <div className="bg-primary py-12 lg:py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl">
              <h1 className="font-display text-3xl md:text-4xl font-bold text-white mb-4">
                Discussion forum
              </h1>
              <p className="text-white/80 text-lg mb-8">
                Ask questions, share experiences, and connect with the community.
              </p>
              
              {/* Search bar */}
              <div className="flex gap-3">
                <div className="relative flex-1">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                  <Input
                    type="text"
                    placeholder="Search discussions..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-12 h-12 bg-white border-0 text-foreground"
                  />
                </div>
                <Button size="lg" variant="secondary" className="bg-secondary text-secondary-foreground hover:bg-gold-light">
                  <Filter className="h-5 w-5 mr-2" />
                  Filter
                </Button>
              </div>
            </div>
          </div>
        </div>

        <div className="container mx-auto px-4 py-8">
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Sidebar - Categories */}
            <aside className="lg:w-64 shrink-0">
              <div className="sticky top-24">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-display font-semibold text-lg">Categories</h3>
                </div>
                <nav className="space-y-1">
                  {categories.map((category) => (
                    <button
                      key={category.name}
                      onClick={() => setSelectedCategory(category.name)}
                      className={`w-full flex items-center justify-between px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                        selectedCategory === category.name
                          ? "bg-primary text-primary-foreground"
                          : "text-muted-foreground hover:bg-muted hover:text-foreground"
                      }`}
                    >
                      <span>{category.name}</span>
                      <span className={`text-xs px-2 py-0.5 rounded-full ${
                        selectedCategory === category.name
                          ? "bg-white/20"
                          : "bg-muted-foreground/10"
                      }`}>
                        {category.count}
                      </span>
                    </button>
                  ))}
                </nav>

              <div className="mt-8">
                  <Link to="/forum/nouveau">
                    <Button className="w-full bg-primary text-primary-foreground hover:bg-navy-light">
                      <Plus className="h-4 w-4 mr-2" />
                      New discussion
                    </Button>
                  </Link>
                </div>
              </div>
            </aside>

            {/* Main content - Threads list */}
            <div className="flex-1">
              <div className="flex items-center justify-between mb-6">
                <h2 className="font-display text-xl font-semibold">
                  {selectedCategory === "All" ? "All discussions" : selectedCategory}
                </h2>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Clock className="h-4 w-4" />
                  Recent
                </div>
              </div>

              <div className="space-y-4">
                {filteredThreads.map((thread) => (
                  <Link
                    key={thread.id}
                    to={`/forum/${thread.id}`}
                    className="block group"
                  >
                    <div className="p-5 rounded-xl bg-card border border-border/50 hover:border-primary/30 hover:shadow-md transition-all">
                      <div className="flex gap-4">
                        {/* Avatar */}
                        <div className="shrink-0">
                          <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary font-semibold">
                            {thread.avatar}
                          </div>
                        </div>

                        {/* Content */}
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between gap-4 mb-2">
                            <div className="flex items-center gap-2 flex-wrap">
                              {thread.isPinned && (
                                <Badge variant="secondary" className="bg-secondary/20 text-secondary-foreground text-xs">
                                  📌 Pinned
                                </Badge>
                              )}
                              {thread.isSolved && (
                                <Badge className="bg-accent text-accent-foreground text-xs">
                                  ✓ Solved
                                </Badge>
                              )}
                              <Badge variant="outline" className="text-xs">
                                {thread.category}
                              </Badge>
                            </div>
                          </div>

                          <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors mb-2 line-clamp-1">
                            {thread.title}
                          </h3>

                          <div className="flex items-center gap-4 text-sm text-muted-foreground">
                            <span className="flex items-center gap-1">
                              <User className="h-3.5 w-3.5" />
                              {thread.author}
                            </span>
                            <span className="flex items-center gap-1">
                              <MessageCircle className="h-3.5 w-3.5" />
                              {thread.replies}
                            </span>
                            <span className="flex items-center gap-1">
                              <Eye className="h-3.5 w-3.5" />
                              {thread.views}
                            </span>
                            <span className="flex items-center gap-1">
                              <ThumbsUp className="h-3.5 w-3.5" />
                              {thread.likes}
                            </span>
                            <span className="hidden sm:flex items-center gap-1 ml-auto">
                              <Clock className="h-3.5 w-3.5" />
                              {thread.lastActivity}
                            </span>
                          </div>
                        </div>

                        <ChevronRight className="h-5 w-5 text-muted-foreground group-hover:text-primary shrink-0 self-center" />
                      </div>
                    </div>
                  </Link>
                ))}
              </div>

              {/* Pagination */}
              <div className="flex justify-center mt-8">
                <div className="flex items-center gap-2">
                  <Button variant="outline" size="sm" disabled>
                    Previous
                  </Button>
                  <Button variant="outline" size="sm" className="bg-primary text-primary-foreground">
                    1
                  </Button>
                  <Button variant="outline" size="sm">2</Button>
                  <Button variant="outline" size="sm">3</Button>
                  <Button variant="outline" size="sm">
                    Next
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Forum;
