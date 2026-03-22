import SupportingServicePage from "@/components/SupportingServicePage";
import { supportingServices } from "@/data/servicesData";

export default function EIRBEP() {
  const service = supportingServices.find(s => s.id === "eir-bep")!;
  return <SupportingServicePage service={service} />;
}
