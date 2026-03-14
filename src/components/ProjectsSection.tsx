import { motion } from "framer-motion";
import transportImg from "@/assets/project-transport.jpg";
import energyImg from "@/assets/project-energy.jpg";
import buildingsImg from "@/assets/project-buildings.jpg";

const projects = [
  {
    img: transportImg,
    sector: "Transport",
    title: "M62 Smart Motorway Alliance",
    value: "£340M",
    year: "2023",
  },
  {
    img: energyImg,
    sector: "Energy",
    title: "Hinkley Point Civils Package",
    value: "£180M",
    year: "2024",
  },
  {
    img: buildingsImg,
    sector: "Buildings",
    title: "Manchester Civic Quarter Hub",
    value: "£95M",
    year: "2023",
  },
];

const ProjectsSection = () => {
  return (
    <section id="projects" className="py-[15vh] md:py-[20vh]">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12">
        <motion.div
          className="mb-16 flex flex-col md:flex-row md:items-end md:justify-between gap-6"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div>
            <span className="text-accent font-mono text-sm uppercase tracking-widest">Projects</span>
            <h2 className="text-display text-3xl md:text-5xl lg:text-6xl font-black text-foreground mt-4">
              Selected Work.
            </h2>
          </div>
          <motion.a
            href="#"
            whileTap={{ x: 2, y: 2 }}
            className="inline-block px-8 py-4 bg-foreground text-background border-2 border-foreground hover:bg-accent hover:border-accent transition-colors duration-200 uppercase tracking-widest font-bold text-xs shadow-brutal-sm self-start"
          >
            View All Projects
          </motion.a>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-foreground/10">
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              className="group bg-background cursor-pointer"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
            >
              <div className="overflow-hidden">
                <img
                  src={project.img}
                  alt={project.title}
                  className="w-full aspect-[4/3] object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                />
              </div>
              <div className="p-6 md:p-8 border border-foreground/10 border-t-0">
                <div className="flex items-center gap-4 mb-3">
                  <span className="text-accent font-mono text-xs uppercase">{project.sector}</span>
                  <span className="text-muted-foreground font-mono text-xs tabular">{project.year}</span>
                </div>
                <h3 className="text-display text-xl font-bold group-hover:text-accent transition-colors duration-200">
                  {project.title}
                </h3>
                <p className="text-muted-foreground font-mono text-sm mt-2 tabular">
                  Project Value: {project.value}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
