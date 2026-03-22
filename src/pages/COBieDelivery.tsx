import SupportingServicePage from "@/components/SupportingServicePage";
import { supportingServices } from "@/data/servicesData";

export default function COBieDelivery() {
  const service = supportingServices.find(s => s.id === "cobie-delivery")!;
  return <SupportingServicePage service={service} />;
}
