import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft, CheckCircle } from "lucide-react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { toast } from "@/hooks/use-toast";

const faculties = [
  "Computer Science",
  "Economics",
  "Medicine",
  "Law",
  "Humanities",
  "Civil Engineering",
  "Natural Sciences",
  "Social Sciences",
];

const years = ["2nd year", "3rd year", "Master 1", "Master 2", "PhD"];

const availabilities = [
  { id: "morning", label: "Morning (8:00-12:00)" },
  { id: "afternoon", label: "Afternoon (12:00-18:00)" },
  { id: "evening", label: "Evening (18:00-21:00)" },
  { id: "weekend", label: "Weekend" },
];

const BecomeMentor = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    faculty: "",
    year: "",
    specialty: "",
    motivation: "",
    experience: "",
  });
  const [selectedAvailabilities, setSelectedAvailabilities] = useState<string[]>([]);
  const [acceptTerms, setAcceptTerms] = useState(false);

  const handleChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const toggleAvailability = (id: string) => {
    setSelectedAvailabilities((prev) =>
      prev.includes(id) ? prev.filter((a) => a !== id) : [...prev, id]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (
      !formData.fullName ||
      !formData.email ||
      !formData.faculty ||
      !formData.year ||
      !formData.motivation ||
      !acceptTerms
    ) {
      toast({
        title: "Error",
        description: "Please fill in all required fields and accept the terms.",
        variant: "destructive",
      });
      return;
    }

    toast({
      title: "Application sent",
      description: "We will review your application and get back to you soon.",
    });
    navigate("/mentors");
  };

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />

      <main className="flex-1">
        {/* Page header */}
        <div className="bg-gradient-hero py-8 lg:py-12">
          <div className="container mx-auto px-4">
            <Link
              to="/mentors"
              className="inline-flex items-center gap-2 text-white/80 hover:text-white mb-4 transition-colors"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to mentors
            </Link>
            <h1 className="font-display text-2xl md:text-3xl font-bold text-white">
              Become a mentor
            </h1>
            <p className="text-white/80 mt-2">
              Share your experience and support new students.
            </p>
          </div>
        </div>

        <div className="container mx-auto px-4 py-8">
          <div className="max-w-3xl mx-auto">
            {/* Benefits section */}
            <div className="bg-primary/5 rounded-2xl p-6 mb-8">
              <h2 className="font-display text-lg font-semibold mb-4">
                Why become a mentor?
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  "A mentor badge visible on your profile",
                  "Build leadership skills",
                  "Give back to the university community",
                  "Mentorship certificate at the end of the year",
                ].map((benefit, index) => (
                  <div key={index} className="flex items-center gap-2">
                    <CheckCircle className="h-5 w-5 text-accent shrink-0" />
                    <span className="text-sm">{benefit}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Form */}
            <div className="bg-card rounded-2xl border border-border/50 p-6 md:p-8">
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Personal info */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="fullName" className="text-base font-medium">
                      Full name *
                    </Label>
                    <Input
                      id="fullName"
                      placeholder="John Doe"
                      value={formData.fullName}
                      onChange={(e) => handleChange("fullName", e.target.value)}
                      className="h-12"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email" className="text-base font-medium">
                      University email *
                    </Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="firstname.lastname@university.cm"
                      value={formData.email}
                      onChange={(e) => handleChange("email", e.target.value)}
                      className="h-12"
                    />
                  </div>
                </div>

                {/* Academic info */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label className="text-base font-medium">Faculty *</Label>
                    <Select
                      value={formData.faculty}
                      onValueChange={(value) => handleChange("faculty", value)}
                    >
                      <SelectTrigger className="h-12">
                        <SelectValue placeholder="Select" />
                      </SelectTrigger>
                      <SelectContent>
                        {faculties.map((fac) => (
                          <SelectItem key={fac} value={fac}>
                            {fac}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label className="text-base font-medium">Year of study *</Label>
                    <Select
                      value={formData.year}
                      onValueChange={(value) => handleChange("year", value)}
                    >
                      <SelectTrigger className="h-12">
                        <SelectValue placeholder="Select" />
                      </SelectTrigger>
                      <SelectContent>
                        {years.map((year) => (
                          <SelectItem key={year} value={year}>
                            {year}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                {/* Specialty */}
                <div className="space-y-2">
                  <Label htmlFor="specialty" className="text-base font-medium">
                    Areas of expertise
                  </Label>
                  <Input
                    id="specialty"
                    placeholder="e.g. Python programming, study methods..."
                    value={formData.specialty}
                    onChange={(e) => handleChange("specialty", e.target.value)}
                  />
                </div>

                {/* Availability */}
                <div className="space-y-3">
                  <Label className="text-base font-medium">Availability</Label>
                  <div className="grid grid-cols-2 gap-3">
                    {availabilities.map((slot) => (
                      <div
                        key={slot.id}
                        className={`flex items-center gap-3 p-3 rounded-lg border cursor-pointer transition-colors ${
                          selectedAvailabilities.includes(slot.id)
                            ? "border-primary bg-primary/5"
                            : "border-border hover:border-primary/50"
                        }`}
                        onClick={() => toggleAvailability(slot.id)}
                      >
                        <Checkbox
                          checked={selectedAvailabilities.includes(slot.id)}
                          onCheckedChange={() => toggleAvailability(slot.id)}
                        />
                        <span className="text-sm">{slot.label}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Motivation */}
                <div className="space-y-2">
                  <Label htmlFor="motivation" className="text-base font-medium">
                    Why do you want to become a mentor? *
                  </Label>
                  <Textarea
                    id="motivation"
                    placeholder="Tell us your motivation..."
                    value={formData.motivation}
                    onChange={(e) => handleChange("motivation", e.target.value)}
                    className="min-h-[120px] resize-none"
                  />
                </div>

                {/* Experience */}
                <div className="space-y-2">
                  <Label htmlFor="experience" className="text-base font-medium">
                    Mentoring experience (optional)
                  </Label>
                  <Textarea
                    id="experience"
                    placeholder="Have you mentored other students before? Tutoring, coaching..."
                    value={formData.experience}
                    onChange={(e) => handleChange("experience", e.target.value)}
                    className="min-h-[80px] resize-none"
                  />
                </div>

                {/* Terms */}
                <div className="flex items-start gap-3 p-4 bg-muted/50 rounded-lg">
                  <Checkbox
                    id="terms"
                    checked={acceptTerms}
                    onCheckedChange={(checked) => setAcceptTerms(checked as boolean)}
                  />
                  <label htmlFor="terms" className="text-sm text-muted-foreground cursor-pointer">
                    I agree to follow the mentor guidelines and dedicate at least 2 hours per week
                    to supporting students. *
                  </label>
                </div>

                {/* Submit */}
                <div className="flex gap-4 pt-4">
                  <Button
                    type="button"
                    variant="outline"
                    className="flex-1"
                    onClick={() => navigate("/mentors")}
                  >
                    Cancel
                  </Button>
                  <Button
                    type="submit"
                    className="flex-1 bg-primary text-primary-foreground hover:bg-navy-light"
                  >
                    Submit application
                  </Button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default BecomeMentor;
