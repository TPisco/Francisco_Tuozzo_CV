import type { Metadata } from "next";
import { NotFoundContent } from "@/components/not-found-content";
import SiteLayout from "./(site)/layout";

export const metadata: Metadata = {
  title: "Page not found",
  // Replaces the root layout's "index, follow", so search engines get one clear answer.
  robots: { index: false, follow: true },
};

/**
 * Every address the site doesn't have, plus a project or game that doesn't
 * exist. It sits above app/(site), so it brings that layout itself: the
 * navbar, the footer and the skip link, like every other page.
 */
export default function NotFound() {
  return (
    <SiteLayout>
      <NotFoundContent />
    </SiteLayout>
  );
}
