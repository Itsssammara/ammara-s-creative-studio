export type ReelVideoPath = `/${string}.mp4`;
export type ReelPosterPath = `/${string}.${"jpg" | "jpeg" | "png" | "webp" | "avif"}`;

export type ReelEntry = {
  id: string;
  altText: string;
} & (
  | {
      videoSrc: ReelVideoPath;
      posterSrc?: ReelPosterPath;
      headline?: never;
    }
  | {
      headline: string;
      videoSrc?: never;
      posterSrc?: never;
    }
);

/**
 * Keep reel media in public/reels and use root-relative paths here.
 * Give each new file a unique name so browsers cannot reuse an older cached reel.
 */
export const reels: ReelEntry[] = [
  {
    id: "gatesville-pet-centre",
    altText: "The Gatesville Pet Centre promotional reel",
    videoSrc: "/reels/gatesville-pet-centre-reel-1.mp4",
  },
  {
    id: "reel-coming-soon-2",
    altText: "Reel preview coming soon",
    headline: "Coming Soon",
  },
  {
    id: "reel-coming-soon-3",
    altText: "Reel preview coming soon",
    headline: "Coming Soon",
  },
  {
    id: "audit-added-entry",
    altText: "Audit test reel entry",
    headline: "Added from data",
  },
];