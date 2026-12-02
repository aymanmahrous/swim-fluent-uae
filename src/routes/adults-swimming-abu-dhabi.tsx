import { createFileRoute } from "@tanstack/react-router";
import { ProgramLandingPage } from "../components/program-landing-page";
import { publicProgramHead } from "../platform/public-seo";

export const Route = createFileRoute("/adults-swimming-abu-dhabi")({
  head: () => publicProgramHead("adults-swimming-abu-dhabi", "ar"),
  component: () => <ProgramLandingPage campaignId="adults-swimming-abu-dhabi" language="ar" />,
});
