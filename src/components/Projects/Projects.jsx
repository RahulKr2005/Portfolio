import { useState, useEffect, useMemo } from "react";
import PropTypes from "prop-types";
import { ProjectsInfo } from "../../constants";
import { fetchPublicGitHubRepos } from "../../services/github";
import Tilt from "react-parallax-tilt";
import {
  FaGithub,
  FaExternalLinkAlt,
  FaFolderOpen,
  FaBookOpen,
  FaCheckCircle,
  FaSearch,
  FaStar,
  FaCode,
} from "react-icons/fa";

const FILTERS = [
  "All Projects",
  "Live Projects",
  "Source Code Available",
  "In Development",
  "Full Stack Development",
  "Python",
  "Java",
  "AI/ML",
  "Data Science",
  "DevOps",
];

const STATUS_STYLES = {
  LIVE: {
    label: "LIVE",
    badgeClass:
      "bg-emerald-950/70 border-emerald-400/40 text-emerald-300",
    dotClass: "bg-emerald-400 animate-pulse",
  },
  "SOURCE CODE AVAILABLE": {
    label: "SOURCE CODE AVAILABLE",
    badgeClass:
      "bg-purple-950/70 border-purple-400/40 text-purple-200",
    dotClass: "bg-purple-400",
  },
  "IN DEVELOPMENT": {
    label: "IN DEVELOPMENT",
    badgeClass:
      "bg-amber-950/70 border-amber-400/40 text-amber-300",
    dotClass: "bg-amber-400 animate-pulse",
  },
};

const STATUS_ORDER = {
  LIVE: 1,
  "SOURCE CODE AVAILABLE": 2,
  "IN DEVELOPMENT": 3,
};

