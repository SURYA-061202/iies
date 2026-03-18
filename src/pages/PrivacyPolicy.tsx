import Header from "../components/Header";
import Footer from "../components/Footer";
import { motion } from "framer-motion";

const PrivacyPolicy = () => {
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
          <h1 className="font-heading text-4xl lg:text-6xl font-bold mb-12 uppercase tracking-tighter">Privacy Policy</h1>
          <div className="prose prose-zinc max-w-none text-zinc-600 space-y-8">
            <section>
              <h2 className="text-2xl font-bold text-black uppercase tracking-tight mb-4">1. Information We Collect</h2>
              <p>We collect information that you provide directly to us, including when you fill out a contact form, request a technical audit, or communicate with us via email.</p>
            </section>
            <section>
              <h2 className="text-2xl font-bold text-black uppercase tracking-tight mb-4">2. How We Use Your Information</h2>
              <p>We use the information we collect to provide, maintain, and improve our services, to respond to your comments and questions, and to send you technical notices and updates.</p>
            </section>
            <section>
              <h2 className="text-2xl font-bold text-black uppercase tracking-tight mb-4">3. Data Security</h2>
              <p>We take reasonable measures to help protect information about you from loss, theft, misuse and unauthorized access, disclosure, alteration and destruction.</p>
            </section>
          </div>
        </motion.div>
      </main>
      <Footer />
    </div>
  );
};

export default PrivacyPolicy;
