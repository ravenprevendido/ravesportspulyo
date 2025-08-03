"use client";
import { motion } from 'framer-motion';
import { BookOpen, GraduationCap } from 'lucide-react';
import React from 'react'


const educationData = [
    {
        title: "Bachelor Of Science in Information Technology",
        school: "Pamantasan Ng Lungsod Ng Muntinlupa ",
        year: "2022 - current",
        description: "expertise of Web development",
        icon: <BookOpen className='w-5 h-5 text-white'/>,
        bgColor: "bg-blue-600",
    },
    {
        title: "Information Communication and Technology (ICT)",
        school: "Las Pinas City National Senior-High School Dona josefa Campus",
        year: "2020 - 2022",
        description: "Graduated with honors",
        icon: <GraduationCap className='w-5 h-5 text-white'/>,
        bgColor: "bg-blue-700",
    },
];

const EducationPage = () => {
  return (
    <section className="py-12 px-4 md:px-16 bg-[#1f2937] text-white" id='education'>
      <div className="text-center mb-10">
        <h2 className="text-3xl md:text-4xl font-bold">Education</h2>
        <p className="text-gray-300">My professional and academic journey.</p>
      </div>

      <div className="relative border-l-2 border-gray-600 pl-6 space-y-10">
        {educationData.map((edu, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: index * 0.2 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className={`absolute -left-12 top-0 w-10 h-10 rounded-full flex items-center justify-center ${edu.bgColor} shadow-lg`}>
              {edu.icon}
            </div>
            <h3 className="text-xl font-semibold">{edu.title}</h3>
            <p className="text-gray-400">{edu.school} | {edu.year}</p>
            <p className="text-gray-300 mt-1">{edu.description}</p>
          </motion.div>
        ))}
      </div>
    </section>
  )
}

export default EducationPage





