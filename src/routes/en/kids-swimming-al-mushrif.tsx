import { createFileRoute } from "@tanstack/react-router";
import { ProgramLandingPage } from "../../components/program-landing-page";
import { publicProgramHead } from "../../platform/public-seo";

export const Route = createFileRoute("/en/kids-swimming-al-mushrif")({
  head: () => publicProgramHead("kids-swimming-al-mushrif", "en"),
  component: () => <ProgramLandingPage campaignId="kids-swimming-al-mushrif" language="en" />,
});
