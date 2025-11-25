import { motion } from 'framer-motion';
import { Briefcase } from 'lucide-react';

export default function Experience() {
  const experiences = [
    {
      title: "Site Reliability Engineer",
      company: "DBS Tech, Hyderabad",
      period: "Feb 2022 – May 2023",
      bullets: [
        "Designed and implemented intelligent monitoring strategies using Prometheus and Grafana, enhancing anomaly detection capabilities.",
        "Optimized deployment workflows for high-scale systems and contributed to internal tooling for observability and SRE operations.",
        "Engineered Bitbucket/Confluence API enhancements to enable smoother internal analytics and data flow across platforms.",
        "Collaborated with platform teams to improve service scalability and resiliency, reducing incident rate by ~15%."
      ]
    },
    {
      title: "Cloud Engineer",
      company: "AICTE",
      period: "Oct 2021 – Dec 2021",
      bullets: [
        "Developed and deployed serverless applications using AWS Lambda, resulting in a 40% improvement in cloud performance.",
        "Implemented job scheduling and resource management strategies, leading to a reduction in infrastructure costs.",
        "Optimized AWS S3 and Glacier storage systems, enhancing data durability and reducing retrieval times."
      ]
    },
    {
      title: "Web Developer",
      company: "NIELIT",
      period: "Aug 2021 – Oct 2021",
      bullets: [
        "Developed a Python-based web application using Django, significantly enhancing user experience and functionality.",
        "Enhanced backend efficiency by 30% through strategic implementation of caching mechanisms, asynchronous processing, and automated CI/CD workflows.",
        "Built UI dashboards for monitoring sensor data using Streamlit and Matplotlib."
      ]
    }
  ];

  return (
    <section id="experience" className="py-20 bg-gradient-to-br from-black via-gray-950 to-black relative overflow-hidden">
      {/* Subtle animated emerald green background */}
      <motion.div
        className="absolute inset-0 pointer-events-none z-0"
        animate={{
          background: [
            "radial-gradient(circle at 25% 75%, #2dd4bf22 0%, transparent 60%), radial-gradient(circle at 80% 35%, #2dd4bf33 0%, transparent 70%)",
            "radial-gradient(circle at 65% 45%, #34d39922 0%, transparent 60%), radial-gradient(circle at 15% 80%, #2dd4bf33 0%, transparent 70%)"
          ]
        }}
        transition={{ duration: 16, repeat: Infinity, repeatType: "mirror" }}
      />

      <div className="max-w-6xl mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <Briefcase className="w-16 h-16 mx-auto text-[#2dd4bf] mb-4 drop-shadow-lg" />
          <h2 className="text-4xl font- text-white font-serif">Work Experience</h2>
          <motion.div
            className="h-1 bg-gradient-to-r from-[#2dd4bf] to-[#34d399] rounded-full mx-auto mt-4"
            initial={{ width: 0 }}
            whileInView={{ width: "120px" }}
            transition={{ duration: 0.6, delay: 0.3 }}
          />
        </motion.div>

        <div className="space-y-14">
          {experiences.map((exp, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 40, scale: 0.96 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: idx * 0.15 }}
              className="relative group"
            >
              {/* Soft emerald border glow */}
              <motion.div
                animate={{
                  opacity: [0.09, 0.20, 0.09],
                  scale: [1, 1.03, 1],
                  rotate: [0, 1, -1, 0]
                }}
                transition={{
                  duration: 8,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
                className="absolute inset-0 rounded-3xl border-2 border-[#2dd4bf] opacity-10 blur-xl pointer-events-none"
              />
              {/* Card content */}
              <div className="relative z-10 border border-[#203036] rounded-3xl bg-gradient-to-br from-[#101415] to-[#171d1d] p-8 shadow-2xl hover:shadow-[0_0_40px_rgba(52,211,153,0.09)] transition duration-500">
                <div className="flex flex-col sm:flex-row justify-between items-start mb-4">
                  <div>
                    <h3 className="text-2xl font-semibold text-white font-serif">{exp.title}</h3>
                    <p className="text-[#2dd4bf] text-base">{exp.company}</p>
                  </div>
                  <p className="text-gray-400 text-sm mt-2 sm:mt-0">{exp.period}</p>
                </div>
                <ul className="space-y-3 text-gray-300 text-[16px] leading-relaxed font-[500]">
                  {exp.bullets.map((point, i) => (
                    <li key={i} className="flex items-start">
                      <span className="text-[#2dd4bf] mr-2 text-xl font-bold">•</span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
