import { createFileRoute } from "@tanstack/react-router";
import { PlatformSaasPage } from "../../components/platform-saas-page";
import { platformCopy } from "../../lib/platform-saas-content";

const { title, description } = platformCopy.en;

export const Route = createFileRoute("/en/platform")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { name: "robots", content: "noindex, nofollow" },
    ],
    links: [{ rel: "canonical", href: "https://www.relaxfixuae.com/en/platform" }],
  }),
  component: () => <PlatformSaasPage language="en" />,
});
