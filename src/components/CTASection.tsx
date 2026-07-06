import React from "react";
import { motion } from "framer-motion";

const CTASection: React.FC = () => {
  return (
    <section id="tarifs" className="relative py-24 sm:py-32 bg-[#0a1628] overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-gradient-to-r from-[#007BFF]/20 via-[#7B1FA2]/20 to-[#40E0D0]/20 rounded-full blur-[120px]" />
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white mb-6 leading-tight">
            Pret a revolutionner vos{" "}
            <span className="bg-gradient-to-r from-[#00C9FF] to-[#92FE9D] bg-clip-text text-transparent">
              achats professionnels
            </span>{" "}
            ?
          </h2>
          <p className="text-white/50 text-base sm:text-lg mb-10 max-w-2xl mx-auto">
            Rejoignez plus de 12 000 entreprises qui font confiance a NexusTrade
            pour optimiser leurs transactions B2B grace a l intelligence artificielle.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <motion.button
              whileHover={{ scale: 1.05, boxShadow: "0 0 40px rgba(0,201,255,0.4)" }}
              whileTap={{ scale: 0.95 }}
              className="px-10 py-4 text-[#002D62] font-bold bg-gradient-to-r from-[#00C9FF] to-[#92FE9D] rounded-2xl text-base"
            >
              Creer un compte gratuit
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-10 py-4 text-white font-semibold border border-white/20 rounded-2xl text-base hover:bg-white/5 transition-colors"
            >
              Contacter les ventes
            </motion.button>
          </div>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="mt-8 text-white/30 text-sm"
          >
            Essai gratuit 30 jours. Sans carte bancaire. Annulation a tout moment.
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
};

export default CTASection;
