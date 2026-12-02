import { createFileRoute } from "@tanstack/react-router";
import { ProgramLandingPage } from "../components/program-landing-page";
import { publicProgramHead } from "../platform/public-seo";

export const Route = createFileRoute("/kids-swimming-al-mushrif")({
  head: () => publicProgramHead("kids-swimming-al-mushrif", "ar"),
  component: () => <ProgramLandingPage campaignId="kids-swimming-al-mushrif" language="ar" />,
});
