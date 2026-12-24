export const SITE_CONFIG = {
  siteName: "Materialist Christianity",
  siteUrl: "https://materialistchristianity.org",
  goatCounterCode:
    process.env.NEXT_PUBLIC_GOATCOUNTER_CODE || "materialistchristianity",
  goatCounterDashboard: "https://materialistchristianity.goatcounter.com",
  printEditionUrl: "https://www.amazon.com/dp/B0FMN5PDZ4",
  publisher: "Materialist Christianity Press",
} as const;
