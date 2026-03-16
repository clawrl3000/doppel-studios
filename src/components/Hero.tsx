"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { SITE, GAME } from "@/lib/constants";
import AppStoreBadges from "./AppStoreBadges";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-pond-50 via-zen-50 to-white">
      {/* Floating decorative elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
        <div className="absolute top-20 left-[10%] w-3 h-3 bg-blossom-300 rounded-full animate-float opacity-40" />
        <div className="absolute top-32 right-[15%] w-2 h-2 bg-pond-300 rounded-full animate-float-slow opacity-50" />
        <div className="absolute top-48 left-[25%] w-4 h-4 bg-earth-200 rounded-full animate-float-delayed opacity-30" />
        <div className="absolute bottom-32 right-[20%] w-3 h-3 bg-blossom-200 rounded-full animate-float opacity-35" />
        <div className="absolute bottom-48 left-[18%] w-2 h-2 bg-sky-300 rounded-full animate-float-slow opacity-40" />
        {/* Large decorative circles */}
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-pond-100 rounded-full opacity-30 blur-3xl" />
        <div className="absolute -bottom-32 -left-32 w-80 h-80 bg-blossom-100 rounded-full opacity-20 blur-3xl" />
      </div>

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 pt-16 sm:pt-24 pb-20 sm:pb-32">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Text content */}
          <div className="text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className="inline-block px-4 py-1.5 bg-pond-100 text-pond-700 text-xs font-semibold rounded-full mb-6 tracking-wide uppercase">
                Indie Game Studio
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-display font-bold text-zen-800 leading-tight mb-4"
            >
              {SITE.tagline.split(" ").slice(0, 2).join(" ")}{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-pond-500 to-pond-600">
                {SITE.tagline.split(" ").slice(2).join(" ")}
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg sm:text-xl text-zen-500 mb-4 italic font-display"
            >
              {SITE.subTagline}
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-base text-zen-500 mb-8 max-w-lg mx-auto lg:mx-0"
            >
              {GAME.description}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start mb-8"
            >
              <Link href="/tranquil-pond" className="btn-primary text-base px-8 py-3.5">
                <span>🌸</span> Play Tranquil Pond
              </Link>
              <Link href="/about" className="btn-outline text-base">
                Our Story
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              <AppStoreBadges />
            </motion.div>
          </div>

          {/* Hero visual - game art placeholder */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
            className="relative"
          >
            <div className="relative mx-auto max-w-md lg:max-w-lg">
              {/* Phone mockup with game screenshot */}
              <div className="relative bg-gradient-to-br from-pond-100 via-blossom-50 to-earth-50 rounded-3xl p-8 shadow-2xl shadow-pond-200/40 border border-white/60">
                <div className="aspect-[3/4] rounded-2xl bg-gradient-to-br from-pond-200 via-sky-100 to-blossom-100 flex items-center justify-center overflow-hidden">
                  {/* Stylized pond scene using CSS */}
                  <div className="relative w-full h-full">
                    {/* Sky */}
                    <div className="absolute inset-0 bg-gradient-to-b from-sky-200 via-sky-100 to-pond-100" />
                    {/* Sun */}
                    <div className="absolute top-8 right-8 w-12 h-12 bg-earth-200 rounded-full shadow-lg shadow-earth-300/50" />
                    {/* Mountains */}
                    <div className="absolute bottom-1/3 left-0 right-0">
                      <div className="relative h-24">
                        <div className="absolute bottom-0 left-[10%] w-0 h-0 border-l-[60px] border-r-[60px] border-b-[80px] border-l-transparent border-r-transparent border-b-pond-300 opacity-50" />
                        <div className="absolute bottom-0 left-[30%] w-0 h-0 border-l-[80px] border-r-[80px] border-b-[96px] border-l-transparent border-r-transparent border-b-pond-400 opacity-40" />
                        <div className="absolute bottom-0 right-[15%] w-0 h-0 border-l-[50px] border-r-[50px] border-b-[70px] border-l-transparent border-r-transparent border-b-pond-300 opacity-45" />
                      </div>
                    </div>
                    {/* Pond water */}
                    <div className="absolute bottom-0 left-0 right-0 h-1/3 bg-gradient-to-b from-sky-300/60 to-pond-400/50 rounded-b-2xl" />
                    {/* Cherry blossom tree */}
                    <div className="absolute bottom-[30%] left-[15%]">
                      <div className="w-3 h-16 bg-earth-600 rounded-sm mx-auto" />
                      <div className="absolute -top-8 -left-8 w-20 h-16 bg-blossom-300 rounded-full opacity-80 blur-sm" />
                      <div className="absolute -top-4 left-0 w-12 h-12 bg-blossom-400 rounded-full opacity-70" />
                    </div>
                    {/* Lily pads */}
                    <div className="absolute bottom-[12%] left-[40%] w-8 h-5 bg-pond-400 rounded-full opacity-60" />
                    <div className="absolute bottom-[8%] right-[25%] w-6 h-4 bg-pond-500 rounded-full opacity-50" />
                    {/* Floating petals */}
                    <div className="absolute top-[40%] right-[30%] w-2 h-2 bg-blossom-300 rounded-full animate-float opacity-60" />
                    <div className="absolute top-[50%] left-[45%] w-1.5 h-1.5 bg-blossom-200 rounded-full animate-float-slow opacity-70" />
                    {/* Game title overlay */}
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                      <span className="text-3xl mb-2">🪷</span>
                      <span className="font-display font-bold text-lg text-white drop-shadow-lg">Tranquil Pond</span>
                      <span className="text-xs text-white/80 drop-shadow-md font-medium">{GAME.tagline}</span>
                    </div>
                  </div>
                </div>
              </div>
              {/* Decorative elements around the card */}
              <div className="absolute -top-4 -right-4 text-3xl animate-float">🌸</div>
              <div className="absolute -bottom-2 -left-4 text-2xl animate-float-slow">🦋</div>
              <div className="absolute top-1/2 -right-6 text-xl animate-float-delayed">💮</div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
