import SupportingServicePage from "@/components/SupportingServicePage";
import { supportingServices } from "@/data/servicesData";

export default function ISO19650() {
  const service = supportingServices.find(s => s.id === "iso-19650")!;
  return <SupportingServicePage service={service} />;
}
