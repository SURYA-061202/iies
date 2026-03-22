import SupportingServicePage from "@/components/SupportingServicePage";
import { supportingServices } from "@/data/servicesData";

export default function DataDelivery() {
  const service = supportingServices.find(s => s.id === "cobie-data")!;
  return <SupportingServicePage service={service} />;
}
