import { createFileRoute } from "@tanstack/react-router";
import { ProgramLandingPage } from "../components/program-landing-page";
import { publicProgramHead } from "../platform/public-seo";

export const Route = createFileRoute("/people-of-determination-swimming")({
  head: () => publicProgramHead("people-of-determination-swimming", "ar"),
  component: () => (
    <ProgramLandingPage campaignId="people-of-determination-swimming" language="ar" />
  ),
});
