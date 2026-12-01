import { createFileRoute } from "@tanstack/react-router";
import { WinterSwimmingPage } from "../components/winter-swimming-page";
import { publicWinterSwimmingHead } from "../platform/public-seo";

export const Route = createFileRoute("/winter-swimming-al-mushrif")({
  head: () => publicWinterSwimmingHead("ar"),
  component: () => <WinterSwimmingPage language="ar" />,
});
