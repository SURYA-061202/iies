import SupportingServicePage from "@/components/SupportingServicePage";
import { supportingServices } from "@/data/servicesData";

export default function BIM5DCost() {
  const service = supportingServices.find(s => s.id === "bim-5d-cost")!;
  return <SupportingServicePage service={service} />;
}
