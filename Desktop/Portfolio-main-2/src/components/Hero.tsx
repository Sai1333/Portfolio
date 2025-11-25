import { motion } from 'framer-motion';
import { GraduationCap, Briefcase, Code2, Mail, Github, Linkedin, FileText } from 'lucide-react';
import BackgroundAnimation from './BackgroundAnimation';

export default function Hero() {
  return (
    <section className="min-h-screen relative flex items-center justify-center bg-black text-white p-8 overflow-hidden font-body">
      <BackgroundAnimation />

      {/* Floating premium shapes (subtle slate/indigo tones) */}
      <motion.div
        className="absolute top-10 left-10 w-28 h-28 border-2 border-indigo-400/25 rounded-full"
        animate={{ y: [0, -25, 0], rotate: [0, 180, 360] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute bottom-12 right-12 w-20 h-20 bg-slate-500/20 rounded-xl"
        animate={{ y: [0, 25, 0], rotate: [0, -180, -360] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute top-1/4 right-12 w-14 h-14 border-2 border-violet-400/25"
        animate={{ x: [0, -20, 0], rotate: [0, 360] }}
        transition={{ duration: 12, repeat: Infinity, ease: 'linear' }}
      />

      <motion.div
        initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}
        className="max-w-4xl mx-auto text-center z-10"
      >
        {/* Name */}
        <motion.div initial={{ scale: 0.5, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.8, ease: 'easeOut' }} className="mb-6">
          <motion.h1
            className="text-6xl md:text-7xl font-luxury tracking-tight mb-2
                       bg-gradient-to-r from-[#3A4D8F] via-[#D9D9D9] to-[#6A5ACD]
                       bg-[length:200%_200%] bg-clip-text text-transparent
                       drop-shadow-[0_0_15px_rgba(106,90,205,0.6)]"
            animate={{ backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'] }}
            transition={{ duration: 7, repeat: Infinity, ease: 'linear' }}
          >
            Sai Deepak Tumu
          </motion.h1>

          {/* Divider updated to cool silver/indigo */}
          <motion.div
            className="h-1 bg-gradient-to-r from-[#B0B8C1] via-[#D9D9D9] to-[#6A5ACD] rounded-full mx-auto"
            initial={{ width: 0 }} animate={{ width: '70%' }} transition={{ duration: 1, delay: 0.5 }}
          />
        </motion.div>

        {/* Tagline (no gold; cohesive cool palette) */}
        <motion.p
          className="text-xl md:text-2xl text-gray-300 mb-8"
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.8 }}
        >
          <span className="font-luxury text-[#C9D1D9]">AI &amp; ML Developer</span>{" | "}
          <span className="font-luxury text-[#B0B8C1]">Full Stack Engineer</span>{" | "}
          <span className="font-luxury text-[#AEB4FF]">Cloud Engineer</span>
        </motion.p>

        {/* Social Icons */}
        <motion.div
          className="flex justify-center gap-6 mb-8"
          initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.8, duration: 0.6 }}
        >
          <motion.a
            href="https://github.com/Sai1333" target="_blank" rel="noopener noreferrer"
            whileHover={{ scale: 1.2, rotate: 360, color: '#AEB4FF' }}
            whileTap={{ scale: 0.9 }}
            className="text-white/90 hover:text-indigo-300 transition-colors duration-300"
          >
            <Github className="w-10 h-10" />
          </motion.a>
          <motion.a
            href="https://www.linkedin.com/in/sai-deepak-tumu-99b3a534b" target="_blank" rel="noopener noreferrer"
            whileHover={{ scale: 1.2, rotate: -360, color: '#8FB7FF' }}
            whileTap={{ scale: 0.9 }}
            className="text-white/90 hover:text-sky-300 transition-colors duration-300"
          >
            <Linkedin className="w-10 h-10" />
          </motion.a>
        </motion.div>

        {/* Transparent Buttons with shimmering gradient TEXT */}
        <motion.div
          className="flex flex-wrap justify-center gap-4"
          initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.8 }}
        >
          {[
            { href: '#education', icon: GraduationCap, text: 'Education' },
            { href: '#experience', icon: Briefcase, text: 'Experience' },
            { href: '#projects', icon: Code2, text: 'Projects' },
            { href: '#contact', icon: Mail, text: 'Contact' },
            { href: 'https://drive.google.com/file/d/1vBRtj8yfSBjjM6npQCUgseQtoQririWO/view?usp=drivesdk', icon: FileText, text: 'Resume', external: true }
          ].map((item, index) => (
            <motion.a
              key={index}
              href={item.href}
              target={item.external ? '_blank' : undefined}
              rel={item.external ? 'noopener noreferrer' : undefined}
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.2 + index * 0.1 }}
              whileHover={{ scale: 1.1, y: -5, boxShadow: '0 10px 25px rgba(255,255,255,0.20)' }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center space-x-2 px-6 py-3 rounded-full border border-white/40 bg-transparent backdrop-blur-[2px]
                         hover:bg-white/10 transition-all duration-300"
            >
              <item.icon className="w-5 h-5 text-white/80" />
              {/* shimmering gradient text for buttons */}
              <motion.span
                className="font-medium bg-gradient-to-r from-[#3A4D8F] via-[#D9D9D9] to-[#6A5ACD]
                           bg-[length:200%_200%] bg-clip-text text-transparent drop-shadow-[0_0_10px_rgba(106,90,205,0.45)]"
                animate={{ backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'] }}
                transition={{ duration: 7, repeat: Infinity, ease: 'linear' }}
              >
                {item.text}
              </motion.span>
            </motion.a>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}
