import React from "react";
import { motion } from "framer-motion";
import { steps } from "../data/mockData";

const HowItWorksSection: React.FC = () => {
  return (
    <section className="relative py-24 sm:py-32 bg-[#002D62] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16 sm:mb-20"
        >
          <span className="text-[#40E0D0] text-sm font-semibold tracking-widest uppercase mb-4 block">
            Comment ca marche
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white">
            De la recherche a la{" "}
            <span className="bg-gradient-to-r from-[#00C9FF] to-[#92FE9D] bg-clip-text text-transparent">
              transaction
            </span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 relative">
          <div className="hidden md:block absolute top-24 left-[16.67%] right-[16.67%] h-px bg-gradient-to-r from-[#40E0D0]/0 via-[#40E0D0]/50 to-[#40E0D0]/0" />

          {steps.map((step, i) => (
            <motion.div
              key={step.step}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="relative text-center"
            >
              <motion.div
                whileHover={{ scale: 1.1, rotate: 5 }}
                className="w-16 h-16 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-[#00C9FF] to-[#92FE9D] flex items-center justify-center relative z-10"
              >
                <span className="text-[#002D62] font-black text-lg">{step.step}</span>
              </motion.div>
              <h3 className="text-white text-xl font-bold mb-3">{step.title}</h3>
              <p className="text-white/50 text-sm leading-relaxed max-w-xs mx-auto">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="mt-16 sm:mt-20 rounded-3xl overflow-hidden border border-white/10"
        >
          <div className="grid lg:grid-cols-2">
            <div className="p-8 sm:p-12 flex flex-col justify-center">
              <h3 className="text-2xl sm:text-3xl font-black text-white mb-4">
                Paiements securises et conformes
              </h3>
              <p className="text-white/50 text-sm sm:text-base leading-relaxed mb-6">
                Notre passerelle de paiement B2B integre la facturation electronique,
                le scoring de credit et la conformite reglementaire pour des transactions
                en toute serenite.
              </p>
              <div className="flex flex-wrap gap-3">
                {["SEPA", "Virement", "Escrow", "Facturation"].map((tag) => (
                  <span
                    key={tag}
                    className="px-4 py-2 text-xs font-semibold text-[#40E0D0] bg-[#40E0D0]/10 border border-[#40E0D0]/20 rounded-full"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
            <div className="relative h-64 lg:h-auto min-h-[280px]">
              <img
                src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop"
                alt="Tableau de bord analytique"
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#002D62] via-[#002D62]/50 to-transparent lg:bg-gradient-to-l" />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default HowItWorksSection;
