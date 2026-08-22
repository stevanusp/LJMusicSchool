"use client";

import { useState } from "react";
import type { Dictionary, PlanSet } from "@/lib/types";

function PlanCards({
  set,
  choose,
  popular,
  trialHref,
}: {
  set: PlanSet;
  choose: string;
  popular: string;
  trialHref: string;
}) {
  return (
    <div>
      <div className="grid gap-6 md:grid-cols-3">
        {set.plans.map((p) => (
          <article
            key={p.tier}
            className={`relative flex flex-col rounded-3xl border p-7 transition-all duration-300 hover:-translate-y-1 ${
              p.featured
                ? "border-ink bg-ink text-paper shadow-[0_30px_60px_-30px_rgba(23,19,16,0.6)]"
                : "border-line bg-white"
            }`}
          >
            {p.featured ? (
              <span className="absolute -top-3 left-7 rounded-full bg-gradient-to-r from-champagne to-gold px-3 py-1 text-[0.65rem] font-extrabold uppercase tracking-widest text-ink">
                {popular}
              </span>
            ) : null}
            <h3
              className={`font-display text-xl font-semibold ${
                p.featured ? "text-paper" : "text-ink"
              }`}
            >
              {p.tier}
            </h3>
            <p
              className={`mt-1 text-[0.72rem] font-bold uppercase tracking-[0.14em] ${
                p.featured ? "text-paper/50" : "text-muted"
              }`}
            >
              {p.teacher}
            </p>

            <p className="mt-6 font-display text-5xl font-semibold tracking-tight">
              <span className="align-top text-2xl text-bronze">{p.cur}</span>
              {p.amount}
              {p.suffix ? <span className="text-3xl">{p.suffix}</span> : null}
              <span className="ml-2 align-middle font-sans text-sm font-semibold text-muted">
                / {p.per}
              </span>
            </p>

            <ul className="mt-6 flex flex-col gap-2.5">
              {p.items.map((it) => (
                <li
                  key={it}
                  className={`flex items-center gap-3 text-[0.95rem] font-medium ${
                    p.featured ? "text-paper/85" : "text-ink/80"
                  }`}
                >
                  <span className="size-1.5 shrink-0 rounded-full bg-terra" />
                  {it}
                </li>
              ))}
            </ul>

            <a
              href={trialHref}
              target="_blank"
              rel="noopener noreferrer"
              className={`mt-8 inline-flex items-center justify-center rounded-full px-6 py-3.5 text-sm font-bold transition-all duration-300 ${
                p.featured
                  ? "bg-gradient-to-br from-champagne to-gold text-ink hover:brightness-105"
                  : "border border-ink/15 text-ink hover:border-terra hover:text-terra"
              }`}
            >
              {choose}
            </a>
          </article>
        ))}
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-dashed border-bronze bg-sand px-7 py-6">
        <div>
          <h4 className="font-display text-lg font-semibold text-ink">
            {set.homeVisit.tier}
          </h4>
          <p className="text-sm text-muted">{set.homeVisit.teacher}</p>
        </div>
        <div className="text-sm font-medium text-ink/80">
          {set.homeVisit.items.join(" · ")}
        </div>
        <p className="font-display text-3xl font-semibold">
          <span className="text-xl text-terra">{set.homeVisit.cur}</span>
          {set.homeVisit.amount}
          {set.homeVisit.suffix}
          <span className="ml-1 align-middle font-sans text-sm font-semibold text-muted">
            / {set.homeVisit.per}
          </span>
        </p>
      </div>
    </div>
  );
}

export default function Pricing({
  pricing,
  choose,
  popular,
  trialHref,
  defaultTab = "intl",
}: {
  pricing: Dictionary["pricing"];
  choose: string;
  popular: string;
  trialHref: string;
  defaultTab?: "intl" | "idr";
}) {
  const [tab, setTab] = useState<"intl" | "idr">(defaultTab);

  return (
    <div>
      <div className="mb-10 flex justify-center">
        <div className="flex items-center gap-1 rounded-full border border-line bg-cream p-1">
          {pricing.tabs.map((t) => {
            const active = t.id === tab;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setTab(t.id)}
                aria-pressed={active}
                className={`rounded-full px-5 py-2.5 text-sm font-bold transition-colors ${
                  active ? "bg-ink text-paper" : "text-muted hover:text-ink"
                }`}
              >
                {t.label}
              </button>
            );
          })}
        </div>
      </div>

      <PlanCards
        set={tab === "intl" ? pricing.intl : pricing.idr}
        choose={choose}
        popular={popular}
        trialHref={trialHref}
      />

      <div className="mt-10 flex flex-col gap-3 rounded-3xl bg-cream px-7 py-6 text-sm sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
          <span className="font-bold text-ink">{pricing.otherFeesLabel}</span>
          {pricing.otherFees.map((f) => (
            <span key={f.label} className="text-muted">
              {f.label}{" "}
              <span className="font-semibold text-ink">{f.value}</span>
            </span>
          ))}
        </div>
        <p className="text-muted">{pricing.paymentNote}</p>
      </div>

      <p className="mt-5 text-center text-sm text-muted">{pricing.note}</p>
    </div>
  );
}