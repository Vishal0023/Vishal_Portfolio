// import { useCallback } from "react";
// import { motion } from "framer-motion";
// import { TypeAnimation } from "react-type-animation";
// import reactLogo from "../assets/react.svg";
// import {
//   SiReact, SiJavascript, SiTailwindcss
// } from "react-icons/si";
// import { FaGithub, FaLinkedin, FaTwitter } from "react-icons/fa";

// export default function Home() {
//   // Scroll handler
//   const scrollToSkills = useCallback(() => {
//     const skillsSection = document.getElementById("skills-section");
//     if (skillsSection) {
//       skillsSection.scrollIntoView({ behavior: "smooth" });
//     }
//   }, []);

//   return (
//     <section className="relative min-h-screen flex flex-col justify-center items-center bg-gradient-to-br from-gray-900 via-indigo-900 to-purple-900 text-white px-6 overflow-hidden">
//        <div className="absolute inset-0 z-0">
//         {/* Floating circles with blur and oscillation for a dynamic background */}
//         {[...Array(7)].map((_, i) => (
//           <motion.div
//             key={i}
//             initial={{
//               x: Math.random() * 100 - 50,
//               y: Math.random() * 100 - 50,
//               scale: Math.random() * 1.5 + 0.5,
//               opacity: Math.random() * 0.3 + 0.2
//             }}
//             animate={{
//               x: [Math.random() * 100 - 50, Math.random() * 100 - 50],
//               y: [Math.random() * 100 - 50, Math.random() * 100 - 50],
//               rotate: [0, 360],
//               scale: [0.5, 1.5]
//             }}
//             transition={{
//               duration: 20 + Math.random() * 10,
//               repeat: Infinity,
//               ease: "easeInOut"
//             }}
//             className="absolute rounded-full bg-gradient-to-br from-yellow-300 via-pink-500 to-purple-600 filter blur-3xl"
//             style={{
//               top: `${Math.random() * 100}%`,
//               left: `${Math.random() * 100}%`,
//               width: `${50 + Math.random() * 100}px`,
//               height: `${50 + Math.random() * 100}px`,
//             }}
//           />
//         ))}
//       </div>
//       {/* Background Animated Blobs */}
//       <motion.div
//         className="absolute -top-32 -left-32 w-[30rem] h-[30rem] bg-purple-600 rounded-full mix-blend-multiply blur-3xl opacity-40"
//         animate={{ x: [0, 30, -30, 0], y: [0, 20, -20, 0] }}
//         transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
//       />
//       <motion.div
//         className="absolute top-64 -right-32 w-[28rem] h-[28rem] bg-indigo-500 rounded-full mix-blend-multiply blur-3xl opacity-40"
//         animate={{ x: [0, -20, 20, 0], y: [0, 30, -30, 0] }}
//         transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
//       />

//       {/* Profile Image with Glow */}
//       <motion.div
//         initial={{ scale: 0, opacity: 0 }}
//         animate={{ scale: 1, opacity: 1 }}
//         transition={{ duration: 0.8, ease: "easeOut" }}
//         whileHover={{ scale: 1.05, rotate: 2 }}
//         className="relative z-10"
//       >
//         <div className="absolute inset-0 bg-gradient-to-tr from-yellow-400 to-pink-500 rounded-full blur-lg opacity-50 animate-pulse" />
//         <img
//           src={reactLogo}
//           alt="Profile"
//           className="w-44 h-44 rounded-full shadow-2xl border-4 border-white relative z-10"
//         />
//       </motion.div>

//       {/* Name + Typing Effect */}
//       <motion.h1
//         className="mt-6 text-4xl md:text-6xl font-extrabold text-center relative z-10"
//         initial={{ y: 50, opacity: 0 }}
//         animate={{ y: 0, opacity: 1 }}
//         transition={{ duration: 0.7, delay: 0.2 }}
//       >
//         Hi, I'm{" "}
//         <span className="text-yellow-400">
//           <TypeAnimation
//             sequence={[
//               "Vishal Kumar 🚀",
//               2000,
//               "a Full Stack Developer 💻",
//               2000,
//               "a Problem Solver 🧠",
//               2000,
//               "a Tech Enthusiast ⚡",
//               2000,
//             ]}
//             wrapper="span"
//             speed={60}
//             repeat={Infinity}
//           />
//         </span>
//       </motion.h1>

//       {/* Subtitle */}
//       <motion.p
//         className="mt-4 text-lg md:text-xl text-center max-w-3xl text-gray-300 relative z-10"
//         initial={{ opacity: 0, y: 30 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 0.7, delay: 0.4 }}
//       >
//         I design and develop modern, visually appealing, high-performance web applications with a focus on scalability and user experience.
//       </motion.p>

