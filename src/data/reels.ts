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
    id: "gatesville-pet-centre-1",
    altText: "The Gatesville Pet Centre promotional reel",
    videoSrc: "/reels/gatesville-pet-centre-reel-1.mp4",
  },
  {
    id: "gatesville-pet-centre-2",
    altText: "The Gatesville Pet Centre promotional reel",
    videoSrc: "/reels/gatesville-pet-centre-reel-1.mp4",
  },
  {
    id: "gatesville-pet-centre-3",
    altText: "The Gatesville Pet Centre promotional reel",
    videoSrc: "/reels/gatesville-pet-centre-reel-1.mp4",
  },
];