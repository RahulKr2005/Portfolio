import Tilt from "react-parallax-tilt";
import { AchievementsInfo } from "../../constants";
import { FaTrophy, FaCode, FaRocket } from "react-icons/fa";

const iconMap = {
  1: FaCode,
  2: FaTrophy,
  3: FaRocket,
};

const Achievements = () => {
  return (
    <section
      id="achievements"
      className="relative py-20 px-[6vw] lg:px-[12vw] font-sans"
    >
      {/* Background Accent Blur */}
      <div className="absolute top-1/2 left-0 w-72 h-72 bg-purple-900/10 rounded-full blur-3xl pointer-events-none"></div>

      {/* Section Title */}
      <div className="text-center mb-14">
        <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
          KEY{" "}
          <span className="bg-gradient-to-r from-purple-400 to-indigo-400 bg-clip-text text-transparent">
            ACHIEVEMENTS
          </span>
        </h2>
        <div className="w-24 h-1.5 bg-gradient-to-r from-purple-500 to-indigo-500 mx-auto mt-4 rounded-full shadow-[0_0_12px_rgba(130,69,236,0.8)]"></div>
        <p className="text-gray-300 mt-4 text-base sm:text-lg max-w-2xl mx-auto font-medium">
          Consistent problem solving, competitive coding, and shipping real-world full-stack applications.
        </p>
      </div>

      {/* Achievement Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-7 max-w-6xl mx-auto">
        {AchievementsInfo.map((item) => {
          const IconComponent = iconMap[item.id] || FaTrophy;
          return (
            <Tilt
              key={item.id}
              tiltMaxAngleX={8}
              tiltMaxAngleY={8}
              perspective={1000}
              scale={1.02}
              transitionSpeed={800}
              className="flex"
            >
              <div className="w-full bg-gray-950/70 backdrop-blur-xl p-7 rounded-3xl border border-purple-500/20 shadow-[0_10px_30px_rgba(0,0,0,0.5)] hover:border-purple-500/50 transition-all duration-300 group relative flex flex-col justify-between">
                <div className="absolute inset-0 bg-gradient-to-br from-purple-600/5 to-indigo-600/5 rounded-3xl pointer-events-none group-hover:from-purple-600/10 transition-all duration-500"></div>

                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div className="p-3.5 rounded-2xl bg-purple-950/60 border border-purple-500/30 text-purple-400 group-hover:scale-110 transition-transform duration-300">
                      <IconComponent size={22} />
                    </div>
                    <span className="text-xs font-semibold px-3 py-1 rounded-full bg-purple-950/60 border border-purple-500/30 text-purple-300">
                      {item.highlight}
                    </span>
                  </div>

                  <p className="text-2xl sm:text-3xl font-extrabold bg-gradient-to-r from-purple-300 to-indigo-300 bg-clip-text text-transparent mb-2">
                    {item.metric}
                  </p>

                  <h3 className="text-lg font-bold text-white mb-2 group-hover:text-purple-300 transition-colors">
                    {item.title}
                  </h3>

                  <p className="text-gray-300 text-xs sm:text-sm leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            </Tilt>
          );
        })}
      </div>
    </section>
  );
};

export default Achievements;
