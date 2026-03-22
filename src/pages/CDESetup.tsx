import SupportingServicePage from "@/components/SupportingServicePage";
import { supportingServices } from "@/data/servicesData";

export default function CDESetup() {
  const service = supportingServices.find(s => s.id === "cde-setup")!;
  return <SupportingServicePage service={service} />;
}
