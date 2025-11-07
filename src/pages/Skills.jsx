import { motion } from "framer-motion";
import { SiReact, SiJavascript, SiNodedotjs, SiExpress, SiMongodb,SiTailwindcss} from "react-icons/si";
import { FaJava } from "react-icons/fa6";

const skills = [
  { name: "React", icon: SiReact, color: "text-cyan-400", level: 80 },
  { name: "JavaScript", icon: SiJavascript, color: "text-yellow-400", level: 90 },
  { name: "Node.js", icon: SiNodedotjs, color: "text-green-500", level: 88 },
  { name: "Express.js", icon: SiExpress, color: "text-gray-200", level: 85 },
  { name: "MongoDB", icon: SiMongodb, color: "text-green-400", level: 80 },
  { name: "Tailwind", icon: SiTailwindcss, color: "text-blue-400", level: 86 },
  { name: "Java Core", icon: FaJava, color: "text-red-400", level: 86 },
];

export default function Skills() {
  return (
    <section className="relative min-h-screen flex flex-col justify-center items-center bg-gradient-to-br from-gray-900 via-indigo-900 to-purple-900 text-white px-2 md:px-6 lg:px-10 overflow-hidden">
      {/* Animated Background Particles - only one, always in z-0 */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        {[...Array(7)].map((_, i) => (
          <motion.div
            key={i}
            initial={{
              x: Math.random() * 100 - 50,
              y: Math.random() * 100 - 50,
              scale: Math.random() * 1.5 + 0.5,
              opacity: Math.random() * 0.3 + 0.2
            }}
            animate={{
              x: [Math.random() * 100 - 50, Math.random() * 100 - 50],
              y: [Math.random() * 100 - 50, Math.random() * 100 - 50],
              rotate: [0, 360],
              scale: [0.5, 1.5]
            }}
            transition={{
              duration: 20 + Math.random() * 10,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="absolute rounded-full bg-gradient-to-br from-yellow-300 via-pink-500 to-purple-600 filter blur-3xl"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              width: `${50 + Math.random() * 100}px`,
              height: `${50 + Math.random() * 100}px`,
            }}
          />
        ))}
      </div>

      {/* Main content container with proper layering */}
      <div className="relative z-10 w-full max-w-5xl mx-auto px-2 sm:px-4 md:px-8">
        {/* Headline */}
        <motion.h2
          className="text-3xl xs:text-4xl md:text-6xl font-extrabold mb-6 tracking-tight text-center"
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
        >
          <span className="relative inline-block overflow-hidden">
            <span className="font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-pink-300 via-yellow-400 to-green-400">
              Skills & Tech Stack
            </span>
          </span>
        </motion.h2>

        {/* Subtitle */}
        <motion.p
          className="text-base xs:text-lg md:text-2xl mb-12 text-gray-200 max-w-3xl mx-auto leading-relaxed text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
        >
          Here are the <span className="text-yellow-300 font-semibold">technologies</span> and tools I use to build robust, scalable, and beautiful applications.
        </motion.p>

        {/* Skills Grid - responsive, wraps for mobile/tablet/desktop */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 w-full mx-auto mt-8 md:mt-16 px-2">
          {skills.map((skill, idx) => (
            <motion.div
              key={idx}
              className="flex items-center gap-4 md:gap-6 rounded-xl bg-white/10 backdrop-blur-lg shadow-lg p-4 md:p-6 border-2 border-transparent hover:border-white/30 hover:scale-105 transition-all duration-300"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.15 + 0.4, duration: 0.7, type: "spring" }}
              whileHover={{ y: -5, borderColor: "rgba(255,255,255,0.6)" }}
            >
              <div className={`text-3xl xs:text-4xl md:text-5xl ${skill.color}`}>
                <skill.icon />
              </div>
              <div className="flex-1">
                <div className="flex justify-between items-center mb-1 md:mb-2">
                  <span className="font-semibold text-base md:text-lg text-white">{skill.name}</span>
                  <span className="text-sm md:text-base text-yellow-300 font-semibold">{skill.level}%</span>
                </div>
                {/* Animated Progress Bar */}
                <div className="w-full h-2 md:h-3 bg-gray-700/30 rounded-full overflow-hidden shadow-inner">
                  <motion.div
                    className="h-full rounded-full bg-gradient-to-r from-yellow-400 via-pink-400 to-purple-500"
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.level}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7, delay: idx * 0.05 + 0.6, type: "spring" }}
                  />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
