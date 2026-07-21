/**
 * Central asset manifest.
 *
 * Drop the real files into /public with these exact names and they light up
 * across the site automatically. Until then, components fall back gracefully.
 *
 *   public/gradient-logo.png            → Gradient Club logo (footer + watermark)
 *   public/college-logo.png             → College logo (navbar + footer)
 *   public/specathon-ppt-template.pptx  → PPT template (Domains download)
 *   public/specathon-brochure.pdf       → Brochure (Hero download)
 *   public/gallery/2023.jpg …           → Past-event photos (Gallery)
 */

export const ASSETS = {
  gradientLogo: "/gradient-logo.png",
  collegeLogo: "/college-logo.png",
  pptTemplate: "/specathon-ppt-template.pptx",
  brochure: "/specathon-brochure.pdf",
};

/** Toggle these as files arrive so download buttons switch out of "coming soon". */
export const READY = {
  ppt: true,      // PPT template provided
  brochure: false, // Brochure not yet provided
};

/** Past-event gallery. Add/rename to match files in /public/gallery/. */
export const GALLERY: { year: string; src: string }[] = [
  { year: "2022", src: "/gallery/2022.jpg" },
  { year: "2023", src: "/gallery/2023.jpg" },
  { year: "2024", src: "/gallery/2024.jpg" },
  { year: "2025", src: "/gallery/2025.jpg" },
];
