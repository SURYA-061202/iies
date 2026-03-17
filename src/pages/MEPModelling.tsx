import ServiceDisciplinePage from "@/components/ServiceDisciplinePage";
import { disciplines } from "@/data/servicesData";

const discipline = disciplines.find((d) => d.id === "mep")!;
const others = disciplines.filter((d) => d.id !== "mep");

export default function MEPModelling() {
  return <ServiceDisciplinePage discipline={discipline} otherDisciplines={others} />;
}
