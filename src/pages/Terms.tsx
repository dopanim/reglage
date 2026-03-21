import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

const Terms = () => {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />

      <main className="flex-1">
        <div className="container mx-auto px-4 py-12">
          <div className="max-w-3xl">
            <h1 className="font-display text-3xl md:text-4xl font-bold">Terms of Use</h1>
            <p className="mt-4 text-muted-foreground text-lg">
              These terms describe how you can use University Forum.
            </p>

            <div className="mt-10 space-y-6">
              <section className="bg-card rounded-2xl border border-border/50 p-6">
                <h2 className="font-display text-xl font-semibold">Acceptable use</h2>
                <p className="mt-2 text-muted-foreground">
                  Use the platform responsibly and comply with our community guidelines.
                </p>
              </section>
              <section className="bg-card rounded-2xl border border-border/50 p-6">
                <h2 className="font-display text-xl font-semibold">Content</h2>
                <p className="mt-2 text-muted-foreground">
                  You are responsible for the content you post.
                </p>
              </section>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Terms;
