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

function StatItem({ stat, index, isHome }: {stat: typeof stats[0];index: number;isHome?: boolean;}) {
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
      className="text-center py-10 md:py-14"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}>
      
      <span className={`font-heading text-4xl md:text-5xl lg:text-6xl font-bold tabular-nums tracking-tight transition-colors duration-500 ${isHome ? "text-white" : "text-black"}`}>
        {stat.prefix || ""}{displayValue}{stat.suffix}
      </span>
      <p className={`text-sm mt-3 font-medium transition-colors duration-500 ${isHome ? "text-white/40" : "text-zinc-500"}`}>
        {stat.label}
      </p>
    </motion.div>);

}

const StatsBar = ({ isHome }: { isHome?: boolean }) => {
  return (
    <section className={`border-y transition-colors duration-500 ${isHome ? "bg-black border-white/10" : "bg-white border-zinc-100"}`}>
      <div className={`container-wide ${isHome ? "bg-black" : "bg-white"}`}>
        <div className="grid grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, i) =>
          <StatItem key={stat.label} stat={stat} index={i} isHome={isHome} />
          )}
        </div>
      </div>
    </section>);

};

export default StatsBar;