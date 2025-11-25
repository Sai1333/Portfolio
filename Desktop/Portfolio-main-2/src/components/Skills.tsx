import { motion } from 'framer-motion';
import {
  Code2, Settings, Brain, LayoutDashboard, Users,
   CloudLightning,
} from 'lucide-react';

const skillData = [
  {
    category: 'Full Stack Development',
    icon: <LayoutDashboard className="w-7 h-7 text-violet-400" />,
    color: 'from-violet-600 to-indigo-700',
    skills: [
      { name: 'React.js', level: 95 },
      { name: 'Next.js', level: 92 },
      { name: 'HTML & CSS', level: 97 },
      { name: 'JavaScript', level: 96 },
      { name: 'Express.js', level: 93 },
      { name: 'REST APIs', level: 94 },
    ],
  },
  {
    category: 'Programming Languages',
    icon: <Code2 className="w-7 h-7 text-blue-400" />,
    color: 'from-blue-500 to-cyan-600',
    skills: [
      { name: 'Java', level: 95 },
      { name: 'Python', level: 94 },
      { name: 'TypeScript', level: 93 },
      { name: 'SQL', level: 98 },
      { name: 'C++', level: 93 },
      { name: 'C', level: 95 },
    ],
  },
  {
    category: 'AI & Machine Learning',
    icon: <Brain className="w-7 h-7 text-purple-400" />,
    color: 'from-purple-600 to-fuchsia-700',
    skills: [
      { name: 'TensorFlow', level: 80 },
      { name: 'OpenCV', level: 85 },
      { name: 'Scikit-learn', level: 85 },
      { name: 'Pandas/Numpy', level: 90 },
      { name: 'Matplotlib', level: 88 },
    ],
  },
  {
    category: 'Cloud & DevOps',
    icon: <CloudLightning className="w-7 h-7 text-yellow-400" />,
    color: 'from-yellow-500 to-orange-500',
    skills: [
      { name: 'AWS', level: 95 },
      { name: 'Azure', level: 92 },
      { name: 'Gcp', level: 94 },
      { name: 'Docker', level: 90 },
      { name: 'CI/CD', level: 90 },
    ],
  },
  {
    category: 'Tools & Platforms',
    icon: <Settings className="w-7 h-7 text-pink-400" />,
    color: 'from-pink-500 to-rose-600',
    skills: [
      { name: 'VS Code', level: 95 },
      { name: 'Git/GitHub', level: 90},
      { name: 'Postman', level: 85 },
      { name: 'Selenium', level: 80 },
    ],
  },
  {
    category: 'Soft Skills',
    icon: <Users className="w-7 h-7 text-emerald-400" />,
    color: 'from-emerald-500 to-green-600',
    skills: [
      { name: 'Problem Solving', level: 95 },
      { name: 'Teamwork', level: 90 },
      { name: 'Adaptability', level: 90 },
      { name: 'Communication', level: 92 },
    ],
  },
];

export default function Skills() {
  return (
    <section className="py-24 bg-black relative overflow-hidden">
      {/* Animated motion background */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 40% 30% at 20% 40%, #6b46c133 0%, transparent 70%),' +
            'radial-gradient(ellipse 40% 30% at 80% 70%, #4f46e533 0%, transparent 70%)',
        }}
        animate={{
          backgroundPosition: ['0% 0%', '15% 10%', '0% 0%'],
        }}
        transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
      />

      <div className="max-w-6xl mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font text-white font-serif mb-4 bg-gradient-to-r from-violet-200 via-white to-indigo-300 bg-clip-text text-transparent">
            Skills
          </h2>
          <motion.div
            className="h-1 bg-gradient-to-r from-violet-400 via-indigo-400 to-violet-400 rounded-full mx-auto"
            initial={{ width: 0 }}
            whileInView={{ width: '160px' }}
            transition={{ duration: 1 }}
          />
        </motion.div>

        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
          {skillData.map((cat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: idx * 0.15 }}
              className="bg-gradient-to-br from-[#1a1a1f] to-[#121217] border border-gray-700/40 rounded-3xl p-6 shadow-xl hover:shadow-violet-900/20 transition-all duration-500"
            >
              <div className="flex items-center gap-4 mb-4">
                <div className={`p-3 rounded-xl bg-gradient-to-br ${cat.color}`}>
                  {cat.icon}
                </div>
                <h3 className="text-xl font-semibold text-white">{cat.category}</h3>
              </div>

              <div className="space-y-4">
                {cat.skills.map((skill, i) => (
                  <div key={i}>
                    <div className="flex justify-between text-sm text-gray-300 mb-1">
                      <span>{skill.name}</span>
                      <span>{skill.level}%</span>
                    </div>
                    <div className="w-full bg-gray-800 rounded-full h-2">
                      <motion.div
                        className={`h-full rounded-full bg-gradient-to-r ${cat.color}`}
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        transition={{ duration: 1, delay: i * 0.1 }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
