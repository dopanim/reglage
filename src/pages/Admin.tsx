import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Users,
  MessageSquare,
  Calendar,
  Award,
  TrendingUp,
  Eye,
  ThumbsUp,
  Clock,
  ArrowUpRight,
  ArrowDownRight,
  Filter,
  Download,
  Settings,
  Bell,
  Shield,
  LayoutDashboard,
} from "lucide-react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
} from "recharts";

// Data for charts
const userActivityData = [
  { name: "Mon", users: 120, posts: 45 },
  { name: "Tue", users: 150, posts: 52 },
  { name: "Wed", users: 180, posts: 61 },
  { name: "Thu", users: 165, posts: 58 },
  { name: "Fri", users: 200, posts: 72 },
  { name: "Sat", users: 95, posts: 28 },
  { name: "Sun", users: 78, posts: 22 },
];

const monthlyGrowthData = [
  { name: "Sep", users: 450 },
  { name: "Oct", users: 680 },
  { name: "Nov", users: 890 },
  { name: "Dec", users: 1020 },
  { name: "Jan", users: 1245 },
];

const categoryData = [
  { name: "Academic", value: 234, color: "#1e3a5f" },
  { name: "Campus life", value: 156, color: "#d4a017" },
  { name: "Administration", value: 89, color: "#2e7d32" },
  { name: "Clubs", value: 67, color: "#7c3aed" },
  { name: "New students", value: 203, color: "#f97316" },
];

const facultyData = [
  { name: "Computer Science", users: 320, percentage: 25.7 },
  { name: "Economics", users: 245, percentage: 19.7 },
  { name: "Law", users: 198, percentage: 15.9 },
  { name: "Medicine", users: 156, percentage: 12.5 },
  { name: "Humanities", users: 142, percentage: 11.4 },
  { name: "Other", users: 184, percentage: 14.8 },
];

const recentActivities = [
  { type: "user", message: "New member: Marie K.", time: "5 min ago", icon: Users },
  { type: "post", message: "New discussion in Academic", time: "12 min ago", icon: MessageSquare },
  { type: "event", message: "Event created: Hackathon 2026", time: "25 min ago", icon: Calendar },
  { type: "mentor", message: "New mentor approved: Dr. Amina T.", time: "1h ago", icon: Award },
  { type: "report", message: "Report handled by moderator", time: "2h ago", icon: Shield },
];

