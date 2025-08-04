'use client'
import { useState } from 'react'



const projects = [
  {
    id: 1,
    title: 'AI Tutor App',
    description: 'An adaptive learning platform powered by AI.',
    fullDescription: 'The AI Tutor App is an intelligent and adaptive learning platform using Gemini API and Supabase. It tailors study paths, tracks student progress, and provides interactive feedback for enhanced user experience.',
    image: '/AItutor.png',
    techStack: ['Next.js', 'Supabase', 'Tailwind CSS', 'Gemini API'],
  },
  {
    id: 2,
    title: 'Cof/tea Web Based POS System',
    description: 'A point-of-sale system for coffee shops.',
    fullDescription: 'The AI Tutor App is an intelligent and adaptive learning platform using Gemini API and Supabase. It tailors study paths, tracks student progress, and provides interactive feedback for enhanced user experience.',
    image: '/cofeee.jpg',
    techStack: ['HTML', 'CSS', 'JavaScript', 'PHP', 'Bootstrap', 'Chart.js'],
  },
  { 
    id: 3,
    title: 'Simple Weathering App ',
    description: 'A simple weathering realtime checking weather.',
    fullDescription: 'Displays real-time weather conditions using the OpenWeather API. Features include dynamic icons, temperature, and city-based search with a minimalist and mobile-friendly layout.',
    image: '/weather.jpg',
    techStack: ['HTML', 'CSS', 'JavaScript', 'weather API'],
    link: 'https://weatheringappsimplelngxd.netlify.app/',
  },
  // Add more projects here
]



export default function ProjectsSection() {
  const [activeCard, setActiveCard] = useState(null)
  const [showOverlay, setShowOverlay] = useState(null)

  return (
    <section className="py-20 bg-gray-900 text-white text-center px-4" id="projects">
      <h2 className="text-4xl font-bold mb-10">Here's My Projects</h2>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((project) => (
          <div
            key={project.id}
            className="relative perspective group"
          >
            <div
              className={`transition-transform duration-700 transform-style-preserve-3d w-full h-96 rounded-xl shadow-lg ${
                activeCard === project.id ? 'rotate-y-180' : ''
              }`}
            >
              {/* FRONT */}
              <div className="absolute w-full h-full backface-hidden bg-gray-800 text-white rounded-xl p-4">
               <a href={project.link} target='_blank' rel='noopener noreferrer'>
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-40 object-cover rounded-lg mb-4"
                />
                </a> 
                <h3 className="text-xl font-semibold">{project.title}</h3>
                <p className="text-sm mt-2">{project.description}</p>
                <div className='flex justify-center gap-4 mt-4'>
                <button className="mt-4 px-4 py-2 bg-blue-500 text-white rounded-lg shadow hover:bg-blue-400 transition"
                onClick={(e) => {
                  e.stopPropagation();
                  setActiveCard(activeCard === project.id ? null : project.id)
                }}
                >
                  View Tech Stack
                </button>
                <button className='mt-4 px-4 bg-gray-500 text-white rounded-lg shadow hover:bg-gray-700 transition'
                  onClick={(e) => {
                    e.stopPropagation()
                    setShowOverlay(project.id)
                  }}
                >
                  Learn More
                </button>
                </div>
              </div>
                                       
              {/* BACK */}
              <div className="absolute w-full h-full backface-hidden rotate-y-180 bg-purple-700 text-white rounded-xl p-6 flex flex-col justify-center items-center">
                <h4 className="text-lg font-bold mb-4">Tech Stack</h4>
                <ul className="space-y-2">
                  {project.techStack.map((tech, idx) => (
                    <li key={idx} className="text-sm">
                       {tech}
                    </li>
                  ))}
                </ul>
                <button
                  className="mt-6 px-4 py-2 bg-white text-purple-700 rounded-lg shadow hover:bg-gray-100 transition"
                  onClick={(e) => {
                    e.stopPropagation()
                    setActiveCard(null)
                  }}
                >
                  Go Back
                </button>
              </div>
            </div>
            

                  {/* effect overlay */}
            {showOverlay === project.id && (
              <div onClick={() => 
                setShowOverlay(null)}
                className='absolute top-0 left-0 w-full h-full bg-black/80 text-white p-6 rounded-xl flex flex-col justify-center items-center transition-opacity duration-500 z-10'
                >
              <h3 className='text-2xl font-bold mb-4'>{project.title}</h3>
              <p className='text-sm max w-xs mb-6'>{project.fullDescription}</p>
              <button
                onClick={(e) => {
                  e.stopPropagation()
                  setShowOverlay(null)
                }}
                className='px-4 py-2 bg-white text-black rounded-lg hover:bg-gray-200 transition'
              >
                Close
              </button>
              </div>
              
            )}
          </div>
        ))}
      </div>
      
      {/* 3D Effect Styles */}
      <style jsx>{`
        .perspective {
          perspective: 1000px;
        }

        .transform-style-preserve-3d {
          transform-style: preserve-3d;
        }

        .rotate-y-180 {
          transform: rotateY(180deg);
        }

        .backface-hidden {
          backface-visibility: hidden;
        }
      `}</style>
      
    </section>
  )
}
