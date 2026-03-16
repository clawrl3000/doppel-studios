import { GAME } from "@/lib/constants";

interface Props {
  size?: "default" | "large";
  className?: string;
}

/** App Store + Google Play download badges */
export default function AppStoreBadges({ size = "default", className = "" }: Props) {
  const h = size === "large" ? "h-14 sm:h-16" : "h-11 sm:h-12";

  return (
    <div className={`flex flex-wrap items-center gap-3 ${className}`}>
      <a
        href={GAME.iosUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Download on the App Store"
        className="hover:opacity-80 transition-opacity hover:-translate-y-0.5 transform transition-transform duration-200"
      >
        <img
          src="/images/app-store-badge.svg"
          alt="Download on the App Store"
          className={h}
          loading="lazy"
        />
      </a>
      <a
        href={GAME.androidUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Get it on Google Play"
        className="hover:opacity-80 transition-opacity hover:-translate-y-0.5 transform transition-transform duration-200"
      >
        <img
          src="/images/google-play-badge.svg"
          alt="Get it on Google Play"
          className={h}
          loading="lazy"
        />
      </a>
    </div>
  );
}
