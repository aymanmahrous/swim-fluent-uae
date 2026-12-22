import { Link } from "@tanstack/react-router";
import { CalendarCheck, Globe, Images, Languages, MessageCircle, ShieldCheck } from "lucide-react";
import { platformContact as contact, platformCopy } from "../lib/platform-saas-content";

const icons = [Languages, Images, ShieldCheck, CalendarCheck];

export function PlatformSaasPage({ language }: { language: keyof typeof platformCopy }) {
  const ar = language === "ar";
  const copy = platformCopy[language];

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
              </h1>
              <p className="my-7 max-w-lg text-lg leading-8 text-white/90">{copy.description}</p>
              <a
                href={contact.demo}
                className="inline-flex items-center gap-2 rounded-xl gradient-gold px-5 py-4 font-black text-deep shadow-gold hover:brightness-110"
              >
                <MessageCircle className="shrink-0" aria-hidden="true" />
                {copy.demo}
              </a>
            </div>
            <section className="rounded-[2rem] border border-white/20 bg-white/5 p-6 sm:p-8">
              <h2 className="text-2xl font-black">{copy.workflow}</h2>
              <ol className="mt-5 divide-y divide-white/20">
                {copy.steps.map((step, index) => {
                  const Icon = icons[index];
                  return (
                    <li key={step} className="flex gap-4 py-4 leading-7 last:pb-0">
                      <Icon className="mt-1 shrink-0 text-aqua" aria-hidden="true" />
                      {step}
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
          <h2 className="text-3xl font-black text-deep">{copy.services}</h2>
          <div className="mt-7 grid gap-5 md:grid-cols-3">
            {copy.tiers.map(([name, scope]) => (
              <section
                key={name}
                className="flex flex-col rounded-3xl border border-border bg-card p-6 shadow-elegant"
              >
                <h3 className="text-xl font-black text-deep">
                  <bdi lang="en">{name}</bdi>
                </h3>
                <p className="my-5 flex-1 leading-7 text-muted-foreground">{scope}</p>
                <a
                  href={contact.demo}
                  className="py-2 font-bold text-primary underline underline-offset-4"
                >
                  {copy.quote}
                </a>
              </section>
            ))}
          </div>
        </section>
        <section className="rounded-3xl bg-aqua/10 p-7 text-deep sm:p-10">
          <p className="font-bold text-primary">{copy.caseLabel}</p>
          <h2 className="my-3 text-2xl font-black">{copy.academy}</h2>
          <p className="max-w-3xl leading-8">{copy.example}</p>
        </section>
        <address className="flex flex-wrap justify-between gap-4 text-sm not-italic text-deep">
          <bdi className="font-black">{contact.company}</bdi>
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
