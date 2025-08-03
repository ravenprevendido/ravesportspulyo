"use client";
import React from "react";
import { motion } from "framer-motion";

const techCategories = [
  {
    title: "Frontend",
    items: [
      { name: "HTML", icon: "/html.png" },
      { name: "CSS", icon: "/css.png" },
      { name: "JavaScript", icon: "/js.png" },
      { name: "Next.js", icon: "/next.svg" },
      { name: "Tailwind", icon: "/tailwind.png" },
      { name: "Bootstrap", icon: "/bootstrap.png" },
      { name: "TypeScript", icon: "/ts.png" },
    ],
  },
  {
    title: "Backend",
    items: [{ name: "PHP", icon: "/php.png" }],
  },
  {
    title: "Databases",
    items: [
      { name: "MySQL", icon: "/mysql.png" },
      { name: "Prisma", icon: "/prisma.png" },
      { name: "Supabase", icon: "/supabase.png" },
    ],
  },
];


const containerVariants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};
  

const itemsVariants = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0 },
};  




const TechStack = () => {
  return (
    <section className="bg-[#15181f48] py-16 px-6 text-white rounded-xl shadow-2xl max-w-6xl mx-auto">
      <div className="text-center mb-12">
        <h2 className="text-4xl font-extrabold">
          My Skills <span className="text-indigo-500">TechStack</span>
        </h2>
        <p className="text-gray-400 text-sm md:text-base">
          Technologies I use in my development journey.
        </p>
      </div>

      <motion.div
        className="grid gap-10 md:grid-cols-3"
        variants={containerVariants}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
      >
        {techCategories.map((category, index) => (
          <motion.div
            key={index}
            className="bg-[#23263e] p-6 rounded-lg shadow-lg border border-[#2f333d]"
            variants={itemsVariants}
          >
            <h3 className="text-2xl font-semibold mb-4 text-indigo-500 capitalize">
              {category.title}
            </h3>

            <div className="flex flex-wrap gap-4">
              {category.items.map((tech, idx) => (
                <motion.div
                  key={idx}
                  className="flex items-center gap-3 bg-[#2b2f36] px-4 py-2 rounded-full shadow hover:scale-105 transition-transform duration-300"
                  variants={itemsVariants}
                >
                  <img
                    src={tech.icon}
                    alt={tech.name}
                    className="w-6 h-6 object-contain"
                    loading="lazy"
                  />
                  <span className="text-sm font-medium">{tech.name}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
};

export default TechStack;