//       {/* Skills Icons */}
//       <motion.div
//         className="mt-6 flex gap-6 text-4xl text-yellow-400 relative z-10"
//         initial={{ opacity: 0 }}
//         animate={{ opacity: 1 }}
//         transition={{ delay: 0.6 }}
//       >
//         {[SiReact, SiJavascript, SiTailwindcss].map((Icon, index) => (
//           <motion.div
//             key={index}
//             whileHover={{ scale: 1.3, rotate: 5 }}
//             transition={{ type: "spring", stiffness: 300 }}
//           >
//             <Icon />
//           </motion.div>
//         ))}
//       </motion.div>

//       {/* Scroll to Skills Button */}
//       <motion.button
//   onClick={scrollToSkills}
//   className="mt-8 relative z-10 px-6 py-2 font-semibold text-yellow-400 cursor-pointer 
//     bg-gradient-to-r from-yellow-500 via-pink-500 to-purple-600 rounded-full shadow-lg
//     hover:from-yellow-600 hover:via-pink-600 hover:to-purple-700
//     focus:outline-none focus:ring-4 focus:ring-yellow-400/50
//     transition-all duration-300 ease-in-out flex items-center gap-2 select-none"
//   initial={{ opacity: 0, y: 10 }}
//   animate={{ opacity: 1, y: 0 }}
//   transition={{ delay: 0.9 }}
//   whileHover={{ scale: 1.05, boxShadow: "0 0 8px rgba(255, 200, 50, 0.8)" }}
// >
//   <span className="relative">
//     See My Skills
//     <motion.span
//       layoutId="underline"
//       className="block absolute left-0 -bottom-1 w-full h-1 bg-yellow-400 rounded-full"
//       initial={{ scaleX: 0 }}
//       whileHover={{ scaleX: 1 }}
//       transition={{ duration: 0.3, ease: "easeInOut" }}
//       style={{ transformOrigin: "left" }}
//     />
//   </span>
//   <motion.span
//     className="text-xl"
//     animate={{ y: [0, 6, 0] }}
//     transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
//   >
//     ↓
//   </motion.span>
// </motion.button>


//       {/* CTA Buttons */}
//       <motion.div
//         className="mt-8 flex gap-6 flex-wrap justify-center relative z-10"
//         initial={{ opacity: 0 }}
//         animate={{ opacity: 1 }}
//         transition={{ delay: 1 }}
//       >
//         <a
//           href="#projects"
//           className="px-7 py-3 bg-gradient-to-r from-yellow-400 to-yellow-500 text-gray-900 rounded-lg font-semibold hover:shadow-[0_0_20px_rgba(255,255,0,0.6)] transition transform hover:-translate-y-1"
//         >
//           View Projects
//         </a>
//         <a
//           href="#contact"
//           className="px-7 py-3 bg-transparent border border-white/70 text-white rounded-lg font-semibold hover:bg-white/10 hover:shadow-[0_0_15px_rgba(255,255,255,0.6)] transition transform hover:-translate-y-1"
//         >
//           Contact Me
//         </a>
//       </motion.div>

//       {/* Social Links */}
//       <motion.div
//         className="mt-6 flex gap-6 text-2xl relative z-10"
//         initial={{ y: 20, opacity: 0 }}
//         animate={{ y: 0, opacity: 1 }}
//         transition={{ delay: 1.2 }}
//       >
//         {[
//           { Icon: FaGithub, url: "https://github.com/" },
//           { Icon: FaLinkedin, url: "https://linkedin.com/" },
//           { Icon: FaTwitter, url: "https://twitter.com/" },
//         ].map(({ Icon, url }, i) => (
//           <motion.a
//             key={i}
//             href={url}
//             target="_blank"
//             rel="noopener noreferrer"
//             whileHover={{ scale: 1.3, color: "#FACC15" }}
//             transition={{ type: "spring", stiffness: 300 }}
//           >
//             <Icon />
//           </motion.a>
//         ))}
//       </motion.div>

//       {/* Scroll Indicator */}
     
//     </section>
//   );
// }



import { useCallback } from "react";
import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import reactLogo from "../assets/react.svg";
import {
  SiReact,
  SiJavascript,
  SiTailwindcss
} from "react-icons/si";
import { FaGithub, FaLinkedin, FaTwitter } from "react-icons/fa";

