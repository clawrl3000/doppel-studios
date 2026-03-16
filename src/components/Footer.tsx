import Link from "next/link";
import { SITE, SOCIALS, NAV_LINKS } from "@/lib/constants";
import SocialLinks from "./SocialLinks";

export default function Footer() {
  return (
    <footer className="bg-zen-800 text-zen-300">
      <div className="max-w-6xl mx-auto section-padding !py-12 sm:!py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <span className="text-2xl">🪷</span>
              <span className="font-display font-bold text-lg text-white">
                {SITE.name}
              </span>
            </Link>
            <p className="text-sm leading-relaxed text-zen-400 mb-4">
              {SITE.tagline}
            </p>
            <p className="text-xs text-zen-500">{SITE.location}</p>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="font-display font-semibold text-white text-sm mb-4 uppercase tracking-wider">
              Navigation
            </h3>
            <ul className="space-y-2">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-zen-400 hover:text-pond-300 transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/privacy"
                  className="text-sm text-zen-400 hover:text-pond-300 transition-colors"
                >
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>

          {/* Community */}
          <div>
            <h3 className="font-display font-semibold text-white text-sm mb-4 uppercase tracking-wider">
              Community
            </h3>
            <ul className="space-y-2">
              <li>
                <a href={SOCIALS.discord} target="_blank" rel="noopener noreferrer"
                   className="text-sm text-zen-400 hover:text-pond-300 transition-colors">
                  Discord
                </a>
              </li>
              <li>
                <a href={SOCIALS.instagram} target="_blank" rel="noopener noreferrer"
                   className="text-sm text-zen-400 hover:text-pond-300 transition-colors">
                  Instagram
                </a>
              </li>
              <li>
                <a href={SOCIALS.tiktok} target="_blank" rel="noopener noreferrer"
                   className="text-sm text-zen-400 hover:text-pond-300 transition-colors">
                  TikTok
                </a>
              </li>
              <li>
                <a href={SOCIALS.youtube} target="_blank" rel="noopener noreferrer"
                   className="text-sm text-zen-400 hover:text-pond-300 transition-colors">
                  YouTube
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-display font-semibold text-white text-sm mb-4 uppercase tracking-wider">
              Contact
            </h3>
            <a
              href={`mailto:${SITE.email}`}
              className="text-sm text-zen-400 hover:text-pond-300 transition-colors block mb-4"
            >
              {SITE.email}
            </a>
            <SocialLinks />
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-8 border-t border-zen-700 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-zen-500">
            &copy; {new Date().getFullYear()} {SITE.name} LLC. All rights reserved.
          </p>
          <p className="text-xs text-zen-500">
            Made with 🤍 in {SITE.location}
          </p>
        </div>
      </div>
    </footer>
  );
}
