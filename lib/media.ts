// Self-hosted stock media (Unsplash and Pexels licences) in public/assets/media.
// Each photo is exported at the widths listed where it is used.
export type PhotoName = "hero-ship" | "inlet" | "port" | "sea" | "air";

export const photo = (name: PhotoName, w: number) => `/assets/media/${name}-${w}.jpg`;
export const srcset = (name: PhotoName, widths: number[]) => widths.map((w) => `${photo(name, w)} ${w}w`).join(", ");
