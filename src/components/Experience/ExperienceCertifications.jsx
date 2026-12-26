import Tilt from "react-parallax-tilt";
import { ExperienceInfo, CertificationsInfo } from "../../constants";
import { FaBriefcase, FaCertificate, FaCalendarAlt, FaCheckCircle } from "react-icons/fa";

const ExperienceCertifications = () => {
  return (
    <section
      id="experience"
      className="relative py-20 px-[6vw] lg:px-[12vw] font-sans"
    >
      {/* Background Accent Blur */}
      <div className="absolute top-1/3 right-10 w-80 h-80 bg-indigo-900/10 rounded-full blur-3xl pointer-events-none"></div>

      {/* Section Title */}
      <div className="text-center mb-14">
        <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
          EXPERIENCE &{" "}
          <span className="bg-gradient-to-r from-purple-400 to-indigo-400 bg-clip-text text-transparent">
            CERTIFICATIONS
          </span>
        </h2>
        <div className="w-24 h-1.5 bg-gradient-to-r from-purple-500 to-indigo-500 mx-auto mt-4 rounded-full shadow-[0_0_12px_rgba(130,69,236,0.8)]"></div>
        <p className="text-gray-300 mt-4 text-base sm:text-lg max-w-2xl mx-auto font-medium">
          Hands-on industry internship experience and verified technical certifications.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 max-w-6xl mx-auto items-start">
        {/* Internship Column */}
        <div className="lg:col-span-6 space-y-6">
          {ExperienceInfo.map((exp) => (
            <Tilt
              key={exp.id}
              tiltMaxAngleX={6}
              tiltMaxAngleY={6}
              perspective={1000}
              scale={1.01}
              transitionSpeed={800}
            >
              <div className="bg-gray-950/70 backdrop-blur-xl p-7 sm:p-8 rounded-3xl border border-purple-500/20 shadow-[0_10px_30px_rgba(0,0,0,0.5)] hover:border-purple-500/50 transition-all duration-300 relative group">
                <div className="absolute inset-0 bg-gradient-to-br from-purple-600/5 to-indigo-600/5 rounded-3xl pointer-events-none group-hover:from-purple-600/10 transition-all duration-500"></div>

                <div className="flex flex-wrap items-start justify-between gap-4 mb-5 pb-5 border-b border-purple-500/20">
                  <div className="flex items-center gap-4">
                    <div className="p-3.5 rounded-2xl bg-purple-950/60 border border-purple-500/30 text-purple-400 shrink-0">
                      <FaBriefcase size={22} />
                    </div>
                    <div>
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-purple-400">
                        Internship
                      </span>
                      <h3 className="text-xl font-extrabold text-white group-hover:text-purple-300 transition-colors">
                        {exp.company}
                      </h3>
                      <p className="text-sm font-semibold text-indigo-300">
                        {exp.role}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-col items-start sm:items-end gap-1.5">
                    <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-purple-950/60 border border-purple-500/30 text-xs font-semibold text-purple-300">
                      <FaCalendarAlt className="text-xs" />
                      <span>{exp.duration}</span>
                    </div>
                    {exp.location && (
                      <span className="text-xs text-gray-400 font-medium">
                        {exp.location}
                      </span>
                    )}
                  </div>
                </div>

                <p className="text-gray-300 text-sm leading-relaxed">
                  {exp.description}
                </p>
              </div>
            </Tilt>
          ))}
        </div>

        {/* Certifications Column */}
        <div className="lg:col-span-6">
          <div className="bg-gray-950/70 backdrop-blur-xl p-7 sm:p-8 rounded-3xl border border-purple-500/20 shadow-[0_10px_30px_rgba(0,0,0,0.5)]">
            <div className="flex items-center gap-3 mb-6 pb-4 border-b border-purple-500/20">
              <div className="p-3 rounded-2xl bg-purple-950/60 border border-purple-500/30 text-purple-400">
                <FaCertificate size={20} />
              </div>
              <div>
                <h3 className="text-xl font-extrabold text-white">
                  Certifications
                </h3>
                <p className="text-xs text-gray-400">
                  Verified credentials & technical courses
                </p>
              </div>
            </div>

            <div className="space-y-3.5">
              {CertificationsInfo.map((cert) => (
                <div
                  key={cert.id}
                  className="flex items-start gap-3.5 p-4 rounded-2xl bg-gray-900/70 border border-purple-500/15 hover:border-purple-400/50 hover:bg-purple-950/30 transition-all duration-300"
                >
                  <FaCheckCircle className="text-emerald-400 shrink-0 mt-1 text-sm" />
                  <div>
                    <h4 className="text-sm sm:text-base font-bold text-white leading-snug">
                      {cert.title}
                    </h4>
                    <p className="text-xs text-purple-300 font-medium mt-0.5">
                      {cert.issuer}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExperienceCertifications;