const Projects = ({ onSelectProject }) => {
  const [activeFilter, setActiveFilter] = useState("All Projects");
  const [searchQuery, setSearchQuery] = useState("");
  const [extraRepos, setExtraRepos] = useState([]);

  useEffect(() => {
    const controller = new AbortController();
    fetchPublicGitHubRepos(controller.signal)
      .then(({ repos }) => setExtraRepos(repos))
      .catch(() => {
        // Curated ProjectsInfo remains displayed if GitHub rate limit occurs
      });
    return () => controller.abort();
  }, []);

  const allProjects = useMemo(() => {
    const combined = [...ProjectsInfo, ...extraRepos];
    return combined.sort((a, b) => {
      // 1. Featured Projects first
      if (a.featured && !b.featured) return -1;
      if (!a.featured && b.featured) return 1;
      // 2. Live -> Source Code Available -> In Development
      const orderA = STATUS_ORDER[a.status] || 99;
      const orderB = STATUS_ORDER[b.status] || 99;
      if (orderA !== orderB) return orderA - orderB;
      return 0;
    });
  }, [extraRepos]);

  const filteredProjects = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return allProjects.filter((project) => {
      let matchesFilter = true;
      if (activeFilter === "Live Projects") {
        matchesFilter = project.status === "LIVE";
      } else if (activeFilter === "Source Code Available") {
        matchesFilter = project.status === "SOURCE CODE AVAILABLE";
      } else if (activeFilter === "In Development") {
        matchesFilter = project.status === "IN DEVELOPMENT";
      } else if (activeFilter !== "All Projects") {
        const lowerFilter = activeFilter.toLowerCase();
        matchesFilter =
          project.filterCategories?.some((c) => c.toLowerCase() === lowerFilter) ||
          project.tags?.some((t) => t.toLowerCase().includes(lowerFilter)) ||
          project.category?.toLowerCase().includes(lowerFilter);
      }

      if (!matchesFilter) return false;
      if (!query) return true;

      return (
        project.title.toLowerCase().includes(query) ||
        project.description.toLowerCase().includes(query) ||
        project.tags?.some((t) => t.toLowerCase().includes(query)) ||
        project.category?.toLowerCase().includes(query)
      );
    });
  }, [allProjects, activeFilter, searchQuery]);

  return (
    <section id="projects" className="relative py-20 px-[6vw] lg:px-[12vw] font-sans">
      {/* Background Accent Blur */}
      <div className="absolute top-1/3 left-0 w-80 h-80 bg-indigo-900/10 rounded-full blur-3xl pointer-events-none"></div>

      {/* Section Title */}
      <div className="text-center mb-10">
        <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
          PORTFOLIO{" "}
          <span className="bg-gradient-to-r from-purple-400 to-indigo-400 bg-clip-text text-transparent">
            PROJECTS
          </span>
        </h2>
        <div className="w-24 h-1.5 bg-gradient-to-r from-purple-500 to-indigo-500 mx-auto mt-4 rounded-full shadow-[0_0_12px_rgba(130,69,236,0.8)]"></div>
        <p className="text-gray-300 mt-4 text-base sm:text-lg max-w-2xl mx-auto font-medium">
          A complete showcase of my featured, live deployed, and open-source engineering projects.
        </p>
      </div>

      {/* Search Bar */}
      <div className="max-w-xl mx-auto mb-7">
        <div className="relative">
          <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-sm" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search projects by title, description, or technology..."
            className="w-full pl-11 pr-4 py-3 rounded-2xl bg-gray-950/80 text-white placeholder-gray-500 text-sm border border-purple-500/20 focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 transition"
          />
        </div>
      </div>

      {/* Advanced Filter Pills */}
      <div className="flex flex-wrap justify-center items-center gap-2 sm:gap-2.5 mb-12">
        {FILTERS.map((filterName) => (
          <button
            key={filterName}
            type="button"
            onClick={() => setActiveFilter(filterName)}
            className={`px-4 py-2 rounded-full text-xs font-semibold transition-all duration-300 ${
              activeFilter === filterName
                ? "bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-[0_0_18px_rgba(130,69,236,0.6)] border border-purple-400/40"
                : "bg-gray-900/70 text-gray-400 hover:text-white hover:bg-purple-950/40 border border-purple-500/15"
            }`}
          >
            {filterName}
          </button>
        ))}
      </div>

      {/* Projects Grid */}
      {filteredProjects.length === 0 ? (
        <div className="text-center py-12 px-6 rounded-3xl bg-gray-950/60 border border-purple-500/20 max-w-lg mx-auto">
          <p className="text-gray-300 text-sm">
            No projects match the selected filter.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project) => {
            const statusCfg =
              STATUS_STYLES[project.status] || STATUS_STYLES["SOURCE CODE AVAILABLE"];

            return (
              <Tilt
                key={project.id}
                tiltMaxAngleX={5}
                tiltMaxAngleY={5}
                perspective={1000}
                scale={1.015}
                transitionSpeed={800}
                className="flex"
              >
                <div className="w-full flex flex-col justify-between bg-gray-950/75 backdrop-blur-xl rounded-3xl border border-purple-500/20 shadow-[0_10px_30px_rgba(0,0,0,0.5)] hover:border-purple-500/50 transition-all duration-300 group relative overflow-hidden">
                  {/* Card Ambient Glow */}
                  <div className="absolute inset-0 bg-gradient-to-br from-purple-600/5 via-transparent to-indigo-600/5 rounded-3xl pointer-events-none group-hover:from-purple-600/10 group-hover:to-indigo-600/10 transition-all duration-500"></div>

                  <div>
                    {/* Visual Thumbnail / Banner */}
                    {project.previewImage ? (
                      <div className="relative h-40 w-full overflow-hidden border-b border-purple-500/20">
                        <img
                          src={project.previewImage}
                          alt={project.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-gray-950 via-gray-950/30 to-transparent"></div>
                        <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                          {project.featured && (
                            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-purple-950/90 border border-purple-400/40 text-purple-200 text-[10px] font-bold uppercase tracking-wider">
                              <FaStar className="text-amber-400" /> Featured
                            </span>
                          )}
                          <span
                            className={`ml-auto inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border text-[10px] font-bold uppercase tracking-wider ${statusCfg.badgeClass}`}
                          >
                            <span className={`w-1.5 h-1.5 rounded-full ${statusCfg.dotClass}`}></span>
                            {statusCfg.label}
                          </span>
                        </div>
                      </div>
                    ) : (
                      <div className="relative px-6 pt-6 pb-2">
                        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                          <div className="flex items-center gap-2">
                            <div className="p-2.5 rounded-xl bg-purple-950/60 border border-purple-500/30 text-purple-400 group-hover:scale-110 transition-transform duration-300">
                              {project.featured ? <FaFolderOpen size={18} /> : <FaCode size={18} />}
                            </div>
                            {project.featured && (
                              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-purple-950/70 border border-purple-400/40 text-purple-200 text-[10px] font-bold uppercase tracking-wider">
                                <FaStar className="text-amber-400" /> Featured
                              </span>
                            )}
                          </div>

                          <span
                            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border text-[10px] font-bold uppercase tracking-wider ${statusCfg.badgeClass}`}
                          >
                            <span className={`w-1.5 h-1.5 rounded-full ${statusCfg.dotClass}`}></span>
                            {statusCfg.label}
                          </span>
                        </div>
                      </div>
                    )}

                    {/* Card Body */}
                    <div className="px-6 pt-3 pb-4">
                      <span className="inline-block text-[11px] font-semibold text-purple-400 mb-1.5">
                        {project.category}
                      </span>

                      <h3
                        onClick={() => project.caseStudy && onSelectProject?.(project.slug)}
                        className={`text-lg sm:text-xl font-bold text-white mb-2.5 group-hover:text-purple-300 transition-colors duration-300 ${
                          project.caseStudy ? "cursor-pointer" : ""
                        }`}
                      >
                        {project.title}
                      </h3>

                      <p className="text-gray-300 text-xs sm:text-sm leading-relaxed mb-3">
                        {project.description}
                      </p>

                      {project.highlights && (
                        <ul className="space-y-1.5 mb-4">
                          {project.highlights.slice(0, 3).map((point, idx) => (
                            <li
                              key={idx}
                              className="flex items-start gap-2 text-gray-300 text-xs leading-relaxed"
                            >
                              <FaCheckCircle className="text-purple-400 shrink-0 mt-1 text-[10px]" />
                              <span>{point}</span>
                            </li>
                          ))}
                        </ul>
                      )}

                      {project.caseStudy && (
                        <button
                          type="button"
                          onClick={() => onSelectProject?.(project.slug)}
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-purple-400 hover:text-purple-300 mb-2 transition-colors"
                        >
                          <FaBookOpen size={12} />
                          <span>Read Case Study &rarr;</span>
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Card Footer */}
                  <div className="px-6 pb-6 pt-2">
                    <div className="flex flex-wrap gap-1.5 mb-5">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="text-[11px] font-medium px-2.5 py-1 rounded-lg bg-gray-900 text-gray-300 border border-gray-800"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center gap-3 pt-4 border-t border-purple-500/15">
                      {project.github && (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl bg-gray-900 hover:bg-gray-800 text-gray-200 hover:text-white text-xs font-semibold border border-purple-500/20 hover:border-purple-500/50 transition-all duration-300"
                        >
                          <FaGithub size={14} />
                          <span>GitHub Repository</span>
                        </a>
                      )}

                      {project.status === "LIVE" && project.demo && (
                        <a
                          href={project.demo}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white text-xs font-semibold transition-all duration-300 shadow-[0_0_12px_rgba(130,69,236,0.3)]"
                        >
                          <FaExternalLinkAlt size={12} />
                          <span>Live Demo</span>
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </Tilt>
            );
          })}
        </div>
      )}
    </section>
  );
};

Projects.propTypes = {
  onSelectProject: PropTypes.func,
};

export default Projects;
