import React, { useState } from "react";
import {
  Code,
  Server,
  Wrench,
  FileCode,
  Paintbrush2,
  Braces,
  Atom,
  BadgePercent,
  Network,
  GitBranch,
  Github,
  Box,
  Package,
  Laptop,
  BadgeCent,
  Database,
  Code2,
  LayoutTemplate,
  NetworkIcon,
  DatabaseIcon,
} from "lucide-react";

import { motion } from "framer-motion";

const skills = [
  {
    name: "HTML5",
    percent: 95,
    type: "Frontend",
    icon: <FileCode className="w-4 h-4 text-orange-500" />,
    stars: 5,
  },
  {
    name: "CSS3",
    percent: 90,
    type: "Frontend",
    icon: <Paintbrush2 className="w-4 h-4 text-blue-500" />,
    stars: 5,
  },
  {
    name: "JavaScript",
    percent: 75,
    type: "Frontend",
    icon: <Braces className="w-4 h-4 text-yellow-400" />,
    stars: 4,
  },
  {
    name: "ReactJS",
    percent: 80,
    type: "Frontend",
    icon: <Atom className="w-4 h-4 text-cyan-400" />,
    stars: 4,
  },
  {
    name: "jQuery",
    percent: 70,
    type: "Frontend",
    icon: <BadgePercent className="w-4 h-4 text-purple-400" />,
    stars: 3,
  },
  {
    name: "Tailwind CSS",
    percent: 85,
    type: "Frontend",
    icon: <Paintbrush2 className="w-4 h-4 text-teal-300" />,
    stars: 4,
  },
  {
    name: "BootStrap",
    percent: 85,
    type: "Frontend",
    icon: <LayoutTemplate className="w-4 h-4 text-teal-300" />,
    stars: 4,
  },

  {
    name: "Node.js",
    percent: 70,
    type: "Backend",
    icon: <Braces className="w-4 h-4 text-green-500" />,
    stars: 4,
  },
  {
    name: "Express.js",
    percent: 70,
    type: "Backend",
    icon: <Network className="w-4 h-4 text-gray-300" />,
    stars: 3,
  },
  {
    name: "MySql",
    percent: 70,
    type: "Backend",
    icon: <Database className="w-4 h-4 text-gray-300" />,
    stars: 3,
  },
  {
    name: "MongoDB",
    percent: 70,
    type: "Backend",
    icon: <DatabaseIcon className="w-4 h-4 text-gray-300" />,
    stars: 3,
  },
  {
    name: "Php",
    percent: 60,
    type: "Backend",
    icon: <Code2 className="w-4 h-4 text-gray-300" />,
    stars: 3,
  },

  {
    name: "Git",
    percent: 80,
    type: "Tools",
    icon: <GitBranch className="w-4 h-4 text-orange-400" />,
    stars: 3,
  },
  {
    name: "GitHub",
    percent: 80,
    type: "Tools",
    icon: <Github className="w-4 h-4 text-white dark:text-black" />,
    stars: 4,
  },
  {
    name: "Vite",
    percent: 80,
    type: "Tools",
    icon: <Box className="w-4 h-4 text-purple-500" />,
    stars: 4,
  },
  
  {
    name: "VS Code",
    percent: 95,
    type: "Tools",
    icon: <Laptop className="w-4 h-4 text-blue-400" />,
    stars: 5,
  },
  {
    name: "Postman",
    percent: 90,
    type: "Tools",
    icon: <NetworkIcon className="w-4 h-4 text-orange-500" />,
    stars: 5,
  },
];

const categoryIcons = {
  Frontend: <Code className="w-5 h-5 text-green-400 animate-pulse shrink-0" />,
  Backend: <Server className="w-5 h-5 text-blue-400 animate-pulse shrink-0" />,
  Tools: <Wrench className="w-5 h-5 text-yellow-400 animate-pulse shrink-0" />,
};

const starIcons = (count) => {
  return Array.from({ length: 5 }).map((_, i) => (
    <span
      key={i}
      className={`${i < count ? "text-yellow-400" : "text-gray-500"} text-xs`}
    >
      ★
    </span>
  ));
};

function Skills() {
  const [activeTab, setActiveTab] = useState("Frontend");

  return (
    <section
      id="skills"
      className="py-20 px-6 sm:px-8 md:px-12 lg:px-20 bg-slate-900 text-white dark:bg-white dark:text-slate-900 transition-colors duration-300"
    >
      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold mb-4">
          My <span className="text-green-400 dark:text-green-600">Skills</span>
        </h2>
        <p className="text-gray-400 dark:text-gray-600 max-w-xl mx-auto">
          Technologies I use to craft modern, responsive web apps.
        </p>
      </div>

      <div className="flex justify-center gap-6 mb-10">
        {["Frontend", "Backend", "Tools"].map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveTab(cat)}
            className={`px-4 py-2 rounded-full transition-all duration-300 text-sm font-semibold border ${
              activeTab === cat
                ? "bg-green-500 text-white"
                : "border-gray-500 text-gray-300 dark:text-gray-700"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <motion.div
        key={activeTab}
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="grid sm:grid-cols-2 md:grid-cols-3 gap-8"
      >
        {skills
          .filter((skill) => skill.type === activeTab)
          .map((skill) => (
            <motion.div
              key={skill.name}
              className="bg-slate-800 dark:bg-gray-100 p-6 rounded-xl shadow-md"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
            >
              <div className="flex items-center gap-2 mb-1">
                {skill.icon}
                <span className="text-sm font-medium text-gray-300 dark:text-gray-700">
                  {skill.name}
                </span>
                <span className="ml-auto text-sm font-medium text-green-400 dark:text-green-600">
                  {skill.percent}%
                </span>
              </div>
              <div className="w-full bg-slate-700 dark:bg-gray-300 rounded-full h-2.5 mb-1">
                <motion.div
                  className="bg-green-500 h-2.5 rounded-full"
                  initial={{ width: 0 }}
                  animate={{ width: `${skill.percent}%` }}
                  transition={{ duration: 1 }}
                />
              </div>
              <div className="mt-1">{starIcons(skill.stars)}</div>
            </motion.div>
          ))}
      </motion.div>
    </section>
  );
}

export default Skills;
