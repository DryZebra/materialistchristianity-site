import LegacyRedirect, { buildRedirectMetadata } from "@/components/LegacyRedirect";

export const metadata = buildRedirectMetadata(
  "/apologetics/six-hard-questions/",
  "Moved: Six Foundational Questions"
);

export default function LegacyWikiFaqPage() {
  return (
    <LegacyRedirect
      to="/apologetics/six-hard-questions/"
      label="Six Foundational Questions"
    />
  );
}
