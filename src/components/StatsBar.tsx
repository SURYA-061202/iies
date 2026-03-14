import { motion } from "framer-motion";

const stats = [
  { value: "£2.4B", label: "Managed Assets" },
  { value: "99.8%", label: "Structural Compliance" },
  { value: "450+", label: "Projects Delivered" },
  { value: "22", label: "Years of Service" },
];

const StatsBar = () => {
  return (
    <section className="border-y border-foreground/10 bg-secondary">
      <div className="max-w-[1440px] mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              className="p-8 md:p-12 border-r border-foreground/10 last:border-r-0"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <span className="text-display text-3xl md:text-4xl font-black text-foreground tabular">
                {stat.value}
              </span>
              <p className="text-sm uppercase tracking-widest text-muted-foreground mt-2 font-medium">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsBar;
