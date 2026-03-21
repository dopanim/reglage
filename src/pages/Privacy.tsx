import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

const Privacy = () => {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />

      <main className="flex-1">
        <div className="container mx-auto px-4 py-12">
          <div className="max-w-3xl">
            <h1 className="font-display text-3xl md:text-4xl font-bold">Privacy Policy</h1>
            <p className="mt-4 text-muted-foreground text-lg">
              This page explains how University Forum handles personal data.
            </p>

            <div className="mt-10 space-y-6">
              <section className="bg-card rounded-2xl border border-border/50 p-6">
                <h2 className="font-display text-xl font-semibold">Data we collect</h2>
                <p className="mt-2 text-muted-foreground">Basic account information and usage data.</p>
              </section>
              <section className="bg-card rounded-2xl border border-border/50 p-6">
                <h2 className="font-display text-xl font-semibold">Your rights</h2>
                <p className="mt-2 text-muted-foreground">You can request access or deletion of your data.</p>
              </section>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Privacy;
