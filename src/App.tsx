import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Index from "./pages/Index.tsx";
import Projects from "./pages/Projects.tsx";
import ProjectGallery from "./pages/ProjectGallery.tsx";
import About from "./pages/About.tsx";
import Sectors from "./pages/Sectors.tsx";
import Services from "./pages/Services.tsx";
import BIMServiceDetail from "./pages/BIMServiceDetail.tsx";
import Staffing from "./pages/Staffing.tsx";
import StructuralModelling from "./pages/StructuralModelling.tsx";
import MEPModelling from "./pages/MEPModelling.tsx";
import ArchitecturalModelling from "./pages/ArchitecturalModelling.tsx";
import Contact from "./pages/Contact.tsx";
import NotFound from "./pages/NotFound.tsx";
import PrivacyPolicy from "./pages/PrivacyPolicy.tsx";
import TermsOfUse from "./pages/TermsOfUse.tsx";
import CookiePolicy from "./pages/CookiePolicy.tsx";
import ModellingCategory from "./pages/ModellingCategory.tsx";
import ISO19650 from "./pages/ISO19650.tsx";
import EIRBEP from "./pages/EIRBEP.tsx";
import AutomatedClash from "./pages/AutomatedClash.tsx";
import CoordinationWorkshops from "./pages/CoordinationWorkshops.tsx";
import BIM4DScheduling from "./pages/BIM4DScheduling.tsx";
import BIM5DCost from "./pages/BIM5DCost.tsx";
import COBieDelivery from "./pages/COBieDelivery.tsx";
import CDESetup from "./pages/CDESetup.tsx";
import BuildingsSector from "./pages/sectors/BuildingsSector.tsx";
import TransportSector from "./pages/sectors/TransportSector.tsx";
import EnergySector from "./pages/sectors/EnergySector.tsx";
import WaterSector from "./pages/sectors/WaterSector.tsx";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/projects/:slug" element={<ProjectGallery />} />
          <Route path="/about" element={<About />} />
          <Route path="/sectors" element={<Sectors />} />
          <Route path="/sectors/buildings" element={<BuildingsSector />} />
          <Route path="/sectors/transport" element={<TransportSector />} />
          <Route path="/sectors/energy" element={<EnergySector />} />
          <Route path="/sectors/water" element={<WaterSector />} />
          <Route path="/services" element={<Services />} />
          <Route path="/services/bim/:slug" element={<BIMServiceDetail />} />
          <Route path="/services/modelling" element={<ModellingCategory />} />
          <Route path="/services/structural" element={<StructuralModelling />} />
          <Route path="/services/mep" element={<MEPModelling />} />
          <Route path="/services/architectural" element={<ArchitecturalModelling />} />
          <Route path="/services/staffing" element={<Staffing />} />
          
          {/* Detailed Sub-Services */}
          <Route path="/services/iso-19650" element={<ISO19650 />} />
          <Route path="/services/eir-bep" element={<EIRBEP />} />
          <Route path="/services/automated-clash" element={<AutomatedClash />} />
          <Route path="/services/coordination-workshops" element={<CoordinationWorkshops />} />
          <Route path="/services/bim-4d-scheduling" element={<BIM4DScheduling />} />
          <Route path="/services/bim-5d-cost" element={<BIM5DCost />} />
          <Route path="/services/cobie-delivery" element={<COBieDelivery />} />
          <Route path="/services/cde-setup" element={<CDESetup />} />

          <Route path="/contact" element={<Contact />} />
          <Route path="/privacy" element={<PrivacyPolicy />} />
          <Route path="/terms" element={<TermsOfUse />} />
          <Route path="/cookies" element={<CookiePolicy />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
