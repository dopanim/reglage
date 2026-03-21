import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import RequireAdmin from "@/components/auth/RequireAdmin";
import Index from "./pages/Index";
import Forum from "./pages/Forum";
import NouvelleDiscussion from "./pages/NouvelleDiscussion";
import Evenements from "./pages/Evenements";
import CreerEvenement from "./pages/CreerEvenement";
import Clubs from "./pages/Clubs";
import ProposerClub from "./pages/ProposerClub";
import Mentors from "./pages/Mentors";
import DevenirMentor from "./pages/DevenirMentor";
import Connexion from "./pages/Connexion";
import Inscription from "./pages/Inscription";
import MotDePasseOublie from "./pages/MotDePasseOublie";
import Admin from "./pages/Admin";
import NewStudentGuide from "./pages/NewStudentGuide";
import FAQ from "./pages/FAQ";
import CommunityGuidelines from "./pages/CommunityGuidelines";
import Terms from "./pages/Terms";
import Privacy from "./pages/Privacy";
import ForumThread from "./pages/ForumThread";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/forum" element={<Forum />} />
          <Route path="/forum/nouveau" element={<NouvelleDiscussion />} />
          <Route path="/forum/:id" element={<ForumThread />} />
          <Route path="/evenements" element={<Evenements />} />
          <Route
            path="/admin/evenements/creer"
            element={
              <RequireAdmin>
                <CreerEvenement />
              </RequireAdmin>
            }
          />
          <Route path="/clubs" element={<Clubs />} />
          <Route path="/clubs/proposer" element={<ProposerClub />} />
          <Route path="/mentors" element={<Mentors />} />
          <Route path="/mentors/devenir" element={<DevenirMentor />} />
          <Route
            path="/admin"
            element={
              <RequireAdmin>
                <Admin />
              </RequireAdmin>
            }
          />
          <Route path="/connexion" element={<Connexion />} />
          <Route path="/inscription" element={<Inscription />} />
          <Route path="/mot-de-passe-oublie" element={<MotDePasseOublie />} />
          <Route path="/resources/new-student-guide" element={<NewStudentGuide />} />
          <Route path="/resources/faq" element={<FAQ />} />
          <Route path="/resources/community-guidelines" element={<CommunityGuidelines />} />
          <Route path="/resources/terms" element={<Terms />} />
          <Route path="/resources/privacy" element={<Privacy />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
