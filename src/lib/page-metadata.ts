import type { Metadata } from "next";
import { profile } from "@/data/portfolio";

export const siteTitle = `${profile.name} — Software developer`;

export const siteDescription =
  "Francisco Tuozzo — a trilingual computer science student and software developer in Quebec. I build offline-first desktop tools, ASP.NET Core MVC web apps, Angular front-ends, and games in Godot.";

/** What every page's link preview shares; each page adds its own title, description and address. */
export const siteOpenGraph = {
  type: "website",
  locale: "en_CA",
  siteName: `${profile.name} Portfolio`,
} as const;

/**
 * The link preview picture, drawn at build time by app/opengraph-image.tsx.
 * Named in every page's metadata: a page's own openGraph replaces the
 * layout's, picture included, so nothing inherits it.
 */
export const previewImage = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  alt: `${profile.name}, software developer. Computer science student in Quebec.`,
};

/**
 * A page's own address for search engines (canonical) and link previews
 * (og:url), resolved against the site's address set in the root layout.
 * Without it every page inherits the home page's and claims to be the home
 * page. `title` is the page's short title ("About"); leave it out on the home
 * page, which keeps the site's own title.
 */
export function pageMetadata(path: string, description: string, title?: string): Metadata {
  const fullTitle = title ? `${title} — ${profile.name}` : siteTitle;
  return {
    ...(title ? { title } : {}),
    description,
    alternates: { canonical: path },
    openGraph: { ...siteOpenGraph, url: path, title: fullTitle, description, images: [previewImage] },
    twitter: { card: "summary_large_image", title: fullTitle, description, images: [previewImage] },
  };
}
