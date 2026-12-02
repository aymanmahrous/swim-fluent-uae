import { createFileRoute } from "@tanstack/react-router";
import { ProgramLandingPage } from "../../components/program-landing-page";
import { publicProgramHead } from "../../platform/public-seo";

export const Route = createFileRoute("/en/people-of-determination-swimming")({
  head: () => publicProgramHead("people-of-determination-swimming", "en"),
  component: () => (
    <ProgramLandingPage campaignId="people-of-determination-swimming" language="en" />
  ),
});
