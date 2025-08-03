
// import AboutSection from "./AboutSection/About";
// import Navbar from "./components/Navbar";
// import TechStack from "./components/TechStack";
// import ContactPage from "./contact/ContactPage";
// import EducationPage from "./EducationSection.jsx/EducationPage";
// import HomeSection from "./HomeHeroSection/HomeSection";
// import ProjectSection from "./ProjectSection/ProjectSectionPage";
// export default function Home() {
//   return (
//       <main className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-gray-800 text-white">
//         <Navbar/>
//         <HomeSection/>
//         <AboutSection/> 
//         <TechStack/>
//         <ProjectSection/>
//         <EducationPage/>
//         <ContactPage/>
//       </main>
//   );.
// }

'use client'

import { useRouter } from "next/navigation"
import { useEffect } from "react";

export default function  RpptRedirect() {
  const router = useRouter();

  useEffect(() => {
    router.push('/loading')
  }, [router]);

  return null; 
}