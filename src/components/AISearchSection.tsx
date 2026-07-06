import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const searchSuggestions = [
  "Capteurs de temperature ATEX zone 1, livraison sous 48h",
  "Equipements de manutention 5 tonnes, certification CE",
  "Composants electroniques resistants aux vibrations",
];

const AISearchSection: React.FC = () => {
  const [query, setQuery] = useState("");
  const [isSearching, setIsSearching] = useState(false);
  const [showResults, setShowResults] = useState(false);
  const [activeTab, setActiveTab] = useState<"text" | "image">("text");

  const handleSearch = () => {
    if (!query.trim()) return;
    setIsSearching(true);
    setShowResults(false);
    setTimeout(() => {
      setIsSearching(false);
      setShowResults(true);
    }, 1800);
  };

  return (
    <section id="recherche-ia" className="relative py-24 sm:py-32 bg-[#0a1628] overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#40E0D0]/50 to-transparent" />
      <div className="absolute top-1/2 right-0 w-72 h-72 bg-[#7B1FA2]/15 rounded-full blur-[100px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="text-[#40E0D0] text-sm font-semibold tracking-widest uppercase mb-4 block">
            Intelligence artificielle
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white mb-6">
            Recherche qui{" "}
            <span className="bg-gradient-to-r from-[#00C9FF] to-[#92FE9D] bg-clip-text text-transparent">
              comprend
            </span>{" "}
            vos besoins
          </h2>
          <p className="text-white/50 max-w-2xl mx-auto text-base sm:text-lg">
            Formulez des requetes complexes en langage naturel ou televersez une image.
            Notre IA analyse, compare et recommande les meilleures offres du marche B2B.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="max-w-3xl mx-auto"
        >
          <div className="flex gap-2 mb-4 justify-center">
            {(["text", "image"] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${
                  activeTab === tab
                    ? "bg-gradient-to-r from-[#00C9FF] to-[#92FE9D] text-[#002D62]"
                    : "text-white/60 hover:text-white border border-white/10"
                }`}
              >
                {tab === "text" ? "Recherche textuelle" : "Recherche par image"}
              </button>
            ))}
          </div>

          <div className="relative bg-[#002D62]/60 backdrop-blur-xl border border-white/10 rounded-3xl p-4 sm:p-6 shadow-2xl">
            {activeTab === "text" ? (
              <div className="flex flex-col sm:flex-row gap-3">
                <div className="flex-1 relative">
                  <div className="absolute left-4 top-1/2 -translate-y-1/2">
                    <svg className="w-5 h-5 text-[#40E0D0]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                  </div>
                  <input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && handleSearch()}
                    placeholder="Ex: Robinetterie industrielle inox 316L, pression 40 bars..."
                    className="w-full pl-12 pr-4 py-4 bg-white/5 border border-white/10 rounded-2xl text-white placeholder-white/30 text-sm sm:text-base focus:outline-none focus:border-[#40E0D0]/50 transition-colors"
                  />
                </div>
                <motion.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={handleSearch}
                  className="px-8 py-4 bg-gradient-to-r from-[#007BFF] to-[#7B1FA2] text-white font-semibold rounded-2xl text-sm sm:text-base whitespace-nowrap"
                >
                  {isSearching ? "Analyse en cours..." : "Rechercher avec IA"}
                </motion.button>
              </div>
            ) : (
              <div className="border-2 border-dashed border-white/20 rounded-2xl p-8 sm:p-12 text-center hover:border-[#40E0D0]/40 transition-colors cursor-pointer">
                <motion.div
                  animate={{ y: [0, -5, 0] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-[#7B1FA2]/30 to-[#007BFF]/30 flex items-center justify-center"
                >
                  <svg className="w-8 h-8 text-[#40E0D0]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </motion.div>
                <p className="text-white/70 text-sm sm:text-base mb-2">
                  Glissez une image ou cliquez pour importer
                </p>
                <p className="text-white/30 text-xs">PNG, JPG jusqu a 10 Mo</p>
              </div>
            )}

            <div className="mt-4 flex flex-wrap gap-2">
              {searchSuggestions.map((s, i) => (
                <motion.button
                  key={i}
                  whileHover={{ scale: 1.03, backgroundColor: "rgba(64,224,208,0.15)" }}
                  onClick={() => { setQuery(s); setActiveTab("text"); }}
                  className="px-3 py-1.5 text-xs text-white/50 bg-white/5 rounded-full border border-white/5 hover:border-[#40E0D0]/30 transition-colors"
                >
                  {s.length > 45 ? s.slice(0, 45) + "..." : s}
                </motion.button>
              ))}
            </div>

            <AnimatePresence>
              {isSearching && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="mt-6 overflow-hidden"
                >
                  <div className="flex items-center gap-3 p-4 bg-white/5 rounded-2xl">
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
                      className="w-6 h-6 border-2 border-[#40E0D0] border-t-transparent rounded-full"
                    />
                    <div className="flex-1">
                      <p className="text-white text-sm font-medium">Agent IA en analyse...</p>
                      <p className="text-white/40 text-xs mt-1">
                        Comparaison de 12 400 references dans 847 categories
                      </p>
                    </div>
                  </div>
                  <div className="mt-3 space-y-2">
                    {["Analyse semantique", "Filtrage par compatibilite", "Scoring fournisseurs"].map((step, i) => (
                      <motion.div
                        key={step}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.4 }}
                        className="flex items-center gap-2 text-white/50 text-xs"
                      >
                        <motion.span
                          animate={{ scale: [1, 1.3, 1] }}
                          transition={{ delay: i * 0.4, duration: 0.5 }}
                          className="w-1.5 h-1.5 rounded-full bg-[#92FE9D]"
                        />
                        {step}
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <AnimatePresence>
              {showResults && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="mt-6 space-y-3"
                >
                  <p className="text-[#40E0D0] text-sm font-medium">3 resultats pertinents trouves</p>
                  {[
                    { name: "Robinetterie Inox 316L Pro", match: 97, price: "2 340 EUR", delay: "24h" },
                    { name: "Vanne a boisseau spherique ATEX", match: 91, price: "1 890 EUR", delay: "48h" },
                    { name: "Kit robinetterie industrielle complete", match: 88, price: "4 560 EUR", delay: "72h" },
                  ].map((r, i) => (
                    <motion.div
                      key={r.name}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.15 }}
                      whileHover={{ scale: 1.01, borderColor: "rgba(64,224,208,0.4)" }}
                      className="flex items-center justify-between p-4 bg-white/5 border border-white/10 rounded-2xl cursor-pointer transition-colors"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#007BFF] to-[#40E0D0] flex items-center justify-center shrink-0">
                          <span className="text-white text-xs font-bold">{r.match}%</span>
                        </div>
                        <div className="min-w-0">
                          <p className="text-white text-sm font-medium truncate">{r.name}</p>
                          <p className="text-white/40 text-xs">Livraison {r.delay}</p>
                        </div>
                      </div>
                      <span className="text-[#92FE9D] text-sm font-semibold shrink-0 ml-2">{r.price}</span>
                    </motion.div>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AISearchSection;
