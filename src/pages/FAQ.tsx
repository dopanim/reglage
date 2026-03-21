import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

const FAQ = () => {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />

      <main className="flex-1">
        <div className="container mx-auto px-4 py-12">
          <div className="max-w-3xl">
            <h1 className="font-display text-3xl md:text-4xl font-bold">FAQ</h1>
            <p className="mt-4 text-muted-foreground text-lg">Quick answers to common questions.</p>

            <div className="mt-10 space-y-6">
              <section className="bg-card rounded-2xl border border-border/50 p-6">
                <h2 className="font-display text-lg font-semibold">Is University Forum free?</h2>
                <p className="mt-2 text-muted-foreground">Yes. You can sign up and browse the platform for free.</p>
              </section>

              <section className="bg-card rounded-2xl border border-border/50 p-6">
                <h2 className="font-display text-lg font-semibold">How do I post a discussion?</h2>
                <p className="mt-2 text-muted-foreground">Go to the Forum and click “New discussion”.</p>
              </section>

              <section className="bg-card rounded-2xl border border-border/50 p-6">
                <h2 className="font-display text-lg font-semibold">Who can access the Admin area?</h2>
                <p className="mt-2 text-muted-foreground">Only users with the Admin role can access it.</p>
              </section>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default FAQ;
