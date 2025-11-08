import React from "react";
import { motion } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";

const projects = [
  {
    title: "Portfolio Website",
    description: "A personal portfolio built with React, Tailwind CSS, and Framer Motion for animations.",
    tech: ["React", "Tailwind CSS", "Framer Motion"],
    live: "https://portfolio-rajib203s-projects.vercel.app/",
    github: "https://vercel.com/rajib203s-projects/todo-list-using-redux-lqoz/AUoLF4RJU6Aa61z2dWuphrvbFVS7",
  },
  {
    title: "WorldAtlas",
    description: "This website gives you all country details in a single page, like currency, flags, language, etc.",
    tech: ["React", "Axios"],
    live: "https://world-atlas-project-delta.vercel.app/",
    github: "https://github.com/Rajib203/worldAtlas-project.git",
  },
  {
    title: "CRUD WEB",
    description: "A CRUD web that helps update, delete, read, and create in a database.",
    tech: ["HTML", "CSS", "PHP", "MySQL"],
    live: "https://yourecommerce.com",
    github: "",
  },
  {
    title: "Todo List",
    description: "A todo list app for adding, updating, and deleting tasks.",
    tech: ["React", "Tailwind CSS"],
    live: "https://todo-list-using-redux-swart.vercel.app/",
    github: "https://github.com/Rajib203/Todo-List-using-Redux.git",
  },
  {
    title: "Tic-tac-toe",
    description: "A game where the first player to get three in a row wins.",
    tech: ["HTML", "CSS", "JavaScript"],
    live: "https://tic-tac-toe-chi-ruby-99.vercel.app/",
    github: "https://github.com/Rajib203/Tic-tac-toe.git",
  },
  {
    title: "Password Generator",
    description: "A randomized password generator to create strong passwords.",
    tech: ["React", "Tailwind CSS"],
    live: "https://vercel.com/rajib203s-projects/password-generator/8rPQNT5zfiKhCrqusYRJH2towKUW",
    github: "https://github.com/Rajib203/password-generator.git",
  },
  {
    title: "Resume Builder",
    description: "I create ResumeXpert that make Automatic Resumes in good and professional styles.",
    tech: ["React", "Node.js"],
    live: "https://resume-builder-frontend1.onrender.com/",
    github: "https://github.com/Rajib203/resume_builder.git",
  },
];

function Projects() {
  return (
    <section id="projects" className="py-12 bg-slate-900 text-white relative">
      {/* Background Glow */}
      <div className="absolute -top-20 -left-20 w-96 h-96 bg-green-600/20 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-600/20 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <h2 className="text-4xl font-bold text-center mb-12">✨ My Projects</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true }}
              className="relative bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl shadow-lg 
              p-6 transition-all duration-500 hover:scale-105 hover:shadow-green-500/30 group"
            >
              {/* Floating Icon Badge */}
              <div className="absolute -top-6 left-6 bg-gradient-to-r from-green-500 to-blue-500 
              p-3 rounded-full shadow-lg">
                <Github className="text-white" size={18} />
              </div>

              <h3 className="text-2xl font-semibold mb-3 group-hover:text-green-400 transition-colors">
                {project.title}
              </h3>
              <p className="text-gray-300 mb-3">{project.description}</p>

              {/* Tech Tags */}
              <div className="flex flex-wrap gap-2 mb-3">
                {project.tech.map((tech, i) => (
                  <span
                    key={i}
                    className="bg-green-500/20 text-green-400 text-sm px-3 py-1 rounded-full border border-green-500/30"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* Links */}
              <div className="flex gap-4">
                {project.live && (
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1 text-green-400 hover:text-green-300 transition-colors"
                  >
                    <ExternalLink size={18} /> Live
                  </a>
                )}
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1 text-gray-400 hover:text-gray-200 transition-colors"
                >
                  <Github size={18} /> Code
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
