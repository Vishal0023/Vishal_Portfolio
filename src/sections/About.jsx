import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";

export default function About() {
  return (
    <section className="relative min-h-screen flex flex-col justify-center items-center bg-gradient-to-br from-gray-900 via-indigo-900 to-purple-900 text-white px-3 xs:px-4 md:px-6 overflow-hidden">
      {/* Animated Background Particles or Abstract Shapes */}
      <div className="absolute inset-0 z-0">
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
              width: `${60 + Math.random() * 80}px`,
              height: `${60 + Math.random() * 80}px`,
            }}
          />
        ))}
      </div>

      {/* Main content container with layered effects */}
      <div className="relative z-10 w-full max-w-4xl mx-auto text-center px-2 xs:px-4 md:px-8">
        {/* Headline */}
        <motion.h1
          className="text-3xl xs:text-4xl md:text-7xl font-extrabold mb-6 tracking-tight"
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
        >
          <span className="relative inline-block overflow-hidden">
            <span className="font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-pink-300 via-yellow-400 to-green-400">
              About Me
            </span>
          </span>
        </motion.h1>

        {/* Typing paragraph */}
        <motion.p
          className="text-base xs:text-lg md:text-2xl mb-8 max-w-xl mx-auto leading-relaxed"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
        >
          A passionate <span className="text-yellow-300 font-semibold">innovator</span> crafting next-gen applications with beauty, brains, and a splash of magic.
        </motion.p>

        {/* Interactive Quote Carousel / Highlights - responsive flex */}
        <div className="my-8 sm:my-12 flex flex-wrap gap-4 xs:gap-6 justify-center">
          {["Design", "Development", "Innovation", "Leadership"].map((item, index) => (
            <motion.div
              key={index}
              className="px-5 py-4 bg-white/10 backdrop-blur-lg rounded-xl shadow-lg cursor-pointer hover:scale-105 hover:shadow-xl border-2 border-transparent hover:border-white/30 transition-all duration-300 min-w-[120px] xs:min-w-[140px] text-center"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 + index * 0.15, duration: 0.6 }}
              whileHover={{ y: -5, borderColor: "rgba(255,255,255,0.6)" }}
            >
              <h3 className="text-base xs:text-lg md:text-xl font-semibold text-yellow-200">{item}</h3>
            </motion.div>
          ))}
        </div>

        {/* Deep Dive - Animate bio / skills grid is responsive */}
        <motion.div
          className="mt-8 sm:mt-16 space-y-8"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4 }}
          viewport={{ once: true }}
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 text-left max-w-3xl mx-auto px-4">
            <div>
              {/* Highlighted info with icon + slide-in effect */}
              <div className="flex items-center space-x-4 mb-2 md:mb-4">
                <div className="p-2 md:p-3 bg-purple-600 rounded-full shadow-lg">
                  <svg className="w-7 h-7 md:w-8 md:h-8 text-yellow-400" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 2l1.39 4.26a1 1 0 01-.91 1.38H6.86a1 1 0 01-.91-1.38L8 6l-3-3h16l-3 3 1.39 4.26a1 1 0 01-.91 1.38h-6.52a1 1 0 01-.91-1.38L12 2z" />
                  </svg>
                </div>
                <h4 className="text-base md:text-xl font-bold">Creative Thinker</h4>
              </div>
              <p className="text-gray-300 text-sm md:text-base">
                I excel at turning complex ideas into visually stunning and user-friendly interfaces, blending art and function seamlessly.
              </p>
            </div>
            <div>
              {/* Highlight for other skills */}
              <div className="flex items-center space-x-4 mb-2 md:mb-4">
                <div className="p-2 md:p-3 bg-purple-600 rounded-full shadow-lg">
                  <svg className="w-7 h-7 md:w-8 md:h-8 text-yellow-400" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M8 16l-4-4m0 0l4-4m-4 4h16" />
                  </svg>
                </div>
                <h4 className="text-base md:text-xl font-bold">Tech Enthusiast</h4>
              </div>
              <p className="text-gray-300 text-sm md:text-base">
                Constantly exploring new tools and frameworks, I stay on the bleeding edge of modern development to innovate faster.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
      {/* Extra placeholder for other effects - keep as is for custom animation */}
      <div className="absolute inset-0 pointer-events-none z-0" />
    </section>
  );
}
