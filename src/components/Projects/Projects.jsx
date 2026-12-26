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
  FaStar,
  FaCodeBranch,
  FaSearch,
  FaSpinner,
  FaCode,
} from "react-icons/fa";

const REPOS_PER_PAGE = 6;

const Projects = ({ onSelectProject }) => {
  const [filter, setFilter] = useState("All");

  // Dynamic GitHub repositories state
  const [githubRepos, setGithubRepos] = useState([]);
  const [isLoadingRepos, setIsLoadingRepos] = useState(true);
  const [reposError, setReposError] = useState("");
  const [repoSearch, setRepoSearch] = useState("");
  const [repoTechFilter, setRepoTechFilter] = useState("All");
  const [visibleCount, setVisibleCount] = useState(REPOS_PER_PAGE);

  const categories = ["All", "AI/ML & Full Stack", "Full Stack"];

  const filteredProjects =
    filter === "All"
      ? ProjectsInfo
      : ProjectsInfo.filter((item) => item.category === filter);

  useEffect(() => {
    const controller = new AbortController();

    async function loadRepos() {
      setIsLoadingRepos(true);
      setReposError("");
      try {
        const { repos } = await fetchPublicGitHubRepos(controller.signal);
        setGithubRepos(repos);
      } catch (err) {
        if (err?.name !== "AbortError") {
          setReposError(err?.message || "Failed to load GitHub repositories.");
        }
      } finally {
        setIsLoadingRepos(false);
      }
    }

    loadRepos();
    return () => controller.abort();
  }, []);

  const availableTechFilters = useMemo(() => {
    const langs = new Set();
    githubRepos.forEach((repo) => {
      if (repo.language) langs.add(repo.language);
    });
    return ["All", ...Array.from(langs)];
  }, [githubRepos]);

  const filteredGithubRepos = useMemo(() => {
    const query = repoSearch.trim().toLowerCase();
    return githubRepos.filter((repo) => {
      const matchesTech =
        repoTechFilter === "All" ||
        repo.language === repoTechFilter ||
        repo.tags.some((t) => t.toLowerCase() === repoTechFilter.toLowerCase());

      if (!matchesTech) return false;
      if (!query) return true;

      return (
        repo.name.toLowerCase().includes(query) ||
        (repo.description && repo.description.toLowerCase().includes(query)) ||
        repo.tags.some((t) => t.toLowerCase().includes(query))
      );
    });
  }, [githubRepos, repoSearch, repoTechFilter]);

  const visibleGithubRepos = filteredGithubRepos.slice(0, visibleCount);
  const hasMoreRepos = visibleCount < filteredGithubRepos.length;

  const handleTechFilterChange = (tech) => {
    setRepoTechFilter(tech);
    setVisibleCount(REPOS_PER_PAGE);
  };

  const handleSearchChange = (e) => {
    setRepoSearch(e.target.value);
    setVisibleCount(REPOS_PER_PAGE);
  };

  return (
    <section id="projects" className="relative py-20 px-[6vw] lg:px-[12vw] font-sans">
      {/* Background Accent Blur */}
      <div className="absolute top-1/3 left-0 w-80 h-80 bg-indigo-900/10 rounded-full blur-3xl pointer-events-none"></div>

      {/* Section Title */}
      <div className="text-center mb-12">
        <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
          FEATURED <span className="bg-gradient-to-r from-purple-400 to-indigo-400 bg-clip-text text-transparent">PROJECTS</span>
        </h2>
        <div className="w-24 h-1.5 bg-gradient-to-r from-purple-500 to-indigo-500 mx-auto mt-4 rounded-full shadow-[0_0_12px_rgba(130,69,236,0.8)]"></div>
        <p className="text-gray-300 mt-4 text-base sm:text-lg max-w-2xl mx-auto font-medium">
          Full-stack and AI/ML engineering projects built for real-world impact, scalability, and clean architecture.
        </p>
      </div>

      {/* Category Filter Pills */}
      <div className="flex flex-wrap justify-center items-center gap-2 sm:gap-3 mb-12">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-all duration-300 ${
              filter === cat
                ? "bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-[0_0_20px_rgba(130,69,236,0.6)] border border-purple-400/40"
                : "bg-gray-900/60 text-gray-400 hover:text-white hover:bg-purple-950/40 border border-purple-500/10"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Featured Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredProjects.map((project) => (
          <Tilt
            key={project.id}
            tiltMaxAngleX={6}
            tiltMaxAngleY={6}
            perspective={1000}
            scale={1.02}
            transitionSpeed={800}
            className="flex"
          >
            <div className="w-full flex flex-col justify-between bg-gray-950/70 backdrop-blur-xl p-6 sm:p-7 rounded-3xl border border-purple-500/20 shadow-[0_10px_30px_rgba(0,0,0,0.5)] hover:border-purple-500/50 transition-all duration-300 group relative">
              
              {/* Card Ambient Glow */}
              <div className="absolute inset-0 bg-gradient-to-br from-purple-600/5 via-transparent to-indigo-600/5 rounded-3xl pointer-events-none group-hover:from-purple-600/10 group-hover:to-indigo-600/10 transition-all duration-500"></div>

              <div>
                {/* Header: Icon & Category */}
                <div className="flex items-center justify-between mb-4">
                  <div className="p-3 rounded-2xl bg-purple-950/60 border border-purple-500/30 text-purple-400 group-hover:scale-110 transition-transform duration-300">
                    <FaFolderOpen size={20} />
                  </div>
                  <span className="text-xs font-semibold px-3 py-1 rounded-full bg-purple-950/60 border border-purple-500/30 text-purple-300">
                    {project.category}
                  </span>
                </div>

                {/* Title */}
                <h3
                  onClick={() => project.caseStudy && onSelectProject?.(project.slug)}
                  className={`text-lg sm:text-xl font-bold text-white mb-2.5 group-hover:text-purple-300 transition-colors duration-300 ${
                    project.caseStudy ? "cursor-pointer" : ""
                  }`}
                >
                  {project.title}
                </h3>

                {/* Highlights / Description */}
                {project.highlights ? (
                  <ul className="space-y-2 mb-5">
                    {project.highlights.map((point, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2 text-gray-300 text-xs sm:text-sm leading-relaxed"
                      >
                        <FaCheckCircle className="text-purple-400 shrink-0 mt-1 text-[11px]" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-gray-300 text-xs sm:text-sm leading-relaxed mb-4">
                    {project.description}
                  </p>
                )}

                {project.caseStudy && (
                  <button
                    type="button"
                    onClick={() => onSelectProject?.(project.slug)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-purple-400 hover:text-purple-300 mb-5 transition-colors"
                  >
                    <FaBookOpen size={12} />
                    <span>Read Case Study &rarr;</span>
                  </button>
                )}
              </div>

              <div>
                {/* Tags */}
                <div className="flex flex-wrap gap-1.5 mb-6">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[11px] font-medium px-2.5 py-1 rounded-lg bg-gray-900 text-gray-300 border border-gray-800"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Action Links */}
                <div className="flex items-center gap-3 pt-4 border-t border-purple-500/15">
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl bg-gray-900 hover:bg-gray-800 text-gray-200 hover:text-white text-xs font-semibold border border-purple-500/20 hover:border-purple-500/50 transition-all duration-300"
                    >
                      <FaGithub size={14} />
                      <span>Source Code</span>
                    </a>
                  )}

                  {project.demo && (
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
        ))}
      </div>

      {/* Dynamic GitHub Public Repositories Section */}
      <div className="mt-24 pt-16 border-t border-purple-500/20">
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-purple-950/60 border border-purple-500/30 text-xs font-semibold text-purple-300 mb-4">
            <FaGithub />
            <span>Synced Live from GitHub (@RahulKr2005)</span>
          </div>
          <h3 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
            MORE GITHUB{" "}
            <span className="bg-gradient-to-r from-purple-400 to-indigo-400 bg-clip-text text-transparent">
              REPOSITORIES
            </span>
          </h3>
          <p className="text-gray-400 mt-3 text-sm sm:text-base max-w-2xl mx-auto">
            Additional public repositories automatically fetched from my GitHub profile.
          </p>
        </div>

        {/* Search & Language Filters */}
        <div className="max-w-4xl mx-auto mb-10 space-y-4">
          <div className="relative">
            <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-sm" />
            <input
              type="text"
              value={repoSearch}
              onChange={handleSearchChange}
              placeholder="Search repositories by name, description, or technology..."
              className="w-full pl-11 pr-4 py-3.5 rounded-2xl bg-gray-950/80 text-white placeholder-gray-500 text-sm border border-purple-500/20 focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 transition"
            />
          </div>

          {availableTechFilters.length > 1 && (
            <div className="flex flex-wrap justify-center gap-2">
              {availableTechFilters.map((tech) => (
                <button
                  key={tech}
                  type="button"
                  onClick={() => handleTechFilterChange(tech)}
                  className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all duration-300 ${
                    repoTechFilter === tech
                      ? "bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-[0_0_14px_rgba(130,69,236,0.5)] border border-purple-400/40"
                      : "bg-gray-900/70 text-gray-400 hover:text-white border border-purple-500/15"
                  }`}
                >
                  {tech}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Loading / Error / Repo Cards */}
        {isLoadingRepos ? (
          <div className="py-12 flex flex-col items-center justify-center text-gray-300 gap-3">
            <FaSpinner className="animate-spin text-2xl text-purple-400" />
            <span className="text-sm">Fetching public repositories from GitHub...</span>
          </div>
        ) : reposError ? (
          <div className="max-w-xl mx-auto p-6 rounded-2xl bg-gray-950/70 border border-purple-500/25 text-center space-y-3">
            <p className="text-sm text-gray-300">{reposError}</p>
            <a
              href="https://github.com/RahulKr2005?tab=repositories"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-purple-900/50 hover:bg-purple-800/70 border border-purple-500/30 text-purple-200 text-xs font-semibold transition"
            >
              <FaGithub />
              <span>View Repositories on GitHub</span>
            </a>
          </div>
        ) : filteredGithubRepos.length === 0 ? (
          <div className="text-center py-10 text-sm text-gray-400">
            No matching repositories found.
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {visibleGithubRepos.map((repo) => (
                <div
                  key={repo.id}
                  className="flex flex-col justify-between bg-gray-950/70 backdrop-blur-xl p-6 rounded-3xl border border-purple-500/20 shadow-[0_8px_24px_rgba(0,0,0,0.45)] hover:border-purple-500/50 hover:-translate-y-1 transition-all duration-300 group"
                >
                  <div>
                    {/* Visual Header */}
                    <div className="flex items-center justify-between mb-4">
                      <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-purple-950/60 border border-purple-500/30 text-purple-300 text-xs font-semibold">
                        <FaCode className="text-purple-400" />
                        <span>{repo.language || "Repository"}</span>
                      </div>

                      <div className="flex items-center gap-3 text-xs text-gray-400">
                        <span className="inline-flex items-center gap-1" title="Stars">
                          <FaStar className="text-amber-400" />
                          {repo.stars}
                        </span>
                        <span className="inline-flex items-center gap-1" title="Forks">
                          <FaCodeBranch className="text-purple-400" />
                          {repo.forks}
                        </span>
                      </div>
                    </div>

                    <h4 className="text-lg font-bold text-white mb-2 group-hover:text-purple-300 transition-colors break-words">
                      {repo.name}
                    </h4>

                    {repo.description && (
                      <p className="text-xs sm:text-sm text-gray-300 leading-relaxed mb-4">
                        {repo.description}
                      </p>
                    )}
                  </div>

                  <div>
                    {repo.tags.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 mb-5">
                        {repo.tags.slice(0, 6).map((tag) => (
                          <span
                            key={tag}
                            className="text-[11px] font-medium px-2.5 py-1 rounded-lg bg-gray-900 text-gray-300 border border-gray-800"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}

                    <div className="flex items-center gap-2.5 pt-4 border-t border-purple-500/15">
                      <a
                        href={repo.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl bg-gray-900 hover:bg-gray-800 text-gray-200 hover:text-white text-xs font-semibold border border-purple-500/20 hover:border-purple-500/50 transition"
                      >
                        <FaGithub size={14} />
                        <span>GitHub Repo</span>
                      </a>

                      {repo.demo && (
                        <a
                          href={repo.demo}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white text-xs font-semibold transition"
                        >
                          <FaExternalLinkAlt size={12} />
                          <span>Live Demo</span>
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Pagination / Load More */}
            <div className="mt-10 text-center space-y-3">
              <p className="text-xs text-gray-400">
                Showing {visibleGithubRepos.length} of {filteredGithubRepos.length} repositories
              </p>
              {hasMoreRepos && (
                <button
                  type="button"
                  onClick={() => setVisibleCount((prev) => prev + REPOS_PER_PAGE)}
                  className="px-6 py-3 rounded-xl bg-purple-950/60 hover:bg-purple-900/70 border border-purple-500/30 text-purple-200 hover:text-white text-xs sm:text-sm font-semibold transition shadow-[0_0_15px_rgba(130,69,236,0.25)]"
                >
                  Load More Repositories
                </button>
              )}
            </div>
          </>
        )}
      </div>
    </section>
  );
};

Projects.propTypes = {
  onSelectProject: PropTypes.func,
};

export default Projects;
