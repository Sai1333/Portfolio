import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

export default function Contact() {
  const contactItems = [
    {
      icon: Mail,
      title: "Email",
      value: "saideepaktumu@gmail.com",
      href: "mailto:saideepaktumu@gmail.com",
    },
    {
      icon: Phone,
      title: "Phone",
      value: "+1 (302) 610-0340",
      href: "tel:+13026100340",
    },
    {
      icon: MapPin,
      title: "Location",
      value: "New Jersey, USA",
      href: "#",
    }
  ];

  return (
    <section id="contact" className="py-20 bg-black relative overflow-hidden">
      {/* Animated minimal black/gray motion */}
      <motion.div
        className="absolute inset-0 pointer-events-none z-0"
        style={{
          background:
            'radial-gradient(ellipse 40% 30% at 15% 50%, #22222b33 0%, transparent 70%),' +
            'radial-gradient(ellipse 30% 20% at 80% 80%, #36364626 0%, transparent 70%)'
        }}
        animate={{
          backgroundPosition: [
            "0% 0%, 100% 100%",
            "8% 10%, 92% 95%",
            "18% 2%, 82% 98%",
            "0% 0%, 100% 100%",
          ]
        }}
        transition={{
          duration: 24,
          repeat: Infinity,
          ease: "linear"
        }}
      />

      <div className="max-w-4xl mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-center mb-14"
        >
          <motion.div
            whileHover={{ scale: 1.07, rotate: [0, -5, 7, -3, 0] }}
            transition={{ duration: 0.7 }}
            className="inline-block"
          >
            <Send className="w-12 h-12 mx-auto text-gray-200 mb-4 drop-shadow" />
          </motion.div>
          <motion.h2 
            className="text-3xl md:text-4xl font-bold text-white mb-3 font-serif tracking-tight"
            initial={{ opacity: 0, scale: 0.89 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.13 }}
          >
            Let's Connect
          </motion.h2>
          <motion.p
            className="text-gray-400 text-base"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            Ready to collaborate? Let’s build something amazing together.
          </motion.p>
          <motion.div
            className="h-1 bg-gradient-to-r from-[#222] to-[#393940] rounded-full mx-auto mt-3"
            initial={{ width: 0 }}
            whileInView={{ width: "80px" }}
            transition={{ duration: 1.1, delay: 0.3 }}
          />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
          {contactItems.map((item, index) => (
            <motion.a
              key={index}
              href={item.href}
              initial={{ opacity: 0, y: 40, scale: 0.97 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              whileHover={{
                scale: 1.025,
                y: -6,
                boxShadow: "0 8px 28px 0 rgba(50,50,60,0.14)",
                borderColor: "#23232a"
              }}
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.7, delay: index * 0.13 }}
              className="group flex flex-col items-center px-6 py-6 bg-gradient-to-br from-[#18181f] via-[#22222b] to-[#191923] border border-[#23232a] rounded-xl shadow-lg transition-all duration-400 min-h-[170px]"
            >
              <motion.div
                className="bg-[#202028] p-2 rounded-md mb-4"
                whileHover={{ scale: 1.1, rotate: [0, 7, -7, 0] }}
                transition={{ duration: 0.5 }}
              >
                <item.icon className="w-7 h-7 text-gray-200" />
              </motion.div>
              <motion.h3
                className="text-lg font-semibold text-white mb-1 tracking-tight"
                whileHover={{ scale: 1.05 }}
              >
                {item.title}
              </motion.h3>
              <motion.p
                className="text-gray-400 text-center text-[15px]"
                whileHover={{ scale: 1.03 }}
              >
                {item.value}
              </motion.p>
              <motion.div
                className="h-1 bg-gradient-to-r from-[#24242d] to-[#32323a] rounded-full mt-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                initial={{ width: 0 }}
                whileHover={{ width: "90%" }}
                transition={{ duration: 0.3 }}
              />
            </motion.a>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="text-center mt-14"
        >
          <motion.p
            className="text-gray-400 text-[15px] font-serif"
            animate={{
              color: ["#888", "#e6e6e6", "#222", "#aaa", "#888"],
            }}
            transition={{ duration: 5.8, repeat: Infinity }}
          >
            "What you do today can improve all your tomorrows."
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
}
