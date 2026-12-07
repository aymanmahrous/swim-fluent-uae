import { createFileRoute } from "@tanstack/react-router";
import { ProgramLandingPage } from "../components/program-landing-page";
import { publicProgramHead } from "../platform/public-seo";

export const Route = createFileRoute("/al-mushrif-heated-pool")({
  head: () => publicProgramHead("al-mushrif-heated-pool", "ar"),
  component: () => <ProgramLandingPage campaignId="al-mushrif-heated-pool" language="ar" />,
});
