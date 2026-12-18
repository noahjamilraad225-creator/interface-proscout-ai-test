import React from 'react';
import { motion } from 'framer-motion';
import { Eyebrow, TornEdge } from './UI';

export function PageHero({
  eyebrow,
  title,
  description,
  children,
}: {
  eyebrow: string;
  title: string;
  description: string;
  children?: React.ReactNode;
}) {
  return (
    <section className="bg-[#111111] text-white pt-12 md:pt-16">
      <div className="mx-auto max-w-[1240px] px-5 pb-12 md:px-8 md:pb-16">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            <Eyebrow text={eyebrow} onDark />
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.06 }}
            className="mt-4 font-display text-4xl sm:text-6xl md:text-7xl leading-[0.94] text-white"
          >
            {title}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.12 }}
            className="mt-5 text-base sm:text-lg text-white/80 leading-relaxed max-w-2xl"
          >
            {description}
          </motion.p>
          {children && <div className="mt-8">{children}</div>}
        </div>
      </div>
      <TornEdge fill="#ffffff" />
    </section>
  );
}
