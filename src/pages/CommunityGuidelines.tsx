import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

const CommunityGuidelines = () => {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />

      <main className="flex-1">
        <div className="container mx-auto px-4 py-12">
          <div className="max-w-3xl">
            <h1 className="font-display text-3xl md:text-4xl font-bold">Community Guidelines</h1>
            <p className="mt-4 text-muted-foreground text-lg">
              Help us keep University Forum respectful, helpful, and safe for everyone.
            </p>

            <div className="mt-10 space-y-6">
              <section className="bg-card rounded-2xl border border-border/50 p-6">
                <h2 className="font-display text-xl font-semibold">Be respectful</h2>
                <p className="mt-2 text-muted-foreground">No harassment, hate speech, or personal attacks.</p>
              </section>
              <section className="bg-card rounded-2xl border border-border/50 p-6">
                <h2 className="font-display text-xl font-semibold">Stay on topic</h2>
                <p className="mt-2 text-muted-foreground">Post in the right category and keep discussions relevant.</p>
              </section>
              <section className="bg-card rounded-2xl border border-border/50 p-6">
                <h2 className="font-display text-xl font-semibold">Protect privacy</h2>
                <p className="mt-2 text-muted-foreground">Do not share private data without consent.</p>
              </section>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default CommunityGuidelines;
