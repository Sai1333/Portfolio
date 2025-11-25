import { motion } from 'framer-motion';
import { Code2, ExternalLink, Github } from 'lucide-react';
import { projects } from '../data/projects';

export default function Projects() {
  return (
    <section
      id="projects"
      className="py-24 bg-black relative overflow-hidden"
    >
      {/* Animated drifting violet glows */}
      <motion.div
        className="absolute inset-0 pointer-events-none z-0"
        style={{
          background:
            'radial-gradient(ellipse 50% 40% at 15% 40%, #a78bfa33 0%, transparent 70%),' +
            'radial-gradient(ellipse 40% 30% at 80% 75%, #8b5cf633 0%, transparent 70%)'
        }}
        animate={{
          backgroundPosition: [
            "0% 0%, 100% 100%",
            "10% 10%, 90% 90%",
            "20% 0%, 80% 100%",
            "0% 0%, 100% 100%",
          ]
        }}
        transition={{
          duration: 22,
          repeat: Infinity,
          ease: "linear"
        }}
      />

      <div className="max-w-6xl mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 70, scale: 0.97 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 1.1 }}
          className="text-center mb-16"
        >
          <motion.div
            whileHover={{ scale: 1.09, rotate: [0, -8, 8, 0] }}
            transition={{ duration: 0.6 }}
            className="inline-block"
          >
            <Code2 className="w-14 h-14 mx-auto text-indigo-200 mb-5 drop-shadow" />
          </motion.div>
          <motion.h2
            className="text-4xl md:text-5xl font-serif font- bg-gradient-to-r from-violet-200 via-violet-100 to-violet-300 bg-clip-text text-transparent tracking-tight drop-shadow-[0_2px_16px_rgba(168,139,250,0.25)"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.25 }}
          >
            Projects
          </motion.h2>
          <motion.div
            className="h-1 bg-gradient-to-r from-indigo-300 via-violet-400 to-indigo-300 rounded-full mx-auto mt-6"
            initial={{ width: 0 }}
            whileInView={{ width: "120px" }}
            transition={{ duration: 1.1, delay: 0.4 }}
          />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 70, scale: 0.97 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.6, delay: index * 0.13, type: "spring" }}
              whileHover={{
                y: -8,
                boxShadow: "0 14px 46px 0 rgba(167,139,250,0.13), 0 2px 6px 0 rgba(40,30,70,0.13)",
                borderColor: "#b7b1da",
                scale: 1.018
              }}
              className="bg-gradient-to-br from-[#18181f] via-[#232136] to-[#181723] border border-[#32264a] rounded-3xl overflow-hidden shadow-xl group transition-all duration-400"
            >
              <div className="relative h-56 overflow-hidden">
                <motion.img
                  src={project.imageUrl}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  style={{ filter: 'brightness(0.98) contrast(1.13)' }}
                />
                <div className="absolute top-4 right-4 flex space-x-2 z-10">
                  {/* Demo link: only show if present and not "#" */}
                  {project.demoLink && project.demoLink !== "#" && (
                    <a
                      href={project.demoLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-indigo-500 hover:bg-violet-700 bg-opacity-90 p-2 rounded-full shadow-xl transition"
                      title="View Demo"
                    >
                      <ExternalLink className="w-5 h-5 text-white" />
                    </a>
                  )}
                  {/* GitHub always visible */}
                  <a
                    href={project.repoLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-[#232946] hover:bg-indigo-800 bg-opacity-90 p-2 rounded-full shadow-lg transition"
                    title="View Source on GitHub"
                  >
                    <Github className="w-5 h-5 text-white" />
                  </a>
                </div>
                <motion.div
                  className="absolute inset-0 bg-gradient-to-t from-[#181623] via-transparent to-transparent opacity-0 group-hover:opacity-85 transition-opacity duration-300 pointer-events-none"
                />
              </div>

              <div className="p-7">
                <h3 className="text-2xl font-elegant font-bold mb-3 group-hover:text-indigo-200 transition-colors duration-300">
                  {project.title}
                </h3>
                <p className="text-gray-200/90 mb-5 leading-relaxed font-serif">{project.description}</p>
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((tech, techIndex) => (
                    <span
                      key={techIndex}
                      className="bg-gradient-to-br from-indigo-700 via-violet-800 to-indigo-900 text-indigo-100 px-3 py-1 rounded-full text-sm font-semibold shadow transition hover:scale-110"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