const Admin = () => {
  const [period, setPeriod] = useState("7d");

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />

      <main className="flex-1">
        {/* Page header */}
        <div className="bg-primary py-8 lg:py-10">
          <div className="container mx-auto px-4">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div>
                <div className="flex items-center gap-3 mb-2">
                  <LayoutDashboard className="h-6 w-6 text-white" />
                  <h1 className="font-display text-2xl md:text-3xl font-bold text-white">
                    Admin dashboard
                  </h1>
                </div>
                <p className="text-white/80">
                  Overview of platform activity and key statistics.
                </p>
              </div>
              <div className="flex items-center gap-3">
                <Select value={period} onValueChange={setPeriod}>
                  <SelectTrigger className="w-40 bg-white/10 border-white/20 text-white">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="7d">Last 7 days</SelectItem>
                    <SelectItem value="30d">Last 30 days</SelectItem>
                    <SelectItem value="90d">Last 3 months</SelectItem>
                    <SelectItem value="1y">This year</SelectItem>
                  </SelectContent>
                </Select>
                <Button variant="secondary" size="icon">
                  <Download className="h-4 w-4" />
                </Button>
                <Button variant="secondary" size="icon">
                  <Settings className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
        </div>

        <div className="container mx-auto px-4 py-8">
          {/* Stats cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <StatCard
              title="Total users"
              value="1,245"
              change="+12.5%"
              trend="up"
              icon={Users}
              description="vs previous month"
            />
            <StatCard
              title="Active discussions"
              value="861"
              change="+8.2%"
              trend="up"
              icon={MessageSquare}
              description="this week"
            />
            <StatCard
              title="Upcoming events"
              value="23"
              change="+3"
              trend="up"
              icon={Calendar}
              description="this month"
            />
            <StatCard
              title="Active mentors"
              value="42"
              change="-2.1%"
              trend="down"
              icon={Award}
              description="vs previous month"
            />
          </div>

          {/* Charts row */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
            {/* User activity chart */}
            <div className="lg:col-span-2 bg-card rounded-2xl border border-border/50 p-6">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="font-display font-semibold text-lg">Weekly activity</h3>
                  <p className="text-sm text-muted-foreground">Active users and posts</p>
                </div>
                <Button variant="outline" size="sm">
                  <Filter className="h-4 w-4 mr-2" />
                  Filter
                </Button>
              </div>
              <div className="h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={userActivityData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                    <XAxis dataKey="name" stroke="hsl(var(--muted-foreground))" fontSize={12} />
                    <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "hsl(var(--card))",
                        border: "1px solid hsl(var(--border))",
                        borderRadius: "8px",
                      }}
                    />
                    <Area
                      type="monotone"
                      dataKey="users"
                      stackId="1"
                      stroke="hsl(var(--primary))"
                      fill="hsl(var(--primary) / 0.3)"
                      name="Users"
                    />
                    <Area
                      type="monotone"
                      dataKey="posts"
                      stackId="2"
                      stroke="hsl(var(--secondary))"
                      fill="hsl(var(--secondary) / 0.3)"
                      name="Posts"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Category distribution */}
            <div className="bg-card rounded-2xl border border-border/50 p-6">
              <h3 className="font-display font-semibold text-lg mb-2">Posts by category</h3>
              <p className="text-sm text-muted-foreground mb-6">Discussion distribution</p>
              <div className="h-[200px]">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={categoryData}
                      cx="50%"
                      cy="50%"
                      innerRadius={50}
                      outerRadius={80}
                      dataKey="value"
                      label={({ name, percent }) => `${(percent * 100).toFixed(0)}%`}
                      labelLine={false}
                    >
                      {categoryData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="grid grid-cols-2 gap-2 mt-4">
                {categoryData.slice(0, 4).map((cat) => (
                  <div key={cat.name} className="flex items-center gap-2">
                    <div
                      className="w-3 h-3 rounded-full"
                      style={{ backgroundColor: cat.color }}
                    />
                    <span className="text-xs text-muted-foreground">{cat.name}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Second row */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
            {/* Monthly growth */}
            <div className="bg-card rounded-2xl border border-border/50 p-6">
              <h3 className="font-display font-semibold text-lg mb-2">Monthly growth</h3>
              <p className="text-sm text-muted-foreground mb-6">New users</p>
              <div className="h-[200px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={monthlyGrowthData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                    <XAxis dataKey="name" stroke="hsl(var(--muted-foreground))" fontSize={12} />
                    <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "hsl(var(--card))",
                        border: "1px solid hsl(var(--border))",
                        borderRadius: "8px",
                      }}
                    />
                    <Bar dataKey="users" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Faculty distribution */}
            <div className="bg-card rounded-2xl border border-border/50 p-6">
              <h3 className="font-display font-semibold text-lg mb-2">By faculty</h3>
              <p className="text-sm text-muted-foreground mb-4">User distribution</p>
              <div className="space-y-3">
                {facultyData.map((faculty) => (
                  <div key={faculty.name}>
                    <div className="flex items-center justify-between text-sm mb-1">
                      <span>{faculty.name}</span>
                      <span className="text-muted-foreground">{faculty.users}</span>
                    </div>
                    <div className="h-2 bg-muted rounded-full overflow-hidden">
                      <div
                        className="h-full bg-primary rounded-full transition-all"
                        style={{ width: `${faculty.percentage}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Recent activity */}
            <div className="bg-card rounded-2xl border border-border/50 p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-display font-semibold text-lg">Recent activity</h3>
                <Button variant="ghost" size="sm" className="text-primary">
                  View all
                </Button>
              </div>
              <div className="space-y-4">
                {recentActivities.map((activity, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                      <activity.icon className="h-4 w-4 text-primary" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-foreground truncate">{activity.message}</p>
                      <p className="text-xs text-muted-foreground">{activity.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Engagement metrics */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            <div className="bg-card rounded-xl border border-border/50 p-4 text-center">
              <Eye className="h-5 w-5 text-primary mx-auto mb-2" />
              <p className="text-2xl font-bold">45.2k</p>
              <p className="text-xs text-muted-foreground">Page views</p>
            </div>
            <div className="bg-card rounded-xl border border-border/50 p-4 text-center">
              <ThumbsUp className="h-5 w-5 text-secondary mx-auto mb-2" />
              <p className="text-2xl font-bold">2,341</p>
              <p className="text-xs text-muted-foreground">Reactions</p>
            </div>
            <div className="bg-card rounded-xl border border-border/50 p-4 text-center">
              <Clock className="h-5 w-5 text-accent mx-auto mb-2" />
              <p className="text-2xl font-bold">4m 32s</p>
              <p className="text-xs text-muted-foreground">Avg time</p>
            </div>
            <div className="bg-card rounded-xl border border-border/50 p-4 text-center">
              <TrendingUp className="h-5 w-5 text-primary mx-auto mb-2" />
              <p className="text-2xl font-bold">78%</p>
              <p className="text-xs text-muted-foreground">Resolution rate</p>
            </div>
          </div>

          {/* Quick actions */}
          <div className="bg-card rounded-2xl border border-border/50 p-6">
            <h3 className="font-display font-semibold text-lg mb-4">Quick actions</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <Link to="/admin/evenements/creer">
                <Button variant="outline" className="w-full h-auto py-4 flex flex-col gap-2">
                  <Calendar className="h-5 w-5 text-primary" />
                  <span>Create event</span>
                </Button>
              </Link>
              <Button variant="outline" className="h-auto py-4 flex flex-col gap-2">
                <Bell className="h-5 w-5 text-secondary" />
                <span>Send announcement</span>
              </Button>
              <Button variant="outline" className="h-auto py-4 flex flex-col gap-2">
                <Shield className="h-5 w-5 text-accent" />
                <span>Moderation</span>
              </Button>
              <Button variant="outline" className="h-auto py-4 flex flex-col gap-2">
                <Users className="h-5 w-5 text-primary" />
                <span>Manage roles</span>
              </Button>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

// Stat card component
const StatCard = ({
  title,
  value,
  change,
  trend,
  icon: Icon,
  description,
}: {
  title: string;
  value: string;
  change: string;
  trend: "up" | "down";
  icon: React.ElementType;
  description: string;
}) => (
  <div className="bg-card rounded-2xl border border-border/50 p-6">
    <div className="flex items-start justify-between mb-4">
      <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
        <Icon className="h-5 w-5 text-primary" />
      </div>
      <Badge
        variant="secondary"
        className={
          trend === "up"
            ? "bg-accent/10 text-accent"
            : "bg-destructive/10 text-destructive"
        }
      >
        {trend === "up" ? (
          <ArrowUpRight className="h-3 w-3 mr-1" />
        ) : (
          <ArrowDownRight className="h-3 w-3 mr-1" />
        )}
        {change}
      </Badge>
    </div>
    <p className="text-3xl font-bold mb-1">{value}</p>
    <p className="text-sm text-muted-foreground">{title}</p>
    <p className="text-xs text-muted-foreground mt-1">{description}</p>
  </div>
);

export default Admin;
