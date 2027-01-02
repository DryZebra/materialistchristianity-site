import LegacyRedirect, { buildRedirectMetadata } from "@/components/LegacyRedirect";

export const metadata = buildRedirectMetadata(
  "/start-here/",
  "Moved: Start Here — Materialist Christianity"
);

export default function LegacyAuditPage() {
  return <LegacyRedirect to="/start-here/" label="Start Here — Materialist Christianity" />;
}
