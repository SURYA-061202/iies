import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

const stats = [
{ value: 50, suffix: "+", label: "Projects Delivered" },
{ value: 100, suffix: "M+", prefix: "$", label: "Projects Digitised" },
{ value: 5, suffix: "+", label: "Years Experience" },
{ value: 98, suffix: "%", label: "Client Retention" }];

function useCountUp(target: number, inView: boolean, duration = 2000) {
  const [count, setCount] = useState(0);
  const started = useRef(false);

  useEffect(() => {
    if (!inView || started.current) return;
    started.current = true;
    const start = Date.now();
    const tick = () => {
      const elapsed = Date.now() - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(eased * target);
      if (progress < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, [inView, target, duration]);

  return count;
}

function StatItem({ stat, index }: {stat: typeof stats[0];index: number;}) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  const count = useCountUp(stat.value, inView);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {if (entry.isIntersecting) setInView(true);},
      { threshold: 0.5 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const displayValue = stat.label === "Projects Delivered" || stat.label === "Projects Digitised" ?
  Math.round(count) :
  count.toFixed(1);

  return (
    <motion.div
      ref={ref}
      className="text-center py-12 lg:py-16 group"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, delay: index * 0.1 }}>
      
      <span className="font-heading text-3xl md:text-4xl lg:text-[2.8rem] font-black tabular-nums tracking-tighter text-foreground block mb-2 transition-transform group-hover:scale-110 duration-500">
        {stat.prefix || ""}{displayValue}{stat.suffix}
      </span>
      <p className="text-[10px] font-black uppercase tracking-[0.4em] text-accent opacity-60 group-hover:opacity-100 transition-opacity">
        {stat.label}
      </p>
    </motion.div>);
}

const StatsBar = ({ isHome }: { isHome?: boolean }) => {
  return (
    <section className="border-y border-border bg-background">
      <div className="container-wide">
        <div className="grid grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, i) =>
          <StatItem key={stat.label} stat={stat} index={i} />
          )}
        </div>
      </div>
    </section>);
};

export default StatsBar;
