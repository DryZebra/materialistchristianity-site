import LegacyRedirect, { buildRedirectMetadata } from "@/components/LegacyRedirect";

export const metadata = buildRedirectMetadata("/search/", "Moved: Search");

export default function LegacyWikiSearchPage() {
  return <LegacyRedirect to="/search/" label="Search" />;
}
