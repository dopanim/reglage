import { Link, useParams } from "react-router-dom";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";

const ForumThread = () => {
  const { id } = useParams();

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />

      <main className="flex-1">
        <div className="container mx-auto px-4 py-10">
          <Link to="/forum" className="text-primary hover:underline">Back to Forum</Link>

          <div className="mt-6 bg-card rounded-2xl border border-border/50 p-6 md:p-8">
            <h1 className="font-display text-2xl md:text-3xl font-bold">Discussion #{id}</h1>
            <p className="mt-3 text-muted-foreground">
              This is a placeholder discussion page. Next step is to load the real thread content from an API.
            </p>

            <div className="mt-8 flex gap-3">
              <Button className="bg-primary text-primary-foreground hover:bg-navy-light">Reply</Button>
              <Button variant="outline">Share</Button>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default ForumThread;
