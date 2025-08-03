"use client";

import Image from "next/image";
import profile from "/public/jackethood.png"
import { motion } from "framer-motion";
import { useRef, useState } from "react";
import { Mic } from "lucide-react";

export default function AboutSection() {
     const [isSpeaking, setIsSpeaking] = useState(false);
     const utteranceRef = useRef(null);

     const handleMicClick = () => {
        if (speechSynthesis.speaking) {
        speechSynthesis.cancel();
        setIsSpeaking(false);
        return;
    }

    const utterance = new SpeechSynthesisUtterance(
      `I'm a passionate web developer with experiencing in building
             modern and interactive user interfaces. I'm Motivated and growth-oriented professional seeking opportunites to learn, contribute, and thrive In a dynamic environment Brings a strong work ethic, a passion for continous learning
             ,and a commitment to personal and professiona development. Eager to join a company that values potential, supports growth through mentorship and training, and fosters a collaborative culture. I enjoy crafting elegant solutions to complex problems, and I'm always learning the leatest tools and technologies`
    );

    utterance.rate = 1;
    utterance.pitch = 1;

    utterance.onstart = () => {
      setIsSpeaking(true);
    };

    utterance.onend = () => {
      setIsSpeaking(false);
      utteranceRef.current = null; // Clear ref to avoid auto-repeat
    };

    utteranceRef.current = utterance;
    speechSynthesis.speak(utterance);
  };


    return(
        <section id="about" className=" w-full overflow-hidden min-h-screen px-8 py-20 max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-12">
        <motion.div initial={{opacity: 0, x: -50}} whileInView={{opacity: 1, x:0}} transition={{duration: 0.6, ease: 'easeOut'}}
        viewport={{once: true}}
        className="w-64 h-64 relative shrink-0"
        >
            <Image
                src={profile}
                alt="Profile"
                fill
                className={`rounded-xl object-cover shadow-lg border-2  transition duration-500 ${
                  isSpeaking
                    ? "brightness-125 drop-shadow-[0_0_20px_#3b82f6]"
                    : "brightness-100"
                }`}
            />
            
         </motion.div>
         {/* right text na nga */}
         <motion.div
         initial={{opacity: 0, x: 50}}
         whileInView={{opacity: 1, x:0}}
         transition={{duration: 0.6, ease: 'easeOut'}}
         values={{once: true}}
         className="text-white max-w-xl space-y-4"
         >
            <h2 className="text-3xl font-bold text-blue-400">About Me</h2>
            <button
                onClick={handleMicClick}
                className="relative flex items-center gap-2 hover:scale-110 transition-transform"
                aria-label="Speak About me"
            >
            <Mic className={`w-6 h-6 ${
                isSpeaking
                ? 'text-red-400 animate-pulse'
                : 'text-blue-400 hover:text-blue-500'
            }`}
            />
             <span className="text-sm text-gray-400">
            {isSpeaking ? 'Stop' : 'Listen'}
            </span>
            </button>
            <p className="text-gray-300">I`m a passionate web developer with experiencing in building
             modern and interactive user interfaces. </p>I'm Motivated and growth-oriented professional seeking opportunites to learn, contribute, and thrive In a dynamic environment Brings a strong work ethic, a passion for continous learning
             ,and a commitment to personal and professional development. Eager to join a company that values potential, supports growth through mentorship and training, and fosters a collaborative culture.
             <p className="text-gray-400">I enjoy crafting elegant solutions to complex problems, and I`m always learning the leatest tools and technologies</p>
         </motion.div>
        </section>
    )
}














