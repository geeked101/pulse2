import React from "react";
import SectionWrapper from "./SectionWrapper";
import { ABOUT_US_CONTENT } from "../constants";
import vid1 from "../assets/vid1.mp4";
import vid2 from "../assets/vid2.mp4";


const AboutUsSection: React.FC = () => {
  const Icon: React.FC<{ type: string }> = ({ type }) => {
    const base = "h-9 w-9 text-pulse-yellow";
    switch (type) {
      case "T":
        return (
          <svg className={base} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
          </svg>
        );
      case "E":
        return (
          <svg className={base} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M11 3.055A9.001 9.001 0 1020.945 13H11V3.055z" />
            <path strokeLinecap="round" strokeLinejoin="round" d="M20.488 9H15V3.512A9.025 9.025 0 0120.488 9z" />
          </svg>
        );
      case "C":
        return (
          <svg className={base} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 18.657A8 8 0 016.343 7.343S7 9 9 10c0-2 .5-5 2.986-7.014A8.003 8.003 0 0122 12c0 3-1 7-6.657 7.657a8 8 0 01-7.686-7.686z" />
          </svg>
        );
      case "S":
        return (
          <svg className={base} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 016-6h6a6 6 0 016 6v1h-3" />
          </svg>
        );
      default:
        return null;
    }
  };

  return (
    <SectionWrapper
      id="about"
      title={ABOUT_US_CONTENT.title}
      subtitle={ABOUT_US_CONTENT.subtitle}
      bgClassName="bg-neutral-900"
    >
      <div className="max-w-6xl mx-auto px-4">

        {/* VIDEOS - SCROLLABLE GALLERY */}
        <div className="relative mb-16 group">
          <div className="flex gap-6 overflow-x-auto pb-8 snap-x snap-mandatory scrollbar-hide no-scrollbar">
            {[
              vid1,
              vid2,
              "https://assets.mixkit.co/videos/preview/mixkit-man-training-on-the-treadmill-22645-large.mp4",
              
            ].map((videoSrc, i) => (
              <div 
                key={i} 
                className="flex-none w-[85%] md:w-[45%] lg:w-[31%] snap-center overflow-hidden rounded-2xl bg-black shadow-2xl relative aspect-[4/5] md:aspect-[3/4]"
              >
                <video
                  autoPlay
                  muted
                  loop
                  playsInline
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 hover:scale-110"
                >
                  <source src={videoSrc} type="video/mp4" />
                </video>
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
            ))}
          </div>
          {/* Custom Scroll Indicator for Desktop */}
          <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 flex gap-2">
            {[0, 1, 2, 3, 4].map((i) => (
              <div key={i} className="h-1 w-8 rounded-full bg-pulse-yellow/20 overflow-hidden">
                <div className="h-full bg-pulse-yellow animate-pulse" style={{ animationDelay: `${i * 0.2}s` }}></div>
              </div>
            ))}
          </div>
        </div>

        {/* TEXT */}
        <div className="max-w-4xl mx-auto text-center space-y-6 mb-24">
          {ABOUT_US_CONTENT.paragraphs.map((p, i) => (
            <p
              key={i}
              className="text-gray-300 text-lg md:text-xl leading-relaxed"
            >
              {p}
            </p>
          ))}
        </div>

        {/* FEATURES */}
        <h3 className="text-center text-4xl md:text-5xl font-extrabold text-pulse-yellow mb-14 tracking-wide">
          WHY CHOOSE PULSE
        </h3>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {ABOUT_US_CONTENT.features.map(feature => (
            <div
              key={feature.title}
              className="bg-neutral-800 border border-white/5 p-8 rounded-xl text-center transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-pulse-yellow/20"
            >
              <div className="flex justify-center mb-5">
                <Icon type={feature.icon} />
              </div>
              <h4 className="text-lg font-semibold text-pulse-yellow mb-3">
                {feature.title}
              </h4>
              <p className="text-gray-400 text-sm leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </SectionWrapper>
  );
};

export default AboutUsSection;
