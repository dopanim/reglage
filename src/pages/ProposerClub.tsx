import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft, Upload } from "lucide-react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { toast } from "@/hooks/use-toast";

const categories = [
  "Tech",
  "Culture",
  "Arts",
  "Music",
  "Business",
  "Social",
  "Gaming",
  "Environment",
  "Sports",
  "Sciences",
];

const ProposerClub = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    category: "",
    description: "",
    objectives: "",
    activities: "",
    contactEmail: "",
    contactPhone: "",
    socialLinks: "",
  });

  const handleChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.category || !formData.description || !formData.contactEmail) {
      toast({
        title: "Error",
        description: "Please fill in all required fields.",
        variant: "destructive",
      });
      return;
    }

    toast({
      title: "Proposal submitted",
      description: "Your club proposal has been submitted for review.",
    });
    navigate("/clubs");
  };

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />

      <main className="flex-1">
        {/* Page header */}
        <div className="bg-gradient-hero py-8 lg:py-12">
          <div className="container mx-auto px-4">
            <Link
              to="/clubs"
              className="inline-flex items-center gap-2 text-white/80 hover:text-white mb-4 transition-colors"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to clubs
            </Link>
            <h1 className="font-display text-2xl md:text-3xl font-bold text-white">
              Propose a new club
            </h1>
            <p className="text-white/80 mt-2">
              Have an idea for a club? Submit your proposal for review.
            </p>
          </div>
        </div>

        <div className="container mx-auto px-4 py-8">
          <div className="max-w-2xl mx-auto">
            <div className="bg-card rounded-2xl border border-border/50 p-6 md:p-8">
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Club name */}
                <div className="space-y-2">
                  <Label htmlFor="name" className="text-base font-medium">
                    Club name *
                  </Label>
                  <Input
                    id="name"
                    placeholder="e.g. Robotics Club"
                    value={formData.name}
                    onChange={(e) => handleChange("name", e.target.value)}
                    className="h-12"
                  />
                </div>

                {/* Category */}
                <div className="space-y-2">
                  <Label className="text-base font-medium">Category *</Label>
                  <Select
                    value={formData.category}
                    onValueChange={(value) => handleChange("category", value)}
                  >
                    <SelectTrigger className="h-12">
                      <SelectValue placeholder="Select a category" />
                    </SelectTrigger>
                    <SelectContent>
                      {categories.map((cat) => (
                        <SelectItem key={cat} value={cat}>
                          {cat}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Logo upload */}
                <div className="space-y-2">
                  <Label className="text-base font-medium">Club logo</Label>
                  <div className="border-2 border-dashed border-border rounded-xl p-8 text-center hover:border-primary/50 transition-colors cursor-pointer">
                    <Upload className="h-10 w-10 text-muted-foreground mx-auto mb-3" />
                    <p className="text-sm text-muted-foreground mb-1">
                      Click to upload or drag and drop
                    </p>
                    <p className="text-xs text-muted-foreground">
                      PNG, JPG up to 2MB
                    </p>
                  </div>
                </div>

                {/* Description */}
                <div className="space-y-2">
                  <Label htmlFor="description" className="text-base font-medium">
                    Club description *
                  </Label>
                  <Textarea
                    id="description"
                    placeholder="Describe your club in a few sentences..."
                    value={formData.description}
                    onChange={(e) => handleChange("description", e.target.value)}
                    className="min-h-[100px] resize-none"
                  />
                </div>

                {/* Objectives */}
                <div className="space-y-2">
                  <Label htmlFor="objectives" className="text-base font-medium">
                    Objectives
                  </Label>
                  <Textarea
                    id="objectives"
                    placeholder="What are the main objectives of the club?"
                    value={formData.objectives}
                    onChange={(e) => handleChange("objectives", e.target.value)}
                    className="min-h-[80px] resize-none"
                  />
                </div>

                {/* Activities */}
                <div className="space-y-2">
                  <Label htmlFor="activities" className="text-base font-medium">
                    Planned activities
                  </Label>
                  <Textarea
                    id="activities"
                    placeholder="What activities do you plan to organize?"
                    value={formData.activities}
                    onChange={(e) => handleChange("activities", e.target.value)}
                    className="min-h-[80px] resize-none"
                  />
                </div>

                {/* Contact info */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="contactEmail" className="text-base font-medium">
                      Contact email *
                    </Label>
                    <Input
                      id="contactEmail"
                      type="email"
                      placeholder="contact@club.com"
                      value={formData.contactEmail}
                      onChange={(e) => handleChange("contactEmail", e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="contactPhone" className="text-base font-medium">
                      Phone (optional)
                    </Label>
                    <Input
                      id="contactPhone"
                      type="tel"
                      placeholder="+237 6XX XXX XXX"
                      value={formData.contactPhone}
                      onChange={(e) => handleChange("contactPhone", e.target.value)}
                    />
                  </div>
                </div>

                {/* Social links */}
                <div className="space-y-2">
                  <Label htmlFor="socialLinks" className="text-base font-medium">
                    Social links (optional)
                  </Label>
                  <Input
                    id="socialLinks"
                    placeholder="Instagram, Facebook, Twitter..."
                    value={formData.socialLinks}
                    onChange={(e) => handleChange("socialLinks", e.target.value)}
                  />
                </div>

                {/* Submit */}
                <div className="flex gap-4 pt-4">
                  <Button
                    type="button"
                    variant="outline"
                    className="flex-1"
                    onClick={() => navigate("/clubs")}
                  >
                    Cancel
                  </Button>
                  <Button
                    type="submit"
                    className="flex-1 bg-primary text-primary-foreground hover:bg-navy-light"
                  >
                    Submit proposal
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

export default ProposerClub;
