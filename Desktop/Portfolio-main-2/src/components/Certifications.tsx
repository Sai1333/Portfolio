import { motion } from 'framer-motion';
import { Award } from 'lucide-react';

const certifications = [
  "Oracle Cloud Infrastructure 2021 Certified Architect Professional",
  "AWS Academy Graduate - AWS Academy Cloud Architecting",
  "Microsoft Certified: Azure Fundamentals",
  "Oracle Certified Foundations Associate",
  "Advanced RPA Professional",
];

export default function Certifications() {
  return (
    <section className="py-24 bg-gradient-to-br from-black via-neutral-900 to-black relative overflow-hidden">
      {/* Soft motion gray-gold glows in background */}
      <motion.div
        className="absolute inset-0 pointer-events-none z-0"
        style={{
          background:
            'radial-gradient(ellipse 40% 28% at 17% 70%, #b3a17929 0%, transparent 85%),' +
            'radial-gradient(ellipse 32% 19% at 86% 24%, #8c866e24 0%, transparent 80%)',
        }}
        animate={{
          backgroundPosition: [
            "0% 0%, 100% 100%",
            "11% 14%, 88% 88%",
            "18% 0%, 81% 100%",
            "0% 0%, 100% 100%",
          ]
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />

      <div className="max-w-6xl mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <Award className="w-16 h-16 mx-auto text-yellow-400 mb-4 drop-shadow-lg" />
          <h2 className="text-4xl md:text-5xl font- text-white font-serif mb-4 bg-gradient-to-r from-gray-200 via-yellow-200 to-gray-200 bg-clip-text text-transparent">
            Certifications
          </h2>
          <motion.div
            className="h-1 bg-gradient-to-r from-yellow-400 via-neutral-400 to-yellow-400 rounded-full mx-auto"
            initial={{ width: 0 }}
            whileInView={{ width: "180px" }}
            transition={{ duration: 1.1 }}
          />
        </motion.div>

        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-3">
          {certifications.map((cert, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30, scale: 0.95, rotate: -1 }}
              whileInView={{ opacity: 1, y: 0, scale: 1, rotate: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.77, delay: index * 0.12, type: "spring" }}
              whileHover={{
                scale: 1.035,
                rotate: 1,
                boxShadow: "0 9px 48px 0 rgba(180,165,120,0.14)",
                borderColor: "#d6ba77",
              }}
              className="relative group"
            >
              {/* Glowing border */}
              <motion.div
                animate={{
                  opacity: [0.09, 0.19, 0.09],
                  scale: [1, 1.025, 1],
                  rotate: [0, 0.3, -0.3, 0]
                }}
                transition={{
                  duration: 8,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
                className="absolute inset-0 rounded-2xl border-2 border-yellow-300 opacity-15 blur-lg pointer-events-none"
              />
              {/* Card */}
              <div className="relative z-10 border border-gray-700/80 rounded-2xl bg-gradient-to-br from-[#161616] via-[#232323] to-[#101010] p-7 shadow-xl hover:shadow-[0_0_40px_rgba(180,165,120,0.13)] transition duration-500 skew-y-[-2]">
                <div className="flex flex-col items-center justify-center h-full gap-3 text-center">
                  <Award className="w-9 h-9 text-yellow-400 drop-shadow-lg mb-2" />
                  <p className="text-gray-200 text-base leading-relaxed font-medium font-serif">{cert}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
