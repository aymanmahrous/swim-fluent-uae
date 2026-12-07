import { createFileRoute } from "@tanstack/react-router";
import { ProgramLandingPage } from "../../components/program-landing-page";
import { publicProgramHead } from "../../platform/public-seo";

export const Route = createFileRoute("/en/private-swimming-al-mushrif")({
  head: () => publicProgramHead("private-swimming-al-mushrif", "en"),
  component: () => <ProgramLandingPage campaignId="private-swimming-al-mushrif" language="en" />,
});
