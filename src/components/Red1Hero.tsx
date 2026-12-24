"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { SITE } from "@/data/site";
import { AmbientVisual } from "./AmbientVisual";
import { useReducedMotion } from "./useReducedMotion";

const ROLES: [string, string][] = [
  ["FULL-STACK", "DEVELOPER"],
  ["SYSTEMS", "ENGINEER"],
  ["SECURITY", "BUILDER"],
];

export function Red1Hero() {
  const reduced = useReducedMotion();
  const [roleIdx, setRoleIdx] = useState(0);

  useEffect(() => {
    if (reduced) return;
    const timer = window.setInterval(() => {
      setRoleIdx((i) => (i + 1) % ROLES.length);
    }, 3600);
    return () => window.clearInterval(timer);
  }, [reduced]);

  const [lineA, lineB] = ROLES[roleIdx];

  return (
    <section id="intro" className="red1-hero">
      <AmbientVisual variant="aurora-grid" />
      <div className="red1-hero-grid">
        {/* Left: Greeting + Stacked Name + Rotating Role + Spirit 3.0 Winner Pill */}
        <motion.div
          initial={reduced ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="red1-hero-copy"
        >
          <p className="red1-kicker">Hello! I&apos;m</p>
          <h1 className="red1-name">
            AYUSH
            <br />
            YADAV
          </h1>

          <motion.div
            initial={reduced ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="red1-hero-role"
          >
            <p className="red1-kicker red1-role-kicker">A</p>
            <div className="red1-role-stack" aria-live="polite">
              <AnimatePresence mode="wait">
                <motion.div
                  key={`${lineA}-${lineB}`}
                  initial={reduced ? false : { opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduced ? undefined : { opacity: 0, y: -16 }}
                  transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                >
                  <span className="red1-role-accent">{lineA}</span>
                  <span>{lineB}</span>
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>

          <div className="red1-winner-pill">
            <span aria-hidden="true">★</span>
            <span>1st Place · Spirit 3.0 Buildathon</span>
          </div>
        </motion.div>

        {/* Right: Glowing Blended Portrait with dual-tone pink/violet rim */}
        <motion.div
          initial={reduced ? false : { opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="red1-hero-portrait-wrap"
        >
          <div className="red1-portrait-halo" aria-hidden="true" />
          <div className="red1-portrait-frame">
            <Image
              src="/images/ayush-portrait.png"
              alt={`${SITE.name} — Full-Stack Developer`}
              fill
              priority
              sizes="(min-width: 1024px) 440px, 82vw"
              className="object-cover object-top"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
