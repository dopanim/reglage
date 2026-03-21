import { Link, useNavigate } from "react-router-dom";
import { Mail, Lock, User, GraduationCap, ArrowRight } from "lucide-react";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import logo from "@/assets/logo.png";
import { getFirebaseAuth } from "@/lib/firebase";
import { apiFetch } from "@/lib/api";
import { setRoles, type UserRole } from "@/lib/auth";

const faculties = [
  "Computer Science",
  "Economics & Management",
  "Medicine & Biomedical Sciences",
  "Law & Political Science",
  "Humanities",
  "Science & Engineering",
  "Arts & Communication",
];

const Inscription = () => {
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);

    const email = String(form.get("email") || "");
    const password = String(form.get("password") || "");
    const confirmPassword = String(form.get("confirmPassword") || "");

    if (!email || !password || !confirmPassword) return;
    if (password !== confirmPassword) return;

    const auth = getFirebaseAuth();
    const credential = await createUserWithEmailAndPassword(auth, email, password);
    const token = await credential.user.getIdToken();

    const me = await apiFetch<{ roles: UserRole[] }>("/me", { token });
    setRoles(me.roles);

    navigate("/", { replace: true });
  };

  return (
    <div className="min-h-screen flex">
      {/* Left side - Visual */}
      <div className="hidden lg:flex lg:flex-1 bg-gradient-hero items-center justify-center p-12">
        <div className="max-w-md text-center">
          <div className="w-24 h-24 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center mx-auto mb-8">
            <span className="text-4xl">🚀</span>
          </div>
          <h2 className="font-display text-2xl font-bold text-white mb-4">
            Start your university journey
          </h2>
          <p className="text-white/80 mb-8">
            Create your profile and access all community resources.
          </p>
          <div className="space-y-4 text-left bg-white/10 rounded-xl p-6 backdrop-blur-sm">
            <div className="flex items-center gap-3 text-white/90">
              <span className="text-secondary">✓</span>
              Access to discussion forums
            </div>
            <div className="flex items-center gap-3 text-white/90">
              <span className="text-secondary">✓</span>
              Personalized mentorship program
            </div>
            <div className="flex items-center gap-3 text-white/90">
              <span className="text-secondary">✓</span>
              Campus events and activities
            </div>
            <div className="flex items-center gap-3 text-white/90">
              <span className="text-secondary">✓</span>
              Student support network
            </div>
          </div>
        </div>
      </div>

      {/* Right side - Form */}
      <div className="flex-1 flex flex-col justify-center px-6 py-12 lg:px-12 overflow-y-auto">
        <div className="w-full max-w-md mx-auto">
          {/* Logo */}
          <Link to="/" className="inline-block mb-8">
            <img src={logo} alt="University Forum" className="h-12 w-auto" />
          </Link>

          <h1 className="font-display text-3xl font-bold text-foreground mb-2">
            Create an account 🎉
          </h1>
          <p className="text-muted-foreground mb-8">
            Fill out the form to join the university community.
          </p>

          {/* Form */}
          <form className="space-y-5" onSubmit={handleSubmit}>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="firstName">First name</Label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                  <Input
                    id="firstName"
                    type="text"
                    placeholder="John"
                    className="pl-10 h-12"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="lastName">Last name</Label>
                <Input
                  id="lastName"
                  type="text"
                  placeholder="Doe"
                  className="h-12"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="email">University email</Label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input
                  id="email"
                  type="email"
                  placeholder="firstname.lastname@university.edu"
                  className="pl-10 h-12"
                  name="email"
                />
              </div>
              <p className="text-xs text-muted-foreground">
                Use your university email for verification.
              </p>
            </div>

            <div className="space-y-2">
              <Label htmlFor="faculty">Faculty / Department</Label>
              <Select>
                <SelectTrigger className="h-12">
                  <GraduationCap className="h-5 w-5 text-muted-foreground mr-2" />
                  <SelectValue placeholder="Select your faculty" />
                </SelectTrigger>
                <SelectContent>
                  {faculties.map((faculty) => (
                    <SelectItem key={faculty} value={faculty.toLowerCase()}>
                      {faculty}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="year">Year of study</Label>
              <Select>
                <SelectTrigger className="h-12">
                  <SelectValue placeholder="Select your year" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="l1">Bachelor 1</SelectItem>
                  <SelectItem value="l2">Bachelor 2</SelectItem>
                  <SelectItem value="l3">Bachelor 3</SelectItem>
                  <SelectItem value="m1">Master 1 (M1)</SelectItem>
                  <SelectItem value="m2">Master 2 (M2)</SelectItem>
                  <SelectItem value="doctorat">PhD</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input
                  id="password"
                  type="password"
                  placeholder="••••••••"
                  className="pl-10 h-12"
                  name="password"
                />
              </div>
              <p className="text-xs text-muted-foreground">
                Minimum 8 characters with letters and numbers.
              </p>
            </div>

            <div className="space-y-2">
              <Label htmlFor="confirmPassword">Confirm password</Label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input
                  id="confirmPassword"
                  type="password"
                  placeholder="••••••••"
                  className="pl-10 h-12"
                  name="confirmPassword"
                />
              </div>
            </div>

            <Button type="submit" className="w-full h-12 bg-primary text-primary-foreground hover:bg-navy-light">
              Create my account
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>

            <p className="text-xs text-center text-muted-foreground">
              By creating an account, you agree to our{" "}
              <Link to="/resources/terms" className="text-primary hover:underline">
                Terms of Service
              </Link>{" "}
              and our{" "}
              <Link to="/resources/privacy" className="text-primary hover:underline">
                Privacy Policy
              </Link>
              .
            </p>
          </form>

          {/* Sign in link */}
          <p className="text-center text-muted-foreground mt-8">
            Already have an account?{" "}
            <Link to="/connexion" className="text-primary font-medium hover:underline">
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Inscription;
