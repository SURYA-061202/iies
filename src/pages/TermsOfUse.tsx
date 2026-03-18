import Header from "../components/Header";
import Footer from "../components/Footer";
import { motion } from "framer-motion";

const TermsOfUse = () => {
  return (
    <div className="bg-white min-h-screen text-black selection:bg-black selection:text-white">
      <Header />
      <main className="container-wide pt-32 pb-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl"
        >
          <h1 className="font-heading text-4xl lg:text-6xl font-bold mb-12 uppercase tracking-tighter">Terms of Use</h1>
          <div className="prose prose-zinc max-w-none text-zinc-600 space-y-8">
            <section>
              <h2 className="text-2xl font-bold text-black uppercase tracking-tight mb-4">1. Acceptance of Terms</h2>
              <p>By accessing or using the IIES website, you agree to be bound by these Terms of Use and all applicable laws and regulations.</p>
            </section>
            <section>
              <h2 className="text-2xl font-bold text-black uppercase tracking-tight mb-4">2. Use License</h2>
              <p>Permission is granted to temporarily download one copy of the materials on IIES's website for personal, non-commercial transitory viewing only.</p>
            </section>
            <section>
              <h2 className="text-2xl font-bold text-black uppercase tracking-tight mb-4">3. Disclaimer</h2>
              <p>The materials on IIES's website are provided on an 'as is' basis. IIES makes no warranties, expressed or implied, and hereby disclaims and negates all other warranties.</p>
            </section>
          </div>
        </motion.div>
      </main>
      <Footer />
    </div>
  );
};

export default TermsOfUse;
