import { useLocation } from "@tanstack/react-router";
import { useEffect, useState } from "react";

/**
 * Keeps floating controls out of the booking form. The form is long enough
 * that its CTA can sit behind the assistant bubble or consent controls.
 */
export function useBookingFormEngaged(): boolean {
  const pathname = useLocation({ select: (location) => location.pathname });
  const [formInView, setFormInView] = useState(false);

  useEffect(() => {
    setFormInView(false);

    let intersectionObserver: IntersectionObserver | undefined;
    let mutationObserver: MutationObserver | undefined;

    const observeForm = (form: HTMLElement) => {
      intersectionObserver?.disconnect();
      intersectionObserver = new IntersectionObserver(
        ([entry]) => setFormInView(entry.isIntersecting),
        { threshold: 0.01 },
      );
      intersectionObserver.observe(form);
    };

    const form = document.getElementById("book");
    if (form) {
      observeForm(form);
    } else {
      // The form can appear after the route transition commits. Watch for it
      // so root-mounted controls keep working after client-side navigation.
      mutationObserver = new MutationObserver(() => {
        const nextForm = document.getElementById("book");
        if (!nextForm) return;
        observeForm(nextForm);
        mutationObserver?.disconnect();
        mutationObserver = undefined;
      });
      mutationObserver.observe(document.body, { childList: true, subtree: true });
    }

    return () => {
      mutationObserver?.disconnect();
      intersectionObserver?.disconnect();
    };
  }, [pathname]);

  return formInView;
}
