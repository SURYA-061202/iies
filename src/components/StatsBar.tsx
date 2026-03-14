import { motion } from "framer-motion";

const stats = [
  { value: "500+", label: "BIM Models Delivered" },
  { value: "£1.8B", label: "Projects Digitised" },
  { value: "ISO 19650", label: "Certified" },
  { value: "15+", label: "Years Experience" },
];

const StatsBar = () => {
  return (
    <section className="border-y border-foreground/8 bg-background">
      <div className="max-w-[1440px] mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-foreground/8">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              className="px-6 py-8 md:px-10 md:py-12"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
            >
              <span className="text-display text-2xl md:text-3xl font-black text-foreground">
                {stat.value}
              </span>
              <p className="text-xs text-muted-foreground mt-1.5 font-medium">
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
