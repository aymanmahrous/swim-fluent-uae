import { createFileRoute } from "@tanstack/react-router";
import { PlatformSaasPage } from "../../components/platform-saas-page";
import { platformSeo } from "../../lib/platform-saas-content";

const { title, description } = platformSeo.en;

export const Route = createFileRoute("/en/platform")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { name: "robots", content: "index, follow" },
    ],
    links: [
      { rel: "canonical", href: "https://www.relaxfixuae.com/en/platform" },
      { rel: "alternate", hrefLang: "ar", href: "https://www.relaxfixuae.com/platform" },
      { rel: "alternate", hrefLang: "en", href: "https://www.relaxfixuae.com/en/platform" },
    ],
  }),
  component: () => <PlatformSaasPage language="en" />,
});
