import SupportingServicePage from "@/components/SupportingServicePage";
import { supportingServices } from "@/data/servicesData";

export default function ClashDetection() {
  const service = supportingServices.find(s => s.id === "clash-detection")!;
  return <SupportingServicePage service={service} />;
}