export default function Home() {
  // Scroll handler
  const scrollToSkills = useCallback(() => {
    const skillsSection = document.getElementById("skills-section");
    if (skillsSection) {
      skillsSection.scrollIntoView({ behavior: "smooth" });
    }
  }, []);

  return (
    <section className="relative min-h-screen flex flex-col justify-center items-center bg-gradient-to-br from-gray-900 via-indigo-900 to-purple-900 text-white px-6 overflow-hidden">
      {/* Background floating circles */}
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
              width: `${50 + Math.random() * 100}px`,
              height: `${50 + Math.random() * 100}px`,
            }}
          />
        ))}
      </div>

      {/* Background Animated Blobs */}
      <motion.div
        className="absolute -top-32 -left-32 w-[30rem] h-[30rem] bg-purple-600 rounded-full mix-blend-multiply blur-3xl opacity-40"
        animate={{ x: [0, 30, -30, 0], y: [0, 20, -20, 0] }}
        transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute top-64 -right-32 w-[28rem] h-[28rem] bg-indigo-500 rounded-full mix-blend-multiply blur-3xl opacity-40"
        animate={{ x: [0, -20, 20, 0], y: [0, 30, -30, 0] }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Profile Image with Glow */}
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        whileHover={{ scale: 1.05, rotate: 2 }}
        className="relative z-10"
      >
        <div className="absolute inset-0 bg-gradient-to-tr from-yellow-400 to-pink-500 rounded-full blur-lg opacity-50 animate-pulse" />
        <img
          src={reactLogo}
          alt="Profile"
          className="w-44 h-44 rounded-full shadow-2xl border-4 border-white relative z-10"
        />
      </motion.div>

      {/* Name + Typing Effect */}
      <motion.h1
        className="mt-6 text-4xl md:text-6xl font-extrabold text-center relative z-10"
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, delay: 0.2 }}
      >
        Hi, I'm{" "}
        <span className="text-yellow-400">
          <TypeAnimation
            sequence={[
              "Vishal Kumar 🚀",
              2000,
              "a Full Stack Developer 💻",
              2000,
              "a Problem Solver 🧠",
              2000,
              "a Tech Enthusiast ⚡",
              2000,
            ]}
            wrapper="span"
            speed={60}
            repeat={Infinity}
          />
        </span>
      </motion.h1>

      {/* Subtitle */}
      <motion.p
        className="mt-4 text-lg md:text-xl text-center max-w-3xl text-gray-300 relative z-10"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.4 }}
      >
        I design and develop modern, visually appealing, high-performance web applications with a focus on scalability and user experience.
      </motion.p>

      {/* Skills Icons */}
      <motion.div
        className="mt-6 flex gap-6 text-4xl text-yellow-400 relative z-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
      >
        {[SiReact, SiJavascript, SiTailwindcss].map((Icon, index) => (
          <motion.div
            key={index}
            whileHover={{ scale: 1.3, rotate: 5 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            <Icon />
          </motion.div>
        ))}
      </motion.div>

      {/* Scroll to Skills Button */}
      <motion.button
        onClick={scrollToSkills}
        className="mt-8 relative z-10 px-6 py-2 font-semibold text-yellow-400 cursor-pointer 
      bg-gradient-to-r from-yellow-500 via-pink-500 to-purple-600 rounded-full shadow-lg
      hover:from-yellow-600 hover:via-pink-600 hover:to-purple-700
      focus:outline-none focus:ring-4 focus:ring-yellow-400/50
      transition-all duration-300 ease-in-out flex items-center gap-2 select-none"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.9 }}
        whileHover={{ scale: 1.05, boxShadow: "0 0 8px rgba(255, 200, 50, 0.8)" }}
      >
        <span className="relative">
          See My Skills
          <motion.span
            layoutId="underline"
            className="block absolute left-0 -bottom-1 w-full h-1 bg-yellow-400 rounded-full"
            initial={{ scaleX: 0 }}
            whileHover={{ scaleX: 1 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            style={{ transformOrigin: "left" }}
          />
        </span>
        <motion.span
          className="text-xl"
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
        >
          ↓
        </motion.span>
      </motion.button>

      {/* CTA Buttons */}
      <motion.div
        className="mt-8 flex gap-6 flex-wrap justify-center relative z-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
      >
        <a
          href="#project-section"
          className="px-7 py-3 bg-gradient-to-r from-yellow-400 to-yellow-500 text-gray-900 rounded-lg font-semibold hover:shadow-[0_0_20px_rgba(255,255,0,0.6)] transition transform hover:-translate-y-1"
        >
          View Projects
        </a>
        <a
          href="#contact-section"
          className="px-7 py-3 bg-transparent border border-white/70 text-white rounded-lg font-semibold hover:bg-white/10 hover:shadow-[0_0_15px_rgba(255,255,255,0.6)] transition transform hover:-translate-y-1"
        >
          Contact Me
        </a>
      </motion.div>

      {/* Social Links */}
      <motion.div
        className="mt-6 flex gap-6 text-2xl relative z-10"
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 1.2 }}
      >
        {[
          { Icon: FaGithub, url: "https://github.com/" },
          { Icon: FaLinkedin, url: "https://linkedin.com/" },
          { Icon: FaTwitter, url: "https://twitter.com/" },
        ].map(({ Icon, url }, i) => (
          <motion.a
            key={i}
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.3, color: "#FACC15" }}
            transition={{ type: "spring", stiffness: 300 }}
            aria-label={`Visit my ${url.includes("github") ? "GitHub" : url.includes("linkedin") ? "LinkedIn" : "Twitter"} profile`}
          >
            <Icon />
          </motion.a>
        ))}
      </motion.div>
    </section>
  );
}
