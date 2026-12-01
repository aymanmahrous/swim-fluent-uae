import { createFileRoute } from "@tanstack/react-router";
import { WinterSwimmingPage } from "../../components/winter-swimming-page";
import { publicWinterSwimmingHead } from "../../platform/public-seo";

export const Route = createFileRoute("/en/winter-swimming-al-mushrif")({
  head: () => publicWinterSwimmingHead("en"),
  component: () => <WinterSwimmingPage language="en" />,
});
