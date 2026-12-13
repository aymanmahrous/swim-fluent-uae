import { createFileRoute } from "@tanstack/react-router";
import { PrivacyPage } from "../components/privacy-page";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: "معلومات الخصوصية | أكاديمية ريلاكس فيكس للسباحة" },
      {
        name: "description",
        content: "معلومات استخدام وحماية بيانات طلبات التقييم والحجز لدى أكاديمية ريلاكس فيكس للسباحة.",
      },
      { name: "robots", content: "noindex,nofollow,noarchive" },
    ],
  }),
  component: () => <PrivacyPage language="ar" />,
});
