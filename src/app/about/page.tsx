import type { Metadata } from "next";
import Link from "next/link";
import { SITE, SOCIALS } from "@/lib/constants";
import { breadcrumbSchema } from "@/lib/schema";
import AnimatedSection from "@/components/AnimatedSection";
import SocialLinks from "@/components/SocialLinks";

export const metadata: Metadata = {
  title: "About",
  description: `Learn about ${SITE.name}, an indie game studio in ${SITE.location} creating thoughtful, zen-inspired games. Founded by ${SITE.founder}.`,
  openGraph: {
    title: `About ${SITE.name}`,
    description: `Learn about ${SITE.name}, an indie game studio creating thoughtful, zen-inspired games.`,
  },
};

export default function AboutPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbSchema([
              { name: "Home", href: "/" },
              { name: "About", href: "/about" },
            ])
          ),
        }}
      />

      {/* Hero */}
      <section className="section-padding bg-gradient-to-b from-pond-50 to-zen-50">
        <div className="container-narrow text-center">
          <AnimatedSection>
            <p className="text-pond-600 font-semibold text-sm uppercase tracking-widest mb-4">
              Our Story
            </p>
            <h1 className="text-4xl sm:text-5xl font-display font-bold text-zen-900 mb-4">
              About {SITE.name}
            </h1>
            <p className="text-zen-500 text-lg max-w-2xl mx-auto">
              We&apos;re an indie game studio crafting thoughtful, zen-inspired experiences that bring a moment of peace to your day.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Mission */}
      <section className="section-padding">
        <div className="container-narrow">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <AnimatedSection>
              <div className="bg-gradient-to-br from-pond-100 via-blossom-50 to-earth-50 rounded-2xl aspect-square flex items-center justify-center">
                {/* Replace with studio/founder photo: <img src="/images/studio.jpg" alt="Doppel Studios" /> */}
                <div className="text-center">
                  <span className="text-6xl block mb-4">🎮</span>
                  <p className="text-pond-600 font-display font-semibold">Doppel Studios</p>
                </div>
              </div>
            </AnimatedSection>
            <AnimatedSection delay={0.15}>
              <h2 className="text-3xl sm:text-4xl mb-6">
                Thoughtful Games for Player Change
              </h2>
              <div className="space-y-4 text-zen-500 leading-relaxed">
                <p>
                  {SITE.name} was founded by {SITE.founder} with a simple belief: games have the
                  power to genuinely improve how people feel. Not through adrenaline or competition,
                  but through calm, intentional design.
                </p>
                <p>
                  Based in {SITE.location}, we&apos;re a small studio with big intentions. Every
                  game we create is designed to give players a moment of peace — a chance to slow
                  down, breathe, and find joy in simplicity.
                </p>
                <p>
                  Our debut title, <strong className="text-zen-700">Tranquil Pond</strong>, is a
                  meditative mobile game where players thoughtfully fill their pond with beautiful
                  pixel art creatures and nature. No timers. No pressure. Just calm.
                </p>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section-padding bg-gradient-to-b from-zen-50 to-blossom-50/20">
        <div className="container-narrow">
          <AnimatedSection className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl mb-4">Our Philosophy</h2>
          </AnimatedSection>
          <div className="grid sm:grid-cols-3 gap-6">
            {[
              {
                icon: "🧘",
                title: "Mindful Design",
                desc: "Every mechanic, sound, and visual is crafted to promote calm and presence.",
              },
              {
                icon: "🎨",
                title: "Art with Soul",
                desc: "Hand-crafted pixel art that's colorful, warm, and full of life.",
              },
              {
                icon: "💚",
                title: "Player First",
                desc: "No manipulative mechanics. No pay-to-win. Just games that respect your time and wellbeing.",
              },
            ].map((v, i) => (
              <AnimatedSection key={v.title} delay={i * 0.1}>
                <div className="card text-center h-full">
                  <span className="text-4xl block mb-3">{v.icon}</span>
                  <h3 className="text-lg font-display font-semibold mb-2">{v.title}</h3>
                  <p className="text-zen-500 text-sm">{v.desc}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Founder */}
      <section className="section-padding">
        <div className="container-narrow">
          <AnimatedSection>
            <div className="card flex flex-col sm:flex-row gap-6 items-center sm:items-start">
              <div className="w-24 h-24 bg-gradient-to-br from-pond-200 to-blossom-100 rounded-full flex items-center justify-center flex-shrink-0">
                {/* Replace with: <img src="/images/ryan-bass.jpg" alt="Ryan Bass" className="rounded-full" /> */}
                <span className="text-3xl">👤</span>
              </div>
              <div>
                <h3 className="text-xl font-display font-semibold mb-1">{SITE.founder}</h3>
                <p className="text-pond-600 text-sm font-medium mb-3">Founder & Developer</p>
                <p className="text-zen-500 leading-relaxed">
                  Ryan is the creative force behind Doppel Studios. With a passion for games that
                  make a positive impact, he designs, develops, and illustrates every aspect of
                  the studio&apos;s titles. When not building virtual ponds, you can find him
                  exploring nature trails around the Charlotte area.
                </p>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-gradient-to-b from-zen-50 to-pond-50/50 text-center">
        <AnimatedSection className="container-narrow">
          <h2 className="text-3xl sm:text-4xl mb-4">Let&apos;s Connect</h2>
          <p className="text-zen-500 text-lg mb-6 max-w-lg mx-auto">
            Follow our journey, join the community, or just say hello.
          </p>
          <SocialLinks className="justify-center mb-6" />
          <div className="flex flex-wrap justify-center gap-3">
            <Link href="/contact" className="btn-primary">
              Get in Touch
            </Link>
            <a href={SOCIALS.discord} target="_blank" rel="noopener noreferrer" className="btn-outline">
              Join Discord
            </a>
          </div>
        </AnimatedSection>
      </section>
    </>
  );
}
