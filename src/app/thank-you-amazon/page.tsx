import LegacyRedirect, { buildRedirectMetadata } from "@/components/LegacyRedirect";

export const metadata = buildRedirectMetadata(
  "/books/",
  "Moved: The Library — Volumes I & II"
);

export default function LegacyThankYouAmazonPage() {
  return <LegacyRedirect to="/books/" label="The Library — Volumes I & II" />;
}
