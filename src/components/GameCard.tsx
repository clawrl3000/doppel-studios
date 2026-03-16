"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { GAME } from "@/lib/constants";
import AppStoreBadges from "./AppStoreBadges";

export default function GameCard() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6 }}
      className="card overflow-hidden !p-0"
    >
      <div className="grid md:grid-cols-2 gap-0">
        {/* Game art side */}
        <div className="relative bg-gradient-to-br from-pond-100 via-blossom-50 to-sky-50 p-8 flex items-center justify-center min-h-[280px]">
          <div className="text-center">
            <span className="text-6xl mb-4 block">🪷</span>
            <h3 className="font-display font-bold text-2xl text-zen-800 mb-1">{GAME.name}</h3>
            <p className="text-sm text-zen-500 italic">{GAME.tagline}</p>
          </div>
          {/* Decorative elements */}
          <div className="absolute top-4 right-4 text-2xl animate-float opacity-60">🌸</div>
          <div className="absolute bottom-6 left-6 text-xl animate-float-slow opacity-50">🦋</div>
        </div>

        {/* Info side */}
        <div className="p-6 sm:p-8 flex flex-col justify-center">
          <span className="inline-block px-3 py-1 bg-pond-50 text-pond-600 text-xs font-semibold rounded-full mb-4 w-fit">
            Available Now
          </span>
          <h3 className="font-display font-bold text-xl text-zen-800 mb-3">{GAME.name}</h3>
          <p className="text-zen-500 text-sm leading-relaxed mb-6">
            {GAME.description}
          </p>
          <div className="flex flex-col gap-4">
            <AppStoreBadges className="justify-start" />
            <Link
              href="/tranquil-pond"
              className="text-sm text-pond-600 hover:text-pond-700 font-medium hover:underline"
            >
              Learn more &rarr;
            </Link>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
