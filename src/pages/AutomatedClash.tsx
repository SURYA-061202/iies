import SupportingServicePage from "@/components/SupportingServicePage";
import { supportingServices } from "@/data/servicesData";

export default function AutomatedClash() {
  const service = supportingServices.find(s => s.id === "automated-clash")!;
  return <SupportingServicePage service={service} />;
}
