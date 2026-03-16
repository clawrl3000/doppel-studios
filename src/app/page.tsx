import Link from "next/link";
import { SITE, GAME, SOCIALS } from "@/lib/constants";
import { videoGameSchema } from "@/lib/schema";
import AnimatedSection from "@/components/AnimatedSection";
import AppStoreBadges from "@/components/AppStoreBadges";
import FloatingElements from "@/components/FloatingElements";
import MailingList from "@/components/MailingList";
import SocialLinks from "@/components/SocialLinks";
import YouTubeEmbed from "@/components/YouTubeEmbed";

export default function HomePage() {
  return (
    <>
      {/* Schema markup */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(videoGameSchema()) }}
      />

      {/* Hero */}
      <section className="relative section-padding overflow-hidden bg-gradient-to-b from-pond-50 via-zen-50 to-zen-50">
        <FloatingElements />
        <div className="container-narrow relative z-10 text-center">
          <AnimatedSection>
            <p className="text-pond-600 font-semibold text-sm uppercase tracking-widest mb-4">
              {SITE.name}
            </p>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-bold text-zen-900 mb-4 leading-tight">
              {SITE.tagline}
            </h1>
            <p className="text-zen-500 text-lg sm:text-xl max-w-2xl mx-auto mb-8 italic">
              &ldquo;{SITE.subTagline}&rdquo;
            </p>
          </AnimatedSection>

          <AnimatedSection delay={0.2}>
            <AppStoreBadges size="large" className="justify-center mb-6" />
          </AnimatedSection>

          <AnimatedSection delay={0.3}>
            <div className="flex flex-wrap items-center justify-center gap-4 mb-10">
              <Link href="/tranquil-pond" className="btn-primary">
                Discover Tranquil Pond
              </Link>
              <a
                href={SOCIALS.discord}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline"
              >
                Join Our Discord
              </a>
            </div>
          </AnimatedSection>

          {/* Trailer — front and center in the hero */}
          <AnimatedSection delay={0.4}>
            <div className="max-w-3xl mx-auto">
              <YouTubeEmbed videoId={GAME.trailerYouTubeId} title="Tranquil Pond Trailer" />
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Featured Game Card */}
      <section className="section-padding">
        <div className="container-narrow">
          <AnimatedSection>
            <div className="card overflow-hidden grid md:grid-cols-2 gap-8 items-center !p-0">
              {/* Game artwork placeholder */}
              <div className="bg-gradient-to-br from-pond-100 via-blossom-50 to-earth-50 aspect-square md:aspect-auto md:h-full flex items-center justify-center p-8">
                <div className="text-center">
                  <span className="text-7xl block mb-4">🪷</span>
                  <p className="text-pond-600 font-display font-bold text-xl">{GAME.name}</p>
                  <p className="text-zen-400 text-sm mt-1">{GAME.tagline}</p>
                  {/* Replace this div with: <img src="/images/tranquil-pond-hero.png" alt="Tranquil Pond" /> */}
                </div>
              </div>
              {/* Game info */}
              <div className="p-6 sm:p-8 md:pr-10">
                <h2 className="text-2xl sm:text-3xl mb-3">{GAME.name}</h2>
                <p className="text-zen-500 leading-relaxed mb-6">
                  {GAME.description}
                </p>
                <div className="grid grid-cols-2 gap-4 mb-6">
                  {GAME.features.map((f) => (
                    <div key={f.title} className="text-center p-3 rounded-xl bg-zen-50">
                      <span className="text-2xl block mb-1">{f.icon}</span>
                      <p className="text-xs font-semibold text-zen-700">{f.title}</p>
                    </div>
                  ))}
                </div>
                <AppStoreBadges />
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Why Tranquil Pond */}
      <section className="section-padding bg-gradient-to-b from-zen-50 to-blossom-50/30">
        <div className="container-narrow text-center">
          <AnimatedSection>
            <h2 className="text-3xl sm:text-4xl mb-4">A moment of peace in your day</h2>
            <p className="text-zen-500 text-lg max-w-2xl mx-auto mb-12">
              Tranquil Pond is designed to give you a calm, creative space — no timers, no stress, just thoughtful play.
            </p>
          </AnimatedSection>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {GAME.features.map((f, i) => (
              <AnimatedSection key={f.title} delay={i * 0.1}>
                <div className="card text-center h-full">
                  <span className="text-4xl block mb-3">{f.icon}</span>
                  <h3 className="text-lg font-display font-semibold mb-2">{f.title}</h3>
                  <p className="text-zen-500 text-sm">{f.description}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Discord CTA */}
      <section className="section-padding">
        <AnimatedSection className="container-narrow">
          <div className="card text-center bg-gradient-to-r from-indigo-50 to-pond-50 !border-pond-200">
            <span className="text-4xl block mb-3">💬</span>
            <h2 className="text-2xl sm:text-3xl mb-3">Join the Community</h2>
            <p className="text-zen-500 max-w-lg mx-auto mb-6">
              Connect with fellow players, share your ponds, and get early access to updates on our Discord server.
            </p>
            <a
              href={SOCIALS.discord}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
            >
              Join Discord
            </a>
          </div>
        </AnimatedSection>
      </section>

      {/* Mailing List */}
      <MailingList />

      {/* Social links */}
      <section className="section-padding !py-12 text-center">
        <AnimatedSection>
          <p className="text-zen-500 text-sm mb-4">Follow us on social media</p>
          <SocialLinks className="justify-center" />
        </AnimatedSection>
      </section>
    </>
  );
}
