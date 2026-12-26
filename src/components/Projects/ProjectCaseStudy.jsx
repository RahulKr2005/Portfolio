import PropTypes from "prop-types";
import {
  FaArrowLeft,
  FaGithub,
  FaExternalLinkAlt,
  FaCheckCircle,
  FaLayerGroup,
  FaExclamationTriangle,
  FaLightbulb,
  FaChartLine,
  FaTools,
  FaUserCog,
} from "react-icons/fa";

const SectionCard = ({ icon, title, children }) => (
  <section className="bg-gray-950/70 backdrop-blur-xl p-6 sm:p-8 rounded-3xl border border-purple-500/20 shadow-[0_10px_30px_rgba(0,0,0,0.45)] hover:border-purple-500/40 transition-all duration-300">
    <div className="flex items-center gap-3 mb-5 pb-3 border-b border-purple-500/20">
      <div className="p-2.5 rounded-xl bg-purple-950/60 border border-purple-500/30 text-purple-400">
        {icon}
      </div>
      <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
        {title}
      </h2>
    </div>
    {children}
  </section>
);

SectionCard.propTypes = {
  icon: PropTypes.node.isRequired,
  title: PropTypes.string.isRequired,
  children: PropTypes.node.isRequired,
};

const ProjectCaseStudy = ({ project, onBack }) => {
  const { caseStudy } = project;

  return (
    <main className="relative pt-28 pb-20 px-[6vw] lg:px-[12vw] font-sans">
      <div className="max-w-5xl mx-auto space-y-8 animate-fadeIn">
        {/* Top Back Navigation */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gray-900/80 hover:bg-purple-950/60 text-gray-200 hover:text-white border border-purple-500/25 hover:border-purple-400/50 text-xs sm:text-sm font-semibold transition-all duration-300"
          >
            <FaArrowLeft size={13} />
            <span>Back to Projects</span>
          </button>

          <span className="text-xs font-semibold px-3.5 py-1.5 rounded-full bg-purple-950/60 border border-purple-500/30 text-purple-300">
            {project.category}
          </span>
        </div>

        {/* Hero Header */}
        <header className="bg-gray-950/75 backdrop-blur-xl p-6 sm:p-10 rounded-3xl border border-purple-500/25 shadow-[0_12px_36px_rgba(0,0,0,0.55)] relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-purple-600/10 via-transparent to-indigo-600/10 pointer-events-none"></div>
          <div className="relative z-10">
            <p className="text-xs sm:text-sm font-semibold text-purple-300 uppercase tracking-wider mb-3">
              {caseStudy.subtitle}
            </p>
            <h1 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight mb-4">
              {project.title}
            </h1>
            <p className="text-gray-300 text-sm sm:text-base leading-relaxed max-w-3xl mb-6">
              {project.description}
            </p>

            {/* Primary Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 mb-8">
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 py-3 px-5 rounded-xl bg-gray-900 hover:bg-gray-800 text-gray-100 text-xs sm:text-sm font-semibold border border-purple-500/30 hover:border-purple-400/60 transition-all duration-300"
                >
                  <FaGithub size={16} />
                  <span>View GitHub Repository</span>
                </a>
              )}
              {project.demo && (
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 py-3 px-5 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white text-xs sm:text-sm font-semibold shadow-[0_0_18px_rgba(130,69,236,0.45)] transition-all duration-300"
                >
                  <FaExternalLinkAlt size={13} />
                  <span>Open Live Demo</span>
                </a>
              )}
            </div>

            {/* Dashboard Preview Image */}
            {project.previewImage && (
              <div className="rounded-2xl overflow-hidden border border-purple-500/30 bg-[#080C14] shadow-2xl">
                <img
                  src={project.previewImage}
                  alt={`${project.title} dashboard preview`}
                  className="w-full h-auto object-cover"
                />
              </div>
            )}
          </div>
        </header>

        {/* 1. Project Overview */}
        <SectionCard icon={<FaLayerGroup size={18} />} title="1. Project Overview">
          <p className="text-gray-300 text-sm sm:text-base leading-relaxed">
            {caseStudy.overview}
          </p>
        </SectionCard>

        {/* 2. Problem Statement & 3. Proposed Solution */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <SectionCard icon={<FaExclamationTriangle size={18} />} title="2. Problem Statement">
            <p className="text-gray-300 text-sm sm:text-base leading-relaxed">
              {caseStudy.problemStatement}
            </p>
          </SectionCard>

          <SectionCard icon={<FaLightbulb size={18} />} title="3. Proposed Solution">
            <p className="text-gray-300 text-sm sm:text-base leading-relaxed">
              {caseStudy.proposedSolution}
            </p>
          </SectionCard>
        </div>

        {/* 4. System Architecture */}
        <SectionCard icon={<FaLayerGroup size={18} />} title="4. System Architecture">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {caseStudy.systemArchitecture.map((item) => (
              <div
                key={item.stage}
                className="p-5 rounded-2xl bg-gray-900/70 border border-purple-500/20 hover:border-purple-400/40 transition-colors"
              >
                <h3 className="text-sm sm:text-base font-bold text-purple-300 mb-2">
                  {item.stage}
                </h3>
                <p className="text-gray-300 text-xs sm:text-sm leading-relaxed">
                  {item.details}
                </p>
              </div>
            ))}
          </div>
        </SectionCard>

        {/* 5. Technologies Used */}
        <SectionCard icon={<FaTools size={18} />} title="5. Technologies Used">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {caseStudy.technologiesUsed.map((group) => (
              <div
                key={group.group}
                className="p-5 rounded-2xl bg-gray-900/70 border border-purple-500/20"
              >
                <h3 className="text-sm font-bold text-white mb-3 pb-2 border-b border-purple-500/15">
                  {group.group}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((tech) => (
                    <span
                      key={tech}
                      className="text-xs font-medium px-2.5 py-1 rounded-lg bg-purple-950/60 text-purple-200 border border-purple-500/25"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </SectionCard>

        {/* 6. Key Features & 7. My Contributions */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <SectionCard icon={<FaCheckCircle size={18} />} title="6. Key Features">
            <ul className="space-y-3">
              {caseStudy.keyFeatures.map((feature) => (
                <li key={feature} className="flex items-start gap-2.5 text-gray-300 text-xs sm:text-sm leading-relaxed">
                  <FaCheckCircle className="text-purple-400 mt-1 shrink-0" size={14} />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </SectionCard>

          <SectionCard icon={<FaUserCog size={18} />} title="7. My Contributions">
            <ul className="space-y-3">
              {caseStudy.contributions.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-gray-300 text-xs sm:text-sm leading-relaxed">
                  <FaCheckCircle className="text-indigo-400 mt-1 shrink-0" size={14} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </SectionCard>
        </div>

        {/* 8. Challenges and Solutions */}
        <SectionCard icon={<FaExclamationTriangle size={18} />} title="8. Challenges and Solutions">
          <div className="space-y-4">
            {caseStudy.challengesAndSolutions.map((entry) => (
              <div
                key={entry.challenge}
                className="p-5 rounded-2xl bg-gray-900/70 border border-purple-500/20 grid grid-cols-1 md:grid-cols-2 gap-4"
              >
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-amber-400 block mb-1">
                    Challenge
                  </span>
                  <p className="text-gray-200 text-xs sm:text-sm leading-relaxed">
                    {entry.challenge}
                  </p>
                </div>
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-400 block mb-1">
                    Solution
                  </span>
                  <p className="text-gray-300 text-xs sm:text-sm leading-relaxed">
                    {entry.solution}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </SectionCard>

        {/* 9. Results and Learning */}
        <SectionCard icon={<FaChartLine size={18} />} title="9. Results and Learning">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
            {caseStudy.resultsAndLearning.metrics.map((metric) => (
              <div
                key={metric.label}
                className="p-4 rounded-2xl bg-gray-900/80 border border-purple-500/25"
              >
                <p className="text-xs font-semibold text-purple-300 uppercase tracking-wide mb-1">
                  {metric.label}
                </p>
                <p className="text-xl sm:text-2xl font-extrabold text-white mb-1">
                  {metric.value}
                </p>
                <p className="text-xs text-gray-400 leading-relaxed">
                  {metric.note}
                </p>
              </div>
            ))}
          </div>
          <p className="text-gray-300 text-sm sm:text-base leading-relaxed bg-purple-950/25 p-5 rounded-2xl border border-purple-500/20">
            {caseStudy.resultsAndLearning.learnings}
          </p>
        </SectionCard>

        {/* 10. GitHub and Live Demo Links */}
        <SectionCard icon={<FaExternalLinkAlt size={16} />} title="10. GitHub & Live Demo Links">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-3">
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 py-3 px-5 rounded-xl bg-gray-900 hover:bg-gray-800 text-gray-100 text-xs sm:text-sm font-semibold border border-purple-500/30 hover:border-purple-400/60 transition-all duration-300"
                >
                  <FaGithub size={16} />
                  <span>GitHub Repository</span>
                </a>
              )}
              {project.demo && (
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 py-3 px-5 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white text-xs sm:text-sm font-semibold shadow-[0_0_18px_rgba(130,69,236,0.45)] transition-all duration-300"
                >
                  <FaExternalLinkAlt size={13} />
                  <span>Live Application</span>
                </a>
              )}
            </div>

            <button
              type="button"
              onClick={onBack}
              className="inline-flex items-center gap-2 py-3 px-5 rounded-xl bg-purple-950/50 hover:bg-purple-900/60 text-purple-200 hover:text-white text-xs sm:text-sm font-semibold border border-purple-500/30 transition-all duration-300"
            >
              <FaArrowLeft size={13} />
              <span>Back to All Projects</span>
            </button>
          </div>
        </SectionCard>
      </div>
    </main>
  );
};

ProjectCaseStudy.propTypes = {
  project: PropTypes.shape({
    title: PropTypes.string.isRequired,
    description: PropTypes.string.isRequired,
    category: PropTypes.string.isRequired,
    previewImage: PropTypes.string,
    github: PropTypes.string,
    demo: PropTypes.string,
    caseStudy: PropTypes.object.isRequired,
  }).isRequired,
  onBack: PropTypes.func.isRequired,
};

export default ProjectCaseStudy;
