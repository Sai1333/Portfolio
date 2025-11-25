import { motion } from 'framer-motion';
import { UserCircle, Sparkle, Focus, Target } from 'lucide-react';

export default function About() {
  const highlights = [
    { icon: Sparkle, text: "Passionate about Innovation", color: "text-yellow-400" },
    { icon: Focus, text: "Strategic Execution Architect", color: "text-blue-400" },
    { icon: Target, text: "Vision for Scalable Systems", color: "text-green-400" }
  ];

  return (
    <section className="py-20 bg-black relative overflow-hidden">
      {/* Motion background */}
      <motion.div
        className="absolute inset-0 z-0"
        style={{
          backgroundImage:
            "radial-gradient(circle at 30% 30%, rgba(253, 224, 71, 0.1) 0%, transparent 60%), radial-gradient(circle at 70% 70%, rgba(192, 132, 252, 0.07) 0%, transparent 60%)",
        }}
        animate={{ backgroundPosition: ['0% 0%', '100% 100%', '0% 0%'] }}
        transition={{ duration: 15, repeat: Infinity }}
      />

      <div className="max-w-6xl mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <motion.div
            whileHover={{ rotate: 360, scale: 1.1 }}
            transition={{ duration: 0.6 }}
            className="inline-block bg-gray-800 p-4 rounded-full shadow-xl"
          >
            <UserCircle className="w-16 h-16 text-purple-400" />
          </motion.div>
          <motion.h2
            className="text-4xl font- text-white mt-4"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            About Me
          </motion.h2>
          <motion.div
            className="h-1 bg-gradient-to-r from-purple-500 to-yellow-500 rounded-full mx-auto mt-4"
            initial={{ width: 0 }}
            whileInView={{ width: "100px" }}
            transition={{ duration: 0.8, delay: 0.4 }}
          />
        </motion.div>

        {/* Highlights */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          {highlights.map((highlight, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              whileHover={{
                scale: 1.05,
                boxShadow: '0 12px 25px rgba(0,0,0,0.4)',
              }}
              className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl p-6 text-center border border-gray-700 hover:border-purple-500 transition-all duration-300"
            >
              <div className="flex justify-center mb-4">
                <highlight.icon className={`w-12 h-12 ${highlight.color}`} />
              </div>
              <p className="text-white font-semibold">{highlight.text}</p>
            </motion.div>
          ))}
        </div>

        {/* Summary */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="bg-gradient-to-br from-gray-900 to-black rounded-2xl p-8 shadow-2xl border border-gray-700"
        >
          <div className="prose prose-invert max-w-none">
            {[
              "Hello, I’m Sai Deepak Tumu, a Full-Stack Engineer and AI enthusiast, currently pursuing my Master’s in Computer Science at Rowan University, New Jersey.",
              "I hold a Bachelor’s degree in Computer Science and Engineering from KL University, where I specialized in building intelligent systems using machine learning, automation, and full-stack development.",
              "Professionally, I am working as an SRE Intern at DBS Tech, contributing to the reliability and scalability of enterprise infrastructure. I’ve also gained hands-on experience through internships at AICTE AWS and NIELIT, where I worked on cloud architecture, DevOps, and web technologies.",
              "I’m deeply passionate about exploring the evolving landscape of technology — from AI and cloud engineering to modern software development practices. I enjoy architecting robust systems, crafting intuitive user experiences, and writing clean, maintainable code.",
              "A quick learner with a growth mindset, I’m driven by curiosity, collaboration, and the challenge of solving real-world problems.",
              "Thank you for visiting my profile. I’m always open to meaningful connections — feel free to reach out!"
            ].map((paragraph, index) => (
              <motion.p
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-gray-300 text-lg leading-relaxed mb-6 hover:text-gray-100 transition-colors duration-300"
              >
                {paragraph}
              </motion.p>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
