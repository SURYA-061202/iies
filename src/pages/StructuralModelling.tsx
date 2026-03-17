import ServiceDisciplinePage from "@/components/ServiceDisciplinePage";
import { disciplines } from "@/data/servicesData";

const discipline = disciplines.find((d) => d.id === "structural")!;
const others = disciplines.filter((d) => d.id !== "structural");

export default function StructuralModelling() {
  return <ServiceDisciplinePage discipline={discipline} otherDisciplines={others} />;
}
