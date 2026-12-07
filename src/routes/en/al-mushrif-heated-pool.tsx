import { createFileRoute } from "@tanstack/react-router";
import { ProgramLandingPage } from "../../components/program-landing-page";
import { publicProgramHead } from "../../platform/public-seo";

export const Route = createFileRoute("/en/al-mushrif-heated-pool")({
  head: () => publicProgramHead("al-mushrif-heated-pool", "en"),
  component: () => <ProgramLandingPage campaignId="al-mushrif-heated-pool" language="en" />,
});
