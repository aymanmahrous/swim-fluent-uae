import { createFileRoute } from "@tanstack/react-router";
import { ProgramLandingPage } from "../../components/program-landing-page";
import { publicProgramHead } from "../../platform/public-seo";

export const Route = createFileRoute("/en/adults-swimming-abu-dhabi")({
  head: () => publicProgramHead("adults-swimming-abu-dhabi", "en"),
  component: () => <ProgramLandingPage campaignId="adults-swimming-abu-dhabi" language="en" />,
});
