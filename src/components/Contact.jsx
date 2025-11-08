
import React, { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Send, DownloadCloud } from "lucide-react";

function Contact() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState(null); // null | "sending" | "success" | "error"

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = "Name is required";
    if (!form.email.trim()) e.email = "Email is required";
    else if (!/^\S+@\S+\.\S+$/.test(form.email)) e.email = "Invalid email";
    if (!form.message.trim()) e.message = "Message is required";
    return e;
  };

  const handleChange = (e) => {
    setForm((s) => ({ ...s, [e.target.name]: e.target.value }));
    setErrors((prev) => ({ ...prev, [e.target.name]: undefined }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const eobj = validate();
    if (Object.keys(eobj).length > 0) {
      setErrors(eobj);
      return;
    }

    // Simulate sending (no backend). We'll open mailto as a fallback.
    setStatus("sending");

    // Attempt to open user's mail client with the message prefilled
    const mailto = `mailto:your.email@example.com?subject=${encodeURIComponent(
      form.subject || "Contact from portfolio"
    )}&body=${encodeURIComponent(`Name: ${form.name}\n\n${form.message}\n\nEmail: ${form.email}`)}`;

    // small delay to show "sending" state
    setTimeout(() => {
      // Open mail client in new tab — user can choose to send
      window.location.href = mailto;
      setStatus("success");
      setForm({ name: "", email: "", subject: "", message: "" });
      setTimeout(() => setStatus(null), 3500);
    }, 800);
  };

  return (
    <section id="contact" className="py-16 bg-slate-900 text-white dark:bg-white dark:text-slate-900 transition-colors duration-300">
      <div className="max-w-5xl mx-auto px-6">
        <motion.h2
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-3xl md:text-4xl font-bold text-center mb-6"
        >
          Get in <span className="text-green-400">Touch</span>
        </motion.h2>
        <p className="text-center text-gray-300 dark:text-gray-700 max-w-2xl mx-auto mb-10">
          Have a project, job opportunity or just want to say hi? I’m available for freelance and full-time work.
        </p>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Left - Contact Info */}
          <div className="space-y-6">
            <motion.div
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.45 }}
              className="grid grid-cols-1 gap-4"
            >
              <div className="flex gap-4 items-start bg-white/5 border border-white/10 rounded-xl p-4">
                <div className="bg-green-600/20 p-3 rounded-lg">
                  <Mail className="w-5 h-5 text-green-400" />
                </div>
                <div>
                  <h4 className="font-semibold">Email</h4>
                  <a href="mailto:skrajibuddin472@gmail.com" className="text-gray-300 hover:text-green-400 break-all">skrajibuddin472@gmail.com</a>
                </div>
              </div>

              <div className="flex gap-4 items-start bg-white/5 border border-white/10 rounded-xl p-4">
                <div className="bg-green-600/20 p-3 rounded-lg">
                  <Phone className="w-5 h-5 text-green-400" />
                </div>
                <div>
                  <h4 className="font-semibold">Phone</h4>
                  <a href="tel:7063390412" className="text-gray-300 hover:text-green-400">7063390412</a>
                </div>
              </div>

              <div className="flex gap-4 items-start bg-white/5 border border-white/10 rounded-xl p-4">
                <div className="bg-green-600/20 p-3 rounded-lg">
                  <MapPin className="w-5 h-5 text-green-400" />
                </div>
                <div>
                  <h4 className="font-semibold">West Bengal</h4>
                  <p className="text-gray-300">Kolkata,India</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: -6 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.15 }}
              className="bg-white/5 border border-white/10 rounded-xl p-4"
            >
              <h4 className="font-semibold mb-2">Quick Links</h4>
              <div className="flex flex-wrap gap-3">
                <a href="/cv.pdf" download="Rajib-CV.pdf" className="inline-flex items-center gap-2 px-3 py-2 bg-green-600/90 text-white rounded-lg hover:bg-green-700 transition">
                  <DownloadCloud className="w-4 h-4" /> Download CV
                </a>
                <a href="https://github.com/Rajib203" target="_blank" rel="noopener noreferrer" className="px-3 py-2 bg-slate-800/60 rounded-lg hover:bg-slate-700 transition text-gray-200">
                  GitHub
                </a>
                <a href="https://www.linkedin.com/in/sk-rajib-uddin-a03442256/" target="_blank" rel="noopener noreferrer" className="px-3 py-2 bg-slate-800/60 rounded-lg hover:bg-slate-700 transition text-gray-200">
                  LinkedIn
                </a>
              </div>
            </motion.div>
          </div>

          {/* Right - Contact Form */}
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.45 }}
            className="bg-white/5 border border-white/10 rounded-xl p-6"
          >
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-1">Name</label>
                <input
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  className={`w-full bg-transparent border border-white/10 rounded-md px-3 py-2 text-white focus:outline-none focus:border-green-400 ${errors.name ? "ring-1 ring-red-400" : ""}`}
                  placeholder="Your full name"
                />
                {errors.name && <p className="text-xs text-red-400 mt-1">{errors.name}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">Email</label>
                <input
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  className={`w-full bg-transparent border border-white/10 rounded-md px-3 py-2 text-white focus:outline-none focus:border-green-400 ${errors.email ? "ring-1 ring-red-400" : ""}`}
                  placeholder="you@example.com"
                />
                {errors.email && <p className="text-xs text-red-400 mt-1">{errors.email}</p>}
              </div>
            </div>

            <div className="mt-4">
              <label className="block text-sm font-medium mb-1">Subject</label>
              <input
                name="subject"
                value={form.subject}
                onChange={handleChange}
                className="w-full bg-transparent border border-white/10 rounded-md px-3 py-2 text-white focus:outline-none focus:border-green-400"
                placeholder="Project, job or question"
              />
            </div>

            <div className="mt-4">
              <label className="block text-sm font-medium mb-1">Message</label>
              <textarea
                name="message"
                value={form.message}
                onChange={handleChange}
                rows={5}
                className={`w-full bg-transparent border border-white/10 rounded-md px-3 py-2 text-white focus:outline-none focus:border-green-400 ${errors.message ? "ring-1 ring-red-400" : ""}`}
                placeholder="Tell me a bit about your project..."
              />
              {errors.message && <p className="text-xs text-red-400 mt-1">{errors.message}</p>}
            </div>

            <div className="mt-4 flex items-center gap-3">
              <button
                type="submit"
                className="inline-flex items-center gap-2 bg-green-600 px-4 py-2 rounded-lg text-white font-medium hover:bg-green-700 transition"
                disabled={status === "sending"}
              >
                <Send className="w-4 h-4" />
                {status === "sending" ? "Sending..." : "Send Message"}
              </button>

              <button
                type="button"
                onClick={() => setForm({ name: "", email: "", subject: "", message: "" })}
                className="px-3 py-2 bg-slate-800/60 rounded-lg text-gray-200 hover:bg-slate-700 transition"
              >
                Reset
              </button>

              {/* Status message */}
              {status === "success" && <p className="text-sm text-green-400 ml-3">Message ready in your mail client ✨</p>}
              {status === "error" && <p className="text-sm text-red-400 ml-3">Something went wrong. Try mailto link above.</p>}
            </div>
          </motion.form>
        </div>
      </div>
    </section>
  );
}

export default Contact;
