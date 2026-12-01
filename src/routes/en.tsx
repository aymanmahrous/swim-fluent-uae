import { lazy, Suspense, type ComponentType } from "react";
import { createFileRoute, Outlet, useLocation } from "@tanstack/react-router";
import { BookingAccessibilityBridge } from "../components/booking-accessibility-bridge";
import { ConversionEventBridge } from "../components/conversion-event-bridge";
import { MobileConversionBar } from "../components/mobile-conversion-bar";
import { Route as PublicHomeDefinition } from "../components/public-home";
import { RevenueSections } from "../components/revenue-sections";
import { publicHomeHead } from "../platform/public-seo";

const SalesAssistant = lazy(() =>
  import("../components/sales-assistant").then((m) => ({ default: m.SalesAssistant })),
);

const PublicHomeComponent = PublicHomeDefinition.options.component as ComponentType;

export const Route = createFileRoute("/en")({
  head: ({ matches }) =>
    matches.at(-1)?.pathname === "/en" ? publicHomeHead("en") : {},
  component: EnglishPublicHome,
});

function EnglishPublicHome() {
  const pathname = useLocation({ select: (location) => location.pathname });
  if (pathname !== "/en") return <Outlet />;

  return (
    <>
      <BookingAccessibilityBridge />
      <ConversionEventBridge />
      <PublicHomeComponent />
      <div className="[content-visibility:auto] [contain-intrinsic-size:auto_1200px]">
        <RevenueSections />
      </div>
      <Suspense fallback={null}>
        <SalesAssistant />
      </Suspense>
      <MobileConversionBar />
    </>
  );
}
