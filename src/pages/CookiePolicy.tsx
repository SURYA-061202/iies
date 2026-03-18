import Header from "../components/Header";
import Footer from "../components/Footer";
import { motion } from "framer-motion";

const CookiePolicy = () => {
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
          <h1 className="font-heading text-4xl lg:text-6xl font-bold mb-12 uppercase tracking-tighter">Cookie Policy</h1>
          <div className="prose prose-zinc max-w-none text-zinc-600 space-y-8">
            <section>
              <h2 className="text-2xl font-bold text-black uppercase tracking-tight mb-4">1. What are Cookies</h2>
              <p>Cookies are small text files that are placed on your computer by websites that you visit. They are widely used in order to make websites work, or work more efficiently.</p>
            </section>
            <section>
              <h2 className="text-2xl font-bold text-black uppercase tracking-tight mb-4">2. How We Use Cookies</h2>
              <p>We use cookies to understand how you use our website and to improve your experience. This includes keeping you logged in and remembering your preferences.</p>
            </section>
            <section>
              <h2 className="text-2xl font-bold text-black uppercase tracking-tight mb-4">3. Managing Cookies</h2>
              <p>You can change your cookie settings in your browser at any time. However, please note that disabling cookies may affect the functionality of our website.</p>
            </section>
          </div>
        </motion.div>
      </main>
      <Footer />
    </div>
  );
};

export default CookiePolicy;
