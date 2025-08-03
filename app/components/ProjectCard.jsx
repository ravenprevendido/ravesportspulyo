
// import Image from 'next/image'
// import React from 'react'

// const ProjectCard = ({title, description, tech, link, image}) => {
//   return (
//     <div className='bg-[#111827] roundex-2xl overflow-hidden shadow-md p-6 hover:shadow-xl transition-all flex flex-col justify-between'>
//         <div className='relative w-full h-40 mb-4 rounded-xl overflow-hidden'>
//             <Image
//                 src={image}
//                 alt={`${title} project screenshot`}
//                 fill
//                 className='cover'
//             />    
//         </div>
//         <h3 className='text-white text-xl font-semibold mb-2'>{title}</h3>
         
//         <p className='text-gray-400 text-sm mb-4'>{description}</p>
//         <div className='flex flex-wrap gap-2 mb-4'>
//            {tech.map((t, index) => (
//             <span
//                 key={index}
//                 className={`text-xs px-3 py-1 rounded-full font-semibold ${t.color}`}
//             >
//                   {t.name}
//             </span>
//            ))}
//         </div>
//         {/* View Link */}
//       <a
//         href={link}
//         className="text-sky-400 hover:underline text-sm font-medium inline-flex items-center group"
//       >
//         View Details{' '}
//         <span className="ml-1 transition-transform group-hover:translate-x-1">→</span>
//       </a>
//     </div>
//     )
// }

// export default ProjectCard