import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

const NewStudentGuide = () => {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />

      <main className="flex-1">
        <div className="container mx-auto px-4 py-12">
          <div className="max-w-3xl">
            <h1 className="font-display text-3xl md:text-4xl font-bold">New Student Guide</h1>
            <p className="mt-4 text-muted-foreground text-lg">
              Everything you need to get started: key contacts, essential steps, and practical campus tips.
            </p>

            <div className="mt-10 space-y-6">
              <section className="bg-card rounded-2xl border border-border/50 p-6">
                <h2 className="font-display text-xl font-semibold">Getting started</h2>
                <p className="mt-2 text-muted-foreground">
                  Check your timetable, join the relevant forum categories, and introduce yourself.
                </p>
              </section>

              <section className="bg-card rounded-2xl border border-border/50 p-6">
                <h2 className="font-display text-xl font-semibold">Administrative steps</h2>
                <p className="mt-2 text-muted-foreground">
                  Registration, scholarships, required documents, and student services.
                </p>
              </section>

              <section className="bg-card rounded-2xl border border-border/50 p-6">
                <h2 className="font-display text-xl font-semibold">Campus life</h2>
                <p className="mt-2 text-muted-foreground">
                  Housing, dining, transportation, and joining clubs.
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

export default NewStudentGuide;
