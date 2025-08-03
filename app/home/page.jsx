
import AboutSection from "../AboutSection/About";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import TechStack from "../components/TechStack";
import ContactPage from "../contact/ContactPage";
import EducationPage from "../EducationSection.jsx/EducationPage";
import HomeSection from "../HomeHeroSection/HomeSection";
import ProjectSection from "../ProjectSection/ProjectSectionPage";
export default function Home() {
  return (
      <main className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-gray-800 text-white">
        <Navbar/>
        <HomeSection/>
        <AboutSection/>
        <TechStack/>
        <ProjectSection/>
        <EducationPage/>
        <ContactPage/>
        <Footer/>
      </main>
  );
}




