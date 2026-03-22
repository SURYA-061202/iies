import SupportingServicePage from "@/components/SupportingServicePage";
import { supportingServices } from "@/data/servicesData";

export default function BIM4D5D() {
  const service = supportingServices.find(s => s.id === "bim-4d-5d")!;
  return <SupportingServicePage service={service} />;
}
