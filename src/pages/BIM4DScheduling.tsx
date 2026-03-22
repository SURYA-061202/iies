import SupportingServicePage from "@/components/SupportingServicePage";
import { supportingServices } from "@/data/servicesData";

export default function BIM4DScheduling() {
  const service = supportingServices.find(s => s.id === "bim-4d-scheduling")!;
  return <SupportingServicePage service={service} />;
}
