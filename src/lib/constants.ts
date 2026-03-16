/* Site-wide constants — easy to update in one place */

export const SITE = {
  name: "Doppel Studios",
  tagline: "Thoughtful Games for Player Change",
  subTagline: "tranquility is a ripple away",
  url: "https://doppelstudios.com",
  email: "ryan.bass@doppelstudios.com",
  altEmail: "doppeldevs@gmail.com",
  location: "Matthews, NC",
  founder: "Ryan Bass",
  description:
    "Doppel Studios is an indie game studio crafting thoughtful, zen-inspired games. Play Tranquil Pond — a meditative mobile experience where you thoughtfully fill your pond.",
} as const;

export const GAME = {
  name: "Tranquil Pond",
  tagline: "Thoughtfully fill your pond",
  description:
    "A zen, meditative mobile game where you thoughtfully fill your pond with beautiful creatures, blossoming trees, and gentle ripples. Find your calm.",
  iosUrl: "https://apps.apple.com/us/app/tranquil-pond/id6477445076",
  androidUrl:
    "https://play.google.com/store/apps/details?id=com.DoppelStudios.TranquilPond",
  trailerYouTubeId: "vawtMAinB8M",
  features: [
    {
      title: "Meditative Gameplay",
      description: "Relax and unwind as you fill your pond with life, one thoughtful choice at a time.",
      icon: "🧘",
    },
    {
      title: "Beautiful Pixel Art",
      description: "Colorful cherry blossom trees, butterflies, and whimsical pond creatures brought to life.",
      icon: "🌸",
    },
    {
      title: "Your Peaceful Sanctuary",
      description: "Build a unique pond that reflects your personal sense of calm and beauty.",
      icon: "🏞️",
    },
    {
      title: "Gentle Progression",
      description: "No timers, no pressure. Progress at your own pace and enjoy every moment.",
      icon: "🦋",
    },
  ],
} as const;

export const SOCIALS = {
  discord: "https://discord.gg/Utw77kDXCk",
  instagram: "https://www.instagram.com/tranquilpond/",
  tiktok: "https://www.tiktok.com/@tranquilpondgame",
  twitter: "https://x.com/thetranquilpond",
  youtube: "https://www.youtube.com/@TranquilPondGame",
} as const;

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Tranquil Pond", href: "/tranquil-pond" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
] as const;
