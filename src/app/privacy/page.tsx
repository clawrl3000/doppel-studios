import type { Metadata } from "next";
import { SITE } from "@/lib/constants";
import { breadcrumbSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Privacy Policy for ${SITE.name} and Tranquil Pond. Learn how we handle your data.`,
};

export default function PrivacyPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbSchema([
              { name: "Home", href: "/" },
              { name: "Privacy Policy", href: "/privacy" },
            ])
          ),
        }}
      />

      <section className="section-padding bg-gradient-to-b from-pond-50 to-zen-50">
        <div className="container-narrow text-center">
          <h1 className="text-4xl sm:text-5xl font-display font-bold text-zen-900 mb-4">
            Privacy Policy
          </h1>
          <p className="text-zen-500">Last updated: January 2024</p>
        </div>
      </section>

      <section className="section-padding !pt-8">
        <article className="container-narrow max-w-3xl prose prose-zen">
          <div className="card space-y-8 text-zen-600 leading-relaxed text-sm sm:text-base">
            <div>
              <h2 className="text-xl font-display font-semibold text-zen-800 mb-3">Introduction</h2>
              <p>
                {SITE.name} LLC (&ldquo;we,&rdquo; &ldquo;our,&rdquo; or &ldquo;us&rdquo;) operates
                Tranquil Pond and other applications. This Privacy Policy explains how we collect, use,
                and protect information when you use our games and visit our website.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-display font-semibold text-zen-800 mb-3">Information We Collect</h2>
              <p className="mb-3">We collect minimal information to provide and improve our services:</p>
              <ul className="list-disc list-inside space-y-1 ml-2">
                <li><strong>Device Information:</strong> Device type, operating system version, and general device settings for compatibility.</li>
                <li><strong>Usage Data:</strong> Anonymous gameplay analytics to help us improve the game experience.</li>
                <li><strong>Email Address:</strong> Only if you voluntarily subscribe to our newsletter or contact us directly.</li>
              </ul>
            </div>

            <div>
              <h2 className="text-xl font-display font-semibold text-zen-800 mb-3">How We Use Information</h2>
              <ul className="list-disc list-inside space-y-1 ml-2">
                <li>To provide, maintain, and improve our games</li>
                <li>To send updates if you&apos;ve opted into our newsletter</li>
                <li>To respond to your inquiries and support requests</li>
                <li>To analyze usage patterns and improve user experience</li>
              </ul>
            </div>

            <div>
              <h2 className="text-xl font-display font-semibold text-zen-800 mb-3">Third-Party Services</h2>
              <p>
                Our apps may use third-party services that collect information. These include platform
                services provided by Apple (App Store) and Google (Google Play). Each platform has its
                own privacy policy governing data collection.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-display font-semibold text-zen-800 mb-3">Data Security</h2>
              <p>
                We take reasonable measures to protect your information. However, no method of
                electronic transmission or storage is 100% secure, and we cannot guarantee absolute
                security.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-display font-semibold text-zen-800 mb-3">Children&apos;s Privacy</h2>
              <p>
                Our games are designed to be family-friendly. We do not knowingly collect personal
                information from children under 13. If we learn that we have collected personal
                information from a child under 13, we will take steps to delete that information.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-display font-semibold text-zen-800 mb-3">Your Rights</h2>
              <p>You have the right to:</p>
              <ul className="list-disc list-inside space-y-1 ml-2 mt-2">
                <li>Request access to your personal data</li>
                <li>Request deletion of your personal data</li>
                <li>Opt out of marketing communications at any time</li>
                <li>Request correction of inaccurate data</li>
              </ul>
            </div>

            <div>
              <h2 className="text-xl font-display font-semibold text-zen-800 mb-3">Changes to This Policy</h2>
              <p>
                We may update this Privacy Policy from time to time. We will notify you of any changes
                by posting the new Privacy Policy on this page and updating the &ldquo;Last updated&rdquo; date.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-display font-semibold text-zen-800 mb-3">Contact Us</h2>
              <p>
                If you have any questions about this Privacy Policy, please contact us at:{" "}
                <a href={`mailto:${SITE.email}`} className="text-pond-600 hover:text-pond-700 underline">
                  {SITE.email}
                </a>
              </p>
            </div>
          </div>
        </article>
      </section>
    </>
  );
}
