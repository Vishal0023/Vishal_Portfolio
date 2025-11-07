import { useState } from "react";
import { motion } from "framer-motion";
import { FiMail, FiSend } from "react-icons/fi";
import { FaWhatsapp, FaDownload } from "react-icons/fa";

export default function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitting(true);
    setSuccess(false);
    // Simulate form submit delay
    setTimeout(() => {
      setSubmitting(false);
      setSuccess(true);
      setFormData({ name: "", email: "", message: "" });
    }, 1500);
  };

  const handleResumeDownload = () => {
    const resumeUrl = "/files/Vishal_Kumar_Resume.pdf";
    const link = document.createElement("a");
    link.href = resumeUrl;
    link.download = "Vishal_Kumar_Resume.pdf";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <section className="relative min-h-screen flex flex-col justify-center items-center bg-gradient-to-br from-gray-900 via-indigo-900 to-purple-900 text-white px-3 xs:px-4 md:px-6 overflow-hidden">
      {/* Animated blurred circles in background */}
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
      <motion.div
        className="absolute inset-0 -z-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 2 }}
      >
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full filter blur-3xl"
            style={{
              background:
                i % 2 === 0
                  ? "radial-gradient(circle at center, #7f5af0, transparent)"
                  : "radial-gradient(circle at center, #db2777, transparent)",
              width: 200 + Math.random() * 200,
              height: 200 + Math.random() * 200,
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              opacity: 0.3,
            }}
            animate={{
              x: [0, 20, -20, 0],
              y: [0, -20, 20, 0],
            }}
            transition={{
              repeat: Infinity,
              repeatType: "mirror",
              duration: 12 + Math.random() * 8,
              ease: "easeInOut",
              delay: i,
            }}
          />
        ))}
      </motion.div>

     <motion.h1
          className="text-3xl xs:text-4xl md:text-7xl font-extrabold mb-6 tracking-tight mt-10"
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
        >
         
            <span className="font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-pink-300 via-yellow-400 to-green-400">
              Contact
           
          </span>
        </motion.h1>

      <motion.p
        className="mb-10 sm:mb-12 max-w-xl text-center text-lg sm:text-xl text-gray-300 px-4 md:px-0"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 1 }}
      >
        I’d love to hear from you! Whether it’s a project inquiry or just a hello, reach out anytime.
      </motion.p>

      <motion.form
        onSubmit={handleSubmit}
        className="bg-white/10 backdrop-blur-lg rounded-3xl shadow-xl max-w-lg w-full p-6 sm:p-8 md:p-12 border border-white/20"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.5, duration: 0.5, type: "spring", stiffness: 100 }}
      >
        <div className="space-y-6">
          <label className="block">
            <span className="text-sm font-semibold text-gray-200 mb-1 block">Name</span>
            <input
              required
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Your Full Name"
              className="w-full rounded-lg bg-white/20 text-white placeholder-gray-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-pink-400 transition"
              autoComplete="name"
            />
          </label>

          <label className="block">
            <span className="text-sm font-semibold text-gray-200 mb-1 block">Email</span>
            <input
              required
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="you@example.com"
              className="w-full rounded-lg bg-white/20 text-white placeholder-gray-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-pink-400 transition"
              autoComplete="email"
            />
          </label>

          <label className="block">
            <span className="text-sm font-semibold text-gray-200 mb-1 block">Message</span>
            <textarea
              required
              name="message"
              rows="5"
              value={formData.message}
              onChange={handleChange}
              placeholder="Your message..."
              className="w-full rounded-lg bg-white/20 text-white placeholder-gray-300 px-4 py-3 resize-none focus:outline-none focus:ring-2 focus:ring-pink-400 transition"
            />
          </label>

          <button
            type="submit"
            disabled={submitting}
            className="w-full flex items-center justify-center gap-3 bg-gradient-to-r from-pink-500 via-purple-600 to-indigo-600 hover:from-pink-600 hover:via-purple-700 hover:to-indigo-700 shadow-lg rounded-lg py-3 font-semibold text-white transition-transform active:scale-95"
          >
            {submitting ? "Sending..." : "Send Message"}
            <FiSend size={20} />
          </button>

          {success && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="text-green-400 font-semibold text-center"
            >
              Message sent successfully!
            </motion.div>
          )}
        </div>
      </motion.form>

      {/* Contact Methods and Resume Download */}
      <motion.div
        className="mt-12 flex flex-col md:flex-row mb-10 items-center gap-6 md:gap-10 max-w-lg w-full justify-center"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1, duration: 1 }}
      >
        <motion.a
          href="mailto:vishal13214@gmail.com"
          className="flex items-center gap-3 text-white bg-gradient-to-r from-indigo-500 via-purple-600 to-pink-500 px-6 py-3 rounded-full shadow-lg cursor-pointer hover:scale-105 transition transform w-full md:w-auto justify-center"
          target="_blank"
          rel="noopener noreferrer"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          aria-label="Send email to vishal13214@gmail.com"
        >
          <FiMail size={24} /> vishal13214@gmail.com
        </motion.a>

        <motion.a
          href="https://wa.me/918754263728"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-3 text-white bg-gradient-to-r from-green-400 via-green-500 to-green-600 px-6 py-3 rounded-full shadow-lg cursor-pointer hover:scale-105 transition transform w-full md:w-auto justify-center"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          aria-label="Whatsapp contact +91 87542 63728"
        >
          <FaWhatsapp size={24} /> +91 87542 63728
        </motion.a>

        <motion.button
          onClick={handleResumeDownload}
          className="flex items-center gap-3 text-white bg-gradient-to-r from-blue-500 via-indigo-600 to-purple-700 px-6 py-3 rounded-full shadow-lg cursor-pointer hover:scale-105 transition transform font-semibold w-full md:w-auto justify-center"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          aria-label="Download Resume"
          type="button"
        >
          <FaDownload size={24} /> Download Resume
        </motion.button>
      </motion.div>
    </section>
  );
}
