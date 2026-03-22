import SupportingServicePage from "@/components/SupportingServicePage";
import { supportingServices } from "@/data/servicesData";

export default function BIMManagement() {
  const service = supportingServices.find(s => s.id === "bim-management")!;
  return <SupportingServicePage service={service} />;
}
