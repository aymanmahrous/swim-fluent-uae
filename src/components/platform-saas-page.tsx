import { useEffect } from "react";
import { useLang } from "../lib/i18n";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Check,
  FolderCheck,
  CalendarCheck,
  Globe,
  Images,
  Languages,
  MessageCircle,
  ShieldCheck,
} from "lucide-react";
import {
  platformContact as contact,
  platformCopy,
  platformPlans,
} from "../lib/platform-saas-content";

const icons = [Languages, Images, FolderCheck, ShieldCheck, CalendarCheck];

export function PlatformSaasPage({ language }: { language: keyof typeof platformCopy }) {
  const { lang, setLang } = useLang();
  // A remembered language can override the route after hydration.
  useEffect(() => {
    if (lang !== language) setLang(language);
  }, [lang, language, setLang]);

  const ar = language === "ar";
  const copy = platformCopy[language];
  const inquiryLink = (plan?: string) => {
    const message = plan ? copy.inquiry + "\n" + plan : copy.inquiry;
    return contact.demo + "?text=" + encodeURIComponent(message);
  };
  const price = (amount: string) =>
    ar ? amount + " " + copy.currency : copy.currency + " " + amount;

  return (
    <article id="platform-saas" lang={language} dir={ar ? "rtl" : "ltr"} className="bg-muted/40">
      {/* The shared root wraps every outlet with academy navigation and a footer. */}
      <style>{`
        div:has(> main > #platform-saas) > :is(header, footer) { display: none; }
      `}</style>
      <div className="bg-deep text-white">
        <div className="mx-auto max-w-6xl px-5 py-6 sm:px-8">
          <div className="flex items-center justify-between gap-4">
            <span className="font-bold text-aqua">{copy.audience}</span>
            <Link
              to={ar ? "/en/platform" : "/platform"}
              lang={ar ? "en" : "ar"}
              className="flex items-center gap-2 rounded-full border border-white/40 px-4 py-2 hover:bg-white/10"
            >
              <Globe size={16} aria-hidden="true" />
              {ar ? "English" : "العربية"}
            </Link>
          </div>
          <div className="grid items-center gap-10 py-12 lg:grid-cols-2 lg:py-20">
            <div>
              <h1 className="text-5xl font-black leading-tight sm:text-7xl">
                <bdi lang="en">
                  Command Center <span className="text-gold">Hub</span>
                </bdi>
                <span className="mt-4 block text-2xl leading-snug sm:text-3xl">
                  {copy.headline}
                </span>
              </h1>
              <p className="my-7 max-w-lg text-lg leading-8 text-white/90">
                {copy.intro} <bdi lang="en">{contact.company}</bdi>
                {ar ? " " : ", "}
                {copy.summary}
              </p>
              <a
                href={inquiryLink()}
                className="inline-flex items-center gap-2 rounded-xl gradient-gold px-5 py-4 font-black text-deep shadow-gold hover:brightness-110"
              >
                <MessageCircle className="shrink-0" aria-hidden="true" />
                {copy.demo}
              </a>
            </div>
            <section className="rounded-[2rem] border border-white/20 bg-white/5 p-6 sm:p-8">
              <h2 className="text-2xl font-black">{copy.architecture}</h2>
              <ol className="mt-5 divide-y divide-white/20">
                {copy.modules.map(([name, detail], index) => {
                  const Icon = icons[index];
                  return (
                    <li key={name} className="flex gap-4 py-4 leading-7 last:pb-0">
                      <Icon className="mt-1 shrink-0 text-aqua" aria-hidden="true" />
                      <div>
                        <h3 className="font-bold">{name}</h3>
                        <p className="text-sm leading-6 text-white/85">{detail}</p>
                      </div>
                    </li>
                  );
                })}
              </ol>
            </section>
          </div>
        </div>
      </div>
      <div className="mx-auto max-w-6xl space-y-12 px-5 py-14 sm:px-8">
        <section>
          <h2 className="text-3xl font-black text-deep">{copy.plans}</h2>
          <div className="mt-5 rounded-2xl bg-gold/15 p-5 leading-7 text-deep">
            <h3 className="font-black">{copy.offer}</h3>
            <p>{copy.terms}</p>
            <h3 className="mt-3 font-black">{copy.onboarding}</h3>
            <p>{copy.setup}</p>
          </div>
          <div className="mt-7 grid gap-5 lg:grid-cols-3">
            {platformPlans.map(({ name, monthly, founding }) => (
              <section
                key={name}
                className={`flex flex-col rounded-3xl border bg-card p-6 shadow-elegant ${name === "Growth" ? "border-primary ring-1 ring-primary" : "border-border"}`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-xl font-black text-deep">
                    <bdi lang="en">{name}</bdi>
                  </h3>
                  {name === "Growth" && (
                    <span className="rounded-full bg-gold px-3 py-1 text-xs font-bold text-deep">
                      {copy.growthBadge}
                    </span>
                  )}
                </div>
                <p className="mt-5 text-deep">
                  {!founding && <span>{copy.from} </span>}
                  <strong className="text-2xl">{price(monthly)}</strong> {copy.month}
                </p>
                <p className="mt-2 font-bold text-primary lg:min-h-14">
                  {founding ? (
                    <>
                      {copy.offer} ·{" "}
                      <span className="inline-block">
                        {price(founding)} {copy.month}
                      </span>
                    </>
                  ) : (
                    copy.quote
                  )}
                </p>
                <ul className="my-5 flex-1 space-y-3 border-t border-border pt-5">
                  {copy.features[name].map((feature) => (
                    <li key={feature} className="flex gap-2">
                      <Check size={18} className="mt-1 shrink-0 text-primary" aria-hidden="true" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <a
                  href={inquiryLink(name)}
                  className="rounded-xl bg-deep px-3 py-3 text-center font-bold text-white hover:bg-primary"
                >
                  {copy.ask} <bdi lang="en">{name}</bdi>
                </a>
              </section>
            ))}
          </div>
        </section>
        <section className="rounded-3xl bg-aqua/10 p-7 text-deep sm:p-10">
          <p className="font-bold text-primary">{copy.caseLabel}</p>
          <h2 className="my-3 text-2xl font-black">{copy.academy}</h2>
          <p className="max-w-3xl leading-8">{copy.example}</p>
          <ol className="mt-6 flex flex-col items-center gap-3 rounded-2xl bg-card p-5 text-center font-bold md:flex-row">
            {copy.stages.map((stage, i) => (
              <li
                key={stage}
                className="flex w-full flex-col items-center gap-3 md:flex-1 md:flex-row"
              >
                {i > 0 && (
                  <ArrowRight
                    aria-hidden="true"
                    className="shrink-0 rotate-90 text-primary md:rotate-0 rtl:md:rotate-180"
                  />
                )}
                <span className="flex-1">{stage}</span>
              </li>
            ))}
          </ol>
        </section>
        <section>
          <h2 className="mb-5 text-3xl font-black text-deep">{copy.faqTitle}</h2>
          <div className="divide-y divide-border rounded-3xl bg-card px-6 shadow-elegant">
            {copy.faq.map(([question, answer]) => (
              <details key={question}>
                <summary className="cursor-pointer py-5 font-bold text-deep">{question}</summary>
                <p className="max-w-3xl pb-5 leading-7">{answer}</p>
              </details>
            ))}
          </div>
        </section>
        <address className="flex flex-wrap justify-between gap-4 text-sm not-italic text-deep">
          <span>
            {copy.operator} <bdi className="font-black">{contact.company}</bdi>
          </span>
          <span>
            {copy.management}{" "}
            <a
              className="underline"
              dir="ltr"
              href={`tel:${contact.management.replaceAll(" ", "")}`}
            >
              {contact.management}
            </a>
          </span>
          <a className="underline" dir="ltr" href={`mailto:${contact.email}`}>
            {contact.email}
          </a>
        </address>
      </div>
    </article>
  );
}
