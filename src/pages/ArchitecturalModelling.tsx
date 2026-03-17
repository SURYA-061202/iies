import ServiceDisciplinePage from "@/components/ServiceDisciplinePage";
import { disciplines } from "@/data/servicesData";

const discipline = disciplines.find((d) => d.id === "architectural")!;
const others = disciplines.filter((d) => d.id !== "architectural");

export default function ArchitecturalModelling() {
  return <ServiceDisciplinePage discipline={discipline} otherDisciplines={others} />;
}
