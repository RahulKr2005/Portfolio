import ReactTypingEffect from 'react-typing-effect';
import {
  bioParagraphs,
  professionalHeadline,
  professionalSubtitle,
} from '../../constants';
import { FaGithub, FaLinkedin, FaPaperPlane, FaCode, FaServer, FaCloud } from 'react-icons/fa';

const About = () => {
  return (
    <section
      id="about"
      className="relative py-14 md:py-24 px-[6vw] lg:px-[12vw] font-sans mt-12 md:mt-16 overflow-hidden"
    >
      {/* Background Decorative Elements */}
      <div className="absolute top-1/4 left-10 w-72 h-72 bg-purple-600/15 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-indigo-600/15 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-5xl mx-auto relative z-10 text-center lg:text-left">
        {/* Status Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-purple-950/60 border border-purple-500/30 backdrop-blur-md mb-6 shadow-[0_0_15px_rgba(130,69,236,0.2)]">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse"></span>
          <span className="text-xs sm:text-sm font-medium text-purple-300 tracking-wide uppercase">
            Open to Full-Stack & DevOps Opportunities
          </span>
        </div>

        {/* Main Title */}
        <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white mb-4 tracking-tight leading-tight">
          Hi, I am{' '}
          <span className="bg-gradient-to-r from-purple-400 via-purple-300 to-indigo-400 bg-clip-text text-transparent">
            RAHUL KUMAR
          </span>
        </h1>

        {/* Professional Headline & Subtitle */}
        <h2 className="text-lg sm:text-2xl font-bold text-purple-300 mb-2 leading-snug">
          {professionalHeadline}
        </h2>
        <p className="text-sm sm:text-base font-medium text-indigo-300/90 mb-5">
          {professionalSubtitle}
        </p>

        {/* Typing Subheading */}
        <div className="text-base sm:text-xl font-semibold mb-7 text-purple-400 flex flex-wrap justify-center lg:justify-start items-center gap-2">
          <span className="text-gray-300">Focused on</span>
          <ReactTypingEffect
            text={[
              'Full-Stack Web Applications',
              'Cloud & DevOps Automation',
              'Data Structures & Algorithms (Java)',
            ]}
            speed={70}
            eraseSpeed={35}
            typingDelay={400}
            eraseDelay={2000}
            cursorRenderer={(cursor) => (
              <span className="text-purple-400 font-bold">{cursor}</span>
            )}
          />
        </div>

        {/* Bio Card */}
        <div className="bg-gray-950/60 p-6 sm:p-8 rounded-3xl border border-purple-500/20 backdrop-blur-xl shadow-[0_10px_30px_rgba(0,0,0,0.45)] mb-8 space-y-4 text-left">
          {bioParagraphs.map((paragraph, index) => (
            <p
              key={index}
              className="text-sm sm:text-base text-gray-300 leading-relaxed font-normal"
            >
              {paragraph}
            </p>
          ))}

          {/* Quick Focus Highlights */}
          <div className="pt-3 flex flex-wrap gap-2.5 border-t border-purple-500/15">
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-purple-950/50 border border-purple-500/25 text-purple-200 text-xs font-semibold">
              <FaCode className="text-purple-400" /> React.js, Node.js & Python
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-purple-950/50 border border-purple-500/25 text-purple-200 text-xs font-semibold">
              <FaCloud className="text-indigo-400" /> Linux, Docker & CI/CD
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-purple-950/50 border border-purple-500/25 text-purple-200 text-xs font-semibold">
              <FaServer className="text-emerald-400" /> 150+ LeetCode (Java DSA)
            </span>
          </div>
        </div>

        {/* Call to Actions */}
        <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4">
          <a
            href="#contact"
            className="inline-flex items-center gap-2 text-white py-3.5 px-7 rounded-xl font-bold text-sm sm:text-base transition-all duration-300 transform hover:scale-105 shadow-[0_0_25px_rgba(130,69,236,0.5)] bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500"
          >
            <FaPaperPlane className="text-sm" />
            <span>Send Me A Message</span>
          </a>

          <a
            href="#projects"
            className="inline-flex items-center gap-2 text-purple-300 hover:text-white py-3.5 px-6 rounded-xl font-semibold text-sm sm:text-base transition-all duration-300 bg-purple-950/40 hover:bg-purple-900/50 border border-purple-500/30 backdrop-blur-md"
          >
            <span>Explore Projects &darr;</span>
          </a>

          {/* Quick Social Buttons */}
          <div className="flex items-center gap-3 sm:ml-2">
            <a
              href="https://github.com/RahulKr2005"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3.5 rounded-xl bg-gray-900/80 text-gray-300 hover:text-purple-400 border border-gray-800 hover:border-purple-500/40 transition-all duration-300 hover:scale-110 shadow-md"
              aria-label="GitHub Profile"
            >
              <FaGithub size={20} />
            </a>
            <a
              href="https://www.linkedin.com/in/rahul-kumar-50275b380"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3.5 rounded-xl bg-gray-900/80 text-gray-300 hover:text-purple-400 border border-gray-800 hover:border-purple-500/40 transition-all duration-300 hover:scale-110 shadow-md"
              aria-label="LinkedIn Profile"
            >
              <FaLinkedin size={20} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
