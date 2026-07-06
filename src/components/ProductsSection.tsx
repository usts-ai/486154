import React, { useState } from "react";
import { motion } from "framer-motion";
import { products } from "../data/mockData";

const ProductsSection: React.FC = () => {
  const [hoveredId, setHoveredId] = useState<number | null>(null);

  return (
    <section id="catalogue" className="relative py-24 sm:py-32 bg-[#0a1628]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-12 sm:mb-16"
        >
          <div>
            <span className="text-[#40E0D0] text-sm font-semibold tracking-widest uppercase mb-4 block">
              Catalogue
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white">
              Produits{" "}
              <span className="bg-gradient-to-r from-[#00C9FF] to-[#92FE9D] bg-clip-text text-transparent">
                tendance
              </span>
            </h2>
          </div>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="self-start sm:self-auto px-6 py-3 text-sm font-semibold text-white border border-white/20 rounded-xl hover:bg-white/5 transition-colors"
          >
            Voir tout le catalogue
          </motion.button>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product, i) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              onMouseEnter={() => setHoveredId(product.id)}
              onMouseLeave={() => setHoveredId(null)}
              className="group relative bg-[#002D62]/40 border border-white/10 rounded-3xl overflow-hidden hover:border-[#40E0D0]/30 transition-all duration-300"
            >
              <div className="relative h-48 sm:h-52 overflow-hidden">
                <motion.img
                  src={product.image}
                  alt={product.name}
                  animate={{ scale: hoveredId === product.id ? 1.1 : 1 }}
                  transition={{ duration: 0.6 }}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#002D62] via-transparent to-transparent" />
                <span className="absolute top-4 left-4 px-3 py-1 text-xs font-semibold text-[#002D62] bg-gradient-to-r from-[#00C9FF] to-[#92FE9D] rounded-full">
                  {product.badge}
                </span>
              </div>
              <div className="p-5">
                <span className="text-[#40E0D0] text-xs font-medium">{product.category}</span>
                <h3 className="text-white font-bold mt-1 mb-2 text-sm sm:text-base line-clamp-2">
                  {product.name}
                </h3>
                <p className="text-white/40 text-xs mb-3">{product.supplier}</p>
                <div className="flex items-center justify-between">
                  <span className="text-white font-bold text-sm sm:text-base">{product.price}</span>
                  <div className="flex items-center gap-1">
                    <svg className="w-4 h-4 text-[#FFD700]" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                    <span className="text-white/60 text-xs">{product.rating}</span>
                  </div>
                </div>
              </div>
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: hoveredId === product.id ? 1 : 0, y: hoveredId === product.id ? 0 : 10 }}
                className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-[#002D62] to-transparent"
              >
                <button className="w-full py-2.5 text-sm font-semibold text-[#002D62] bg-gradient-to-r from-[#00C9FF] to-[#92FE9D] rounded-xl">
                  Voir le produit
                </button>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductsSection;
