"use client";

import { Menu, Moon, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function Navbar () {

    const [isOpen, setIsOpen] = useState(false);
    const [activeSection, setActiveSection] = useState("");
    const links = [
        'Home',
        'About',
        'Projects',
        'Education',
        'Contact'   
    ]

    useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + window.innerHeight / 2;

      links.forEach((link) => {
        const id = link.toLowerCase();
        const section = document.getElementById(id);
        if (section) {
          const { offsetTop, offsetHeight } = section;
          if (
            scrollPosition >= offsetTop &&
            scrollPosition < offsetTop + offsetHeight
          ) {
            setActiveSection(link);
          }
        }
      });
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll(); // Run initially
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

    return(
        <header className="sticky top-0 z-50 bg-black/80 backdrop-blur-md text-white shadow-md">
            <nav className="flex items-center justify-between px-6 py-4">
                <Link href={"/"}><span className="text-blue-600 font-bold">R</span>aven<span className="text-blue-500">.</span></Link>
                <ul className="hidden md:flex gap-6 text-sm">
                     {links.map((item) => (
            <li key={item}>
              <Link
                href={`#${item.toLowerCase()}`}
                className={`transition duration-300 ${
                  activeSection === item
                    ? "text-blue-400 font-semibold scale-105"
                    : "hover:text-blue-400"
                }`}
              >
                {item}
              </Link>
            </li>
          ))}
                </ul>   
                   
                <div className="hidden md:flex items-center gap-4">
                    
                    <Link href={"#contact"}>
                        <button className="bg-blue-500 hover:bg-blue-600 px-4 py-2 text-sm rounded-md">
                            Contact Me
                        </button>
                    </Link>
                </div>

            {/* mobule menu */}
            <button className="md:hidden" onClick={()=> setIsOpen(!isOpen)}>
                {isOpen ? <X/> : <Menu/>}
            </button>
            </nav>
            {isOpen && (
                <div className="md:hidden px-6 pb-4 text-sm bg-black">
                    <ul className="flex flex-col gap-4">
                        {links.map((item) => (
                            <li key={item}> <Link
                  href={`#${item.toLowerCase()}`}
                  onClick={() => setIsOpen(false)}
                  className={`block ${
                    activeSection === item
                      ? "text-blue-400 font-semibold"
                      : "hover:text-blue-400"
                  }`}
                >
                  {item}
                </Link></li>
                        ))}
                        <li>
                            <button className="mt-4 w-full bg-blue-500 hover:bg-blue-600 py-2 rounded-md">
                                Contact me
                            </button>
                        </li>
                    </ul>
                </div>
            )}
        </header>
    )
}