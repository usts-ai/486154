import React from "react";
import { motion } from "framer-motion";
import { footerLinks, socialLinks, partners } from "../data/mockData";

const Footer: React.FC = () => {
  return (
    <footer className="relative bg-[#001428] border-t border-white/5 overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#40E0D0]/30 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-10 mb-16">
          <div className="lg:col-span-2">
            <a href="#accueil" className="flex items-center gap-2 mb-6 group">
              <motion.div
                whileHover={{ rotate: 180 }}
                transition={{ duration: 0.5 }}
                className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#00C9FF] to-[#92FE9D] flex items-center justify-center"
              >
                <span className="text-[#002D62] font-black text-sm">NX</span>
              </motion.div>
              <span className="text-white font-bold text-lg">
                Nexus<span className="text-[#40E0D0]">Trade</span>
              </span>
            </a>
            <p className="text-white/40 text-sm leading-relaxed max-w-sm mb-6">
              La marketplace B2B nouvelle generation, propulsee par l intelligence artificielle
              pour connecter acheteurs et fournisseurs du monde entier.
            </p>
            <div className="flex gap-3">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  whileHover={{ scale: 1.15, y: -3 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-white/50 hover:text-[#40E0D0] hover:border-[#40E0D0]/30 transition-colors"
                  aria-label={social.label}
                >
                  <span className="text-xs font-bold">{social.label.slice(0, 2)}</span>
                </motion.a>
              ))}
            </div>
          </div>

          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="text-white font-semibold text-sm mb-4 capitalize">
                {category === "plateforme" ? "Plateforme" : category === "entreprise" ? "Entreprise" : "Legal"}
              </h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <motion.a
                      href={link.href}
                      whileHover={{ x: 4, color: "rgba(64,224,208,1)" }}
                      className="text-white/40 text-sm hover:text-[#40E0D0] transition-colors inline-block"
                    >
                      {link.label}
                    </motion.a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-white/5 pt-8 mb-8">
          <p className="text-white/30 text-xs text-center mb-4 uppercase tracking-widest">
            Ils nous font confiance
          </p>
          <div className="flex flex-wrap justify-center gap-6 sm:gap-10">
            {partners.map((name, i) => (
              <motion.span
                key={name}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 0.3 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ opacity: 0.8, scale: 1.05 }}
                className="text-white text-sm font-bold tracking-widest cursor-default"
              >
                {name}
              </motion.span>
            ))}
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8 border-t border-white/5">
          <p className="text-white/30 text-xs">
            2026 NexusTrade. Tous droits reserves.
          </p>
          <div className="flex items-center gap-2">
            <motion.span
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="w-2 h-2 rounded-full bg-[#92FE9D]"
            />
            <span className="text-white/30 text-xs">Tous les systemes operationnels</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
