import React from 'react';
import { motion } from 'framer-motion';
import { MARQUEE_LOGOS } from '../constants';

const Marquee: React.FC = () => {
  return (
    <section className="py-12 border-y border-earth-green/10 bg-sand/30 overflow-hidden relative group">
      {/* Gradients to fade edges */}
      <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-sand to-transparent z-10 pointer-events-none"></div>
      <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-sand to-transparent z-10 pointer-events-none"></div>

      {/* Container for the scrolling track */}
      <div className="flex w-full overflow-hidden select-none"
        style={{ maskImage: 'linear-gradient(to right, transparent, black 10%, black 90%, transparent)' }}>
        <MarqueeTrack items={MARQUEE_LOGOS} speed={40} />
      </div>
    </section>
  );
};

const MarqueeTrack = ({ items, speed }: { items: typeof MARQUEE_LOGOS, speed: number }) => {
  return (
    <div className="flex min-w-full hover:[animation-play-state:paused] group-hover:[animation-play-state:paused]">
      {/* We need multiple copies to ensure seamless scrolling on large screens */}
      {[0, 1, 2, 3].map((i) => ( // 4 copies to be safe for wide screens
        <motion.div
          key={i}
          className="flex items-center gap-16 md:gap-24 px-8 md:px-12 shrink-0 animate-marquee"
          style={{
            animationDuration: `${speed}s`,
            animationTimingFunction: "linear",
            animationIterationCount: "infinite"
          }}
        >
          {items.map((logo, idx) => (
            <div
              key={`${i}-${idx}`}
              className="relative group/item cursor-pointer flex items-center justify-center transition-all duration-300 transform hover:scale-110"
            >
              {/* Logo Image */}
              <img
                src={logo.url}
                alt={logo.name}
                className="h-10 md:h-12 w-auto object-contain opacity-40 grayscale transition-all duration-300 group-hover/item:opacity-100 group-hover/item:grayscale-0"
              />
            </div>
          ))}
        </motion.div>
      ))}
    </div>
  );
};

export default Marquee;
