import type { Metadata } from "next";
import { GAME, SOCIALS } from "@/lib/constants";
import { videoGameSchema, breadcrumbSchema } from "@/lib/schema";
import AnimatedSection from "@/components/AnimatedSection";
import AppStoreBadges from "@/components/AppStoreBadges";
import YouTubeEmbed from "@/components/YouTubeEmbed";

export const metadata: Metadata = {
  title: "Tranquil Pond — A Zen Mobile Game",
  description: GAME.description,
  openGraph: {
    title: "Tranquil Pond — A Zen Mobile Game",
    description: GAME.description,
    images: ["/images/og-image.png"],
  },
};

const roadmap = [
  { phase: "Launch", status: "complete" as const, items: ["Core pond building", "Pixel art creatures", "iOS & Android release"] },
  { phase: "Growth", status: "current" as const, items: ["New creatures & decorations", "Seasonal events", "Community features"] },
  { phase: "Expansion", status: "upcoming" as const, items: ["New biomes", "Player sharing", "Accessibility improvements"] },
];

export default function TranquilPondPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            videoGameSchema(),
            breadcrumbSchema([
              { name: "Home", href: "/" },
              { name: "Tranquil Pond", href: "/tranquil-pond" },
            ]),
          ]),
        }}
      />

      {/* Hero */}
      <section className="section-padding bg-gradient-to-b from-pond-50 via-blossom-50/30 to-zen-50">
        <div className="container-narrow text-center">
          <AnimatedSection>
            <span className="text-5xl block mb-4">🪷</span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-bold text-zen-900 mb-4">
              {GAME.name}
            </h1>
            <p className="text-zen-500 text-lg sm:text-xl max-w-2xl mx-auto mb-8">
              {GAME.description}
            </p>
          </AnimatedSection>
          <AnimatedSection delay={0.2}>
            <AppStoreBadges size="large" className="justify-center" />
          </AnimatedSection>
        </div>
      </section>

      {/* Trailer */}
      <section className="section-padding !pt-8">
        <AnimatedSection className="container-narrow">
          <YouTubeEmbed videoId={GAME.trailerYouTubeId} title="Tranquil Pond Official Trailer" />
        </AnimatedSection>
      </section>

      {/* Features */}
      <section className="section-padding bg-gradient-to-b from-zen-50 to-pond-50/30">
        <div className="container-narrow">
          <AnimatedSection className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl mb-4">What Makes It Special</h2>
            <p className="text-zen-500 text-lg max-w-xl mx-auto">
              Every element of Tranquil Pond is designed with intention and care.
            </p>
          </AnimatedSection>
          <div className="grid sm:grid-cols-2 gap-6">
            {GAME.features.map((f, i) => (
              <AnimatedSection key={f.title} delay={i * 0.1}>
                <div className="card flex gap-4 items-start h-full">
                  <span className="text-3xl flex-shrink-0">{f.icon}</span>
                  <div>
                    <h3 className="text-lg font-display font-semibold mb-1">{f.title}</h3>
                    <p className="text-zen-500 text-sm">{f.description}</p>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Screenshots placeholder */}
      <section className="section-padding">
        <div className="container-narrow">
          <AnimatedSection className="text-center mb-10">
            <h2 className="text-3xl sm:text-4xl mb-4">Screenshots</h2>
          </AnimatedSection>
          <AnimatedSection>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[1, 2, 3, 4].map((n) => (
                <div
                  key={n}
                  className="aspect-[9/16] bg-gradient-to-br from-pond-100 via-blossom-50 to-earth-50 rounded-2xl flex items-center justify-center"
                >
                  {/* Replace with: <img src={`/images/screenshot-${n}.png`} alt={`Tranquil Pond screenshot ${n}`} /> */}
                  <span className="text-3xl opacity-40">📱</span>
                </div>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Roadmap */}
      <section className="section-padding bg-gradient-to-b from-zen-50 to-earth-50/30">
        <div className="container-narrow">
          <AnimatedSection className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl mb-4">Development Roadmap</h2>
            <p className="text-zen-500 text-lg max-w-xl mx-auto">
              We&apos;re always working on making Tranquil Pond even better.
            </p>
          </AnimatedSection>
          <div className="grid md:grid-cols-3 gap-6">
            {roadmap.map((phase, i) => (
              <AnimatedSection key={phase.phase} delay={i * 0.15}>
                <div className={`card h-full ${phase.status === "current" ? "!border-pond-400 ring-2 ring-pond-100" : ""}`}>
                  <div className="flex items-center gap-2 mb-4">
                    <span
                      className={`w-3 h-3 rounded-full ${
                        phase.status === "complete"
                          ? "bg-pond-500"
                          : phase.status === "current"
                          ? "bg-earth-400 animate-pulse"
                          : "bg-zen-300"
                      }`}
                    />
                    <h3 className="font-display font-semibold text-lg">{phase.phase}</h3>
                    {phase.status === "current" && (
                      <span className="text-xs font-semibold text-earth-600 bg-earth-100 px-2 py-0.5 rounded-full ml-auto">
                        In Progress
                      </span>
                    )}
                  </div>
                  <ul className="space-y-2">
                    {phase.items.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-sm text-zen-500">
                        <span className={`mt-1 ${phase.status === "complete" ? "text-pond-500" : "text-zen-300"}`}>
                          {phase.status === "complete" ? "✓" : "○"}
                        </span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Community CTA */}
      <section className="section-padding">
        <AnimatedSection className="container-narrow">
          <div className="card text-center bg-gradient-to-r from-indigo-50 to-pond-50 !border-pond-200">
            <span className="text-4xl block mb-3">💬</span>
            <h2 className="text-2xl sm:text-3xl mb-3">Join the Pond Community</h2>
            <p className="text-zen-500 max-w-lg mx-auto mb-6">
              Share your creations, suggest features, and connect with other players who love mindful gaming.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <a href={SOCIALS.discord} target="_blank" rel="noopener noreferrer" className="btn-primary">
                Join Discord
              </a>
              <a href={SOCIALS.instagram} target="_blank" rel="noopener noreferrer" className="btn-outline">
                Follow on Instagram
              </a>
            </div>
          </div>
        </AnimatedSection>
      </section>

      {/* Final CTA */}
      <section className="section-padding bg-gradient-to-b from-zen-50 to-pond-50/50 text-center">
        <AnimatedSection className="container-narrow">
          <h2 className="text-3xl sm:text-4xl mb-4">Ready to find your calm?</h2>
          <p className="text-zen-500 text-lg mb-8">Download Tranquil Pond today — it&apos;s free.</p>
          <AppStoreBadges size="large" className="justify-center" />
        </AnimatedSection>
      </section>
    </>
  );
}
