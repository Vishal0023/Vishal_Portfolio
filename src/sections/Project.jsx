import { motion } from "framer-motion";

const projects = [
  {
    title: "Portfolio Website",
    description: "A sleek personal portfolio with smooth animations and dark mode support.",
    tech: ["React", "Tailwind CSS", "Framer Motion"],
    link: "#",
    image: "https://via.placeholder.com/400x250?text=Portfolio+Website",
  },
  {
    title: "E-commerce Platform",
    description: "Full-featured online store with cart functionality and payment integration.",
    tech: ["Next.js", "Stripe", "MongoDB"],
    link: "#",
    image: "https://via.placeholder.com/400x250?text=E-commerce+Platform",
  },
  {
    title: "Chat Application",
    description: "Real-time chat app with WebSocket and emoji support.",
    tech: ["Node.js", "Socket.io", "React"],
    link: "#",
    image: "https://via.placeholder.com/400x250?text=Chat+Application",
  },
];

export default function Projects() {
  return (
    <section className="relative min-h-screen flex flex-col justify-center items-center bg-gradient-to-br from-gray-900 via-indigo-900 to-purple-900 text-white px-6 overflow-hidden">
      {/* Background animated floating particle circles */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        {[...Array(7)].map((_, i) => (
          <motion.div
            key={i}
            initial={{
              x: Math.random() * 100 - 50,
              y: Math.random() * 100 - 50,
              scale: Math.random() * 1.5 + 0.5,
              opacity: Math.random() * 0.3 + 0.2,
            }}
            animate={{
              x: [Math.random() * 100 - 50, Math.random() * 100 - 50],
              y: [Math.random() * 100 - 50, Math.random() * 100 - 50],
              rotate: [0, 360],
              scale: [0.5, 1.5],
            }}
            transition={{
              duration: 20 + Math.random() * 10,
              repeat: Infinity,
              ease: "easeInOut",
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

      {/* Main container */}
      <div className="relative z-10 max-w-6xl mx-auto text-center w-full">
        <motion.h2
          className="text-4xl md:text-6xl font-extrabold mb-12 tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-pink-300 via-yellow-400 to-green-400"
          initial={{ opacity: 0, y: -60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          viewport={{ once: true }}
        >
          My Projects
        </motion.h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 px-2 md:px-4 lg:px-0 mb-10">
          {projects.map((project, idx) => (
            <motion.a
              key={idx}
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-3xl overflow-hidden shadow-2xl bg-white/10 backdrop-blur-lg border border-transparent hover:border-pink-400 hover:scale-105 transition-transform duration-500 cursor-pointer flex flex-col"
              initial={{ opacity: 0, y: 80, scale: 0.8 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              whileHover={{ scale: 1.05 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.3, type: "spring", stiffness: 80 }}
            >
              <div className="relative overflow-hidden rounded-t-3xl h-48 md:h-56 flex-shrink-0">
                <motion.img
                  src={project.image}
                  alt={project.title}
                  className="object-cover w-full h-full group-hover:scale-110 transition-transform duration-700"
                  initial={{ scale: 1 }}
                  whileHover={{ scale: 1.1 }}
                  loading="lazy"
                />
                <motion.div
                  className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0  group-hover:opacity-100 transition-opacity duration-500"
                />
              </div>
              <div className="p-6 text-left flex-1 flex flex-col">
                <h3 className="text-2xl font-semibold mb-2 group-hover:text-pink-400 transition-colors duration-300">
                  {project.title}
                </h3>
                <p className="text-gray-300 mb-6 flex-grow">{project.description}</p>
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((tech, i) => (
                    <span
                      key={i}
                      className="bg-pink-500 bg-opacity-30 text-pink-300 text-sm font-medium px-3 py-1  rounded-full"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
