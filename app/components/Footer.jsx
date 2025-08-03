import { FaGithub, FaLinkedin } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-gray-1100 text-gray-400 px-6 py-10">
      <div className="max-w-6xl mx-auto flex  flex-col md:flex-row justify-between gap-10">
        {/* Left Section */}
        <div>
          <h2 className="text-2xl font-b  old">
            <span className="text-blue-400">Raven P.</span>
          </h2>
          <p className="mt-2">Web Developer</p>
        </div>

        {/* Right Section: Links */}
        <div className="flex flex-wrap gap-16">
          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-white mb-2">QUICK LINKS</h3>
            <ul className="space-y-1">
              <li>
                <a href="#about" className="hover:text-white transition-colors">
                  About
                </a>
              </li>
              <li>
                <a href="#projects" className="hover:text-white transition-colors">
                  Projects
                </a>
              </li>
            </ul>
          </div>
 
          {/* Follow Me */}
          <div>
            <h3 className="font-semibold text-white mb-2">FOLLOW ME</h3>
            <ul className="space-y-1">
              <li>
                <a
                  href="https://github.com/ravenprevendido"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  Github
                </a>
              </li>
              <li>
                <a
                  href="https://www.linkedin.com/in/raven-prevendido-379516312/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  Linkedin
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Divider */}
      <hr className="my-6 border-gray-600" />

      {/* Bottom Section */}
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center text-sm text-gray-500">
        <p>© 2025 Raven P. || Web Developer. All Rights Reserved.</p>
        <div className="flex gap-4 mt-4 md:mt-0">
          <a
            href="https://github.com/ravenprevendido"
            aria-label="GitHub"
            className="hover:text-white transition-colors"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaGithub size={20} />
          </a>
          <a
            href="https://www.linkedin.com/in/raven-prevendido-379516312/"
            aria-label="LinkedIn"
            className="hover:text-white transition-colors"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaLinkedin size={20} />
          </a>
        </div>
      </div>
    </footer>
  );
}
