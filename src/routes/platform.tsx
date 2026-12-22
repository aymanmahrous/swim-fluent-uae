import { createFileRoute } from "@tanstack/react-router";
import { PlatformSaasPage } from "../components/platform-saas-page";
import { platformCopy } from "../lib/platform-saas-content";

const { title, description } = platformCopy.ar;

export const Route = createFileRoute("/platform")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { name: "robots", content: "noindex, nofollow" },
    ],
    links: [{ rel: "canonical", href: "https://www.relaxfixuae.com/platform" }],
  }),
  component: () => <PlatformSaasPage language="ar" />,
});
