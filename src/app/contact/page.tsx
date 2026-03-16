import type { Metadata } from "next";
import { SITE, SOCIALS } from "@/lib/constants";
import { breadcrumbSchema } from "@/lib/schema";
import AnimatedSection from "@/components/AnimatedSection";
import SocialLinks from "@/components/SocialLinks";

export const metadata: Metadata = {
  title: "Contact",
  description: `Get in touch with ${SITE.name}. Email us, join our Discord, or follow us on social media.`,
  openGraph: {
    title: `Contact ${SITE.name}`,
    description: `Get in touch with ${SITE.name}. Email us, join our Discord, or follow us on social media.`,
  },
};

export default function ContactPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbSchema([
              { name: "Home", href: "/" },
              { name: "Contact", href: "/contact" },
            ])
          ),
        }}
      />

      {/* Hero */}
      <section className="section-padding bg-gradient-to-b from-pond-50 to-zen-50">
        <div className="container-narrow text-center">
          <AnimatedSection>
            <h1 className="text-4xl sm:text-5xl font-display font-bold text-zen-900 mb-4">
              Get in Touch
            </h1>
            <p className="text-zen-500 text-lg max-w-xl mx-auto">
              Have a question, feedback, or just want to say hi? We&apos;d love to hear from you.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Contact methods */}
      <section className="section-padding !pt-8">
        <div className="container-narrow">
          <div className="grid md:grid-cols-3 gap-6">
            <AnimatedSection>
              <div className="card text-center h-full">
                <span className="text-3xl block mb-3">📧</span>
                <h2 className="text-lg font-display font-semibold mb-2">Email Us</h2>
                <p className="text-zen-500 text-sm mb-4">
                  For business inquiries, press, or general questions.
                </p>
                <a
                  href={`mailto:${SITE.email}`}
                  className="text-pond-600 font-medium hover:text-pond-700 transition-colors text-sm break-all"
                >
                  {SITE.email}
                </a>
              </div>
            </AnimatedSection>

            <AnimatedSection delay={0.1}>
              <div className="card text-center h-full">
                <span className="text-3xl block mb-3">💬</span>
                <h2 className="text-lg font-display font-semibold mb-2">Discord</h2>
                <p className="text-zen-500 text-sm mb-4">
                  The best place for support, feedback, and community chat.
                </p>
                <a
                  href={SOCIALS.discord}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary text-sm !py-2 !px-4"
                >
                  Join Server
                </a>
              </div>
            </AnimatedSection>

            <AnimatedSection delay={0.2}>
              <div className="card text-center h-full">
                <span className="text-3xl block mb-3">📍</span>
                <h2 className="text-lg font-display font-semibold mb-2">Location</h2>
                <p className="text-zen-500 text-sm mb-4">
                  We&apos;re an indie studio based in North Carolina.
                </p>
                <p className="text-zen-700 font-medium text-sm">{SITE.location}</p>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Contact form */}
      <section className="section-padding">
        <div className="container-narrow max-w-2xl">
          <AnimatedSection>
            <div className="card">
              <h2 className="text-2xl font-display font-semibold mb-6 text-center">Send a Message</h2>
              <form
                action={`mailto:${SITE.email}`}
                method="POST"
                encType="text/plain"
                className="space-y-5"
              >
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-zen-700 mb-1.5">
                      Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      className="w-full px-4 py-3 rounded-xl border border-zen-200 bg-white text-zen-700
                                 placeholder:text-zen-400 focus:outline-none focus:ring-2 focus:ring-pond-400
                                 focus:border-transparent transition-shadow"
                      placeholder="Your name"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-zen-700 mb-1.5">
                      Email
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      className="w-full px-4 py-3 rounded-xl border border-zen-200 bg-white text-zen-700
                                 placeholder:text-zen-400 focus:outline-none focus:ring-2 focus:ring-pond-400
                                 focus:border-transparent transition-shadow"
                      placeholder="your@email.com"
                    />
                  </div>
                </div>
                <div>
                  <label htmlFor="subject" className="block text-sm font-medium text-zen-700 mb-1.5">
                    Subject
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    className="w-full px-4 py-3 rounded-xl border border-zen-200 bg-white text-zen-700
                               placeholder:text-zen-400 focus:outline-none focus:ring-2 focus:ring-pond-400
                               focus:border-transparent transition-shadow"
                    placeholder="What's this about?"
                  />
                </div>
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-zen-700 mb-1.5">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    required
                    className="w-full px-4 py-3 rounded-xl border border-zen-200 bg-white text-zen-700
                               placeholder:text-zen-400 focus:outline-none focus:ring-2 focus:ring-pond-400
                               focus:border-transparent transition-shadow resize-y"
                    placeholder="Your message..."
                  />
                </div>
                <button type="submit" className="btn-primary w-full sm:w-auto">
                  Send Message
                </button>
              </form>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Social links */}
      <section className="section-padding !pt-0 text-center">
        <AnimatedSection>
          <p className="text-zen-500 text-sm mb-4">Or find us on social media</p>
          <SocialLinks className="justify-center" />
        </AnimatedSection>
      </section>
    </>
  );
}
