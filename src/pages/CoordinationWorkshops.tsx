import SupportingServicePage from "@/components/SupportingServicePage";
import { supportingServices } from "@/data/servicesData";

export default function CoordinationWorkshops() {
  const service = supportingServices.find(s => s.id === "coordination-workshops")!;
  return <SupportingServicePage service={service} />;
}
