import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { GraduationCap } from 'lucide-react';

export default function Education() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let particles: { x: number; y: number; radius: number; dx: number; dy: number }[] = [];

    const initParticles = () => {
      particles = Array.from({ length: 60 }).map(() => ({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        radius: Math.random() * 1.8 + 0.5,
        dx: Math.random() * 0.3 - 0.15,
        dy: Math.random() * 0.3 - 0.15,
      }));
    };

    const draw = () => {
      if (!ctx || !canvas) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = '#facc15';

      particles.forEach((p) => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fill();
        p.x += p.dx;
        p.y += p.dy;
        if (p.x < 0 || p.x > canvas.width) p.dx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.dy *= -1;
      });

      requestAnimationFrame(draw);
    };

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      initParticles();
    };

    resize();
    window.addEventListener('resize', resize);
    draw();
    return () => window.removeEventListener('resize', resize);
  }, []);

  const education = [
    {
      school: 'Rowan University',
      degree: 'Master of Science in Computer Science',
      date: 'Jan 2024 – Dec 2025',
      location: 'New Jersey, USA',
      courses: 'Artificial Intelligence,MachineLearning,DeepLearning,Cloud Computing,Devops,Data Engineering,System Design, Cybersecurity'
    },
    {
      school: 'KL University',
      degree: 'B.Tech in Computer Science and Engineering',
      date: 'June 2019 – May 2023',
      location: 'Hyderabad, India',
      courses: 'Data Structures, Python Programming, DBMS, AI & ML, Java ,Cloud, Devops,Cyber security,Computer Networks'
    }
  ];

  return (
    <section id="education" className="relative py-24 bg-black overflow-hidden">
      {/* Background particle canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full z-0 opacity-10" />

      <div className="max-w-6xl mx-auto px-4 relative z-10">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <GraduationCap className="w-16 h-16 mx-auto text-amber-400 mb-4" />
          <h2 className="text-4xl font- text-white font-serif tracking-wide">
            Education
          </h2>
          <motion.div
            className="h-1 bg-gradient-to-r from-yellow-500 to-orange-400 rounded-full mx-auto mt-4"
            initial={{ width: 0 }}
            whileInView={{ width: '120px' }}
            transition={{ duration: 0.8, delay: 0.4 }}
          />
        </motion.div>

        {/* Education Cards with entrance animations */}
        <div className="space-y-14">
          {education.map((edu, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50, scale: 0.9 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.7, delay: index * 0.2 }}
              className="border border-gray-700 rounded-3xl bg-gradient-to-br from-[#111] to-[#1a1a1a] p-8 shadow-lg hover:shadow-[0_0_50px_rgba(245,197,10,0.15)] transition duration-500"
            >
              <h3 className="text-2xl text-white font-semibold mb-2 font-serif">
                {edu.school}
              </h3>
              <p className="text-lg text-yellow-400 mb-1 font-medium">
                {edu.degree}
              </p>
              <p className="text-gray-400 text-sm mb-3 italic">
                {edu.date} | {edu.location}
              </p>
              <p className="text-gray-300 text-[17px] leading-relaxed">
                <span className="text-amber-400 font-medium">Relevant Coursework:</span>{' '}
                {edu.courses}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
