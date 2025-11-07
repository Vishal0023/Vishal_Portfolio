import { motion } from "framer-motion";
import Home from "./Hero";   
import Skills from "./Skills";
import About from "../sections/About";
import Projects from "../sections/Project";
import Contact from "../sections/Contact";

export default function Landing() {
  return (
    <main className=" bg-gray-50 dark:bg-gray-900 transition-colors duration-500">
      
<motion.section
        id="Hero-section"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="w-full "
      >
        <Home />
      </motion.section>

     

      <motion.section
        id="skill-section"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="w-full "
      >
        <Skills />
      </motion.section>

      <motion.section
        id="about-section"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="w-full"
      >
        <About />
      </motion.section>

      <motion.section
        id="project-section"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="w-full"
      >
        <Projects />
      </motion.section>


      
      <motion.section
        id="contact-section"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="w-full"
      >
        <Contact />
      </motion.section>
    </main>
  );
}
