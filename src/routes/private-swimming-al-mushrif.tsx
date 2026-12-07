import { createFileRoute } from "@tanstack/react-router";
import { ProgramLandingPage } from "../components/program-landing-page";
import { publicProgramHead } from "../platform/public-seo";

export const Route = createFileRoute("/private-swimming-al-mushrif")({
  head: () => publicProgramHead("private-swimming-al-mushrif", "ar"),
  component: () => <ProgramLandingPage campaignId="private-swimming-al-mushrif" language="ar" />,
});
