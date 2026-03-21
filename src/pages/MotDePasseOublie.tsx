import { Link } from "react-router-dom";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const MotDePasseOublie = () => {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />

      <main className="flex-1">
        <div className="container mx-auto px-4 py-12">
          <div className="max-w-md mx-auto bg-card rounded-2xl border border-border/50 p-6 md:p-8">
            <h1 className="font-display text-2xl font-bold text-foreground">Forgot your password?</h1>
            <p className="mt-2 text-muted-foreground">
              Enter your email address and we’ll send you a reset link.
            </p>

            <form className="mt-8 space-y-5">
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input id="email" type="email" placeholder="name@university.edu" className="h-12" />
              </div>

              <Button type="submit" className="w-full h-12 bg-primary text-primary-foreground hover:bg-navy-light">
                Send reset link
              </Button>
            </form>

            <div className="mt-6 text-center">
              <Link to="/connexion" className="text-primary hover:underline">
                Back to sign in
              </Link>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default MotDePasseOublie;
