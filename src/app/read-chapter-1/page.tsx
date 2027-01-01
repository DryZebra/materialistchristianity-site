import LegacyRedirect, { buildRedirectMetadata } from "@/components/LegacyRedirect";

export const metadata = buildRedirectMetadata(
  "/books/volume-1/",
  "Moved: Volume I — Materialist Christianity"
);

export default function LegacyReadChapter1Page() {
  return <LegacyRedirect to="/books/volume-1/" label="Volume I — Materialist Christianity" />;
}
