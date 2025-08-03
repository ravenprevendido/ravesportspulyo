import Image from "next/image";
import profile from '/public/jackethood.png'
export default function HomeSection () {
    return(
      <section id="home" className="flex flex-col-reverse md:flex-row items-center  justify-between gap-10 px-8 pt-20 max-w-6xl mx-auto">
         
          <div className="w-full md:w-1/2 text-center md:text-left space-y-4 max-w-xl">
            <h1 className="text-4xl sm:text-5xl font-bold">Hi, I`m Raven </h1>
            <h2 className="text-2xl sm:text-3xl text-blue-400">A Creative Web Developer</h2>
            <p className="text-gray-300">I love building modern web, applications that are fast, responsive, and engaging</p>
        <div className="flex flex-wrap gap-4 justify-center md:justify-start">
          <button className="bg-blue-500 hover:bg-blue-600 px-4 py-2 rounded-md">
            View My Projects
          </button>
          <a href="/raven-resume.pdf" download="raven-resume"><button className="border border-white px-4 py-2 rounded-md hover:bg-white hover:text-black transition">
            Download CV     
            </button>
          </a> 
            </div>
          </div>
        {/* Image right here */}
        <div className="w-full md:w-1/2 flex justify-center md:justify-end">
        
        <div className="relative w-80 h-80 shrink-0">
        <div className="absolute inset-0 rounded-full animate-pulse bg-blue-500 blur-2xl opacity-30 scale-105 z-0"></div>
            <Image
                src={profile}
                alt="Jackethood"
                fill
                className="rounded-full object-cover border-1 border-blue-500 relative z-10 shadow-xl"
            />
            </div>
        </div>
        </section>  
    )
}