import { createFileRoute } from "@tanstack/react-router";
import { ProgramLandingPage } from "../components/program-landing-page";
import { publicProgramHead } from "../platform/public-seo";

export const Route = createFileRoute("/parent-swim-guide-abu-dhabi")({
  head: () => publicProgramHead("parent-swim-guide-abu-dhabi", "ar"),
  component: () => <ProgramLandingPage campaignId="parent-swim-guide-abu-dhabi" language="ar" />,
});
