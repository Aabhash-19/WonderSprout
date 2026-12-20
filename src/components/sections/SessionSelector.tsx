"use client";

import { useState } from "react";
import { ClockIcon, CheckIcon, CalendarIcon } from "@/components/icons/WonderIcons";
import { LinkButton } from "@/components/ui/Button";
import type { SessionSlot } from "@/types/content";

const statusPresentation: Record<
  SessionSlot["status"],
  { badgeClass: string; prefix: string }
> = {
  available: {
    badgeClass: "bg-[var(--wonder-leaf-soft)] text-[var(--wonder-forest)] border-[var(--wonder-leaf)]/30",
    prefix: "Open",
  },
  limited: {
    badgeClass: "bg-[var(--wonder-sunshine-soft)] text-[#5C3D00] border-[var(--wonder-sunshine)]/60",
    prefix: "Limited",
  },
  waitlist: {
    badgeClass: "bg-[var(--wonder-plum-soft)] text-[var(--wonder-plum)] border-[var(--wonder-plum)]/30",
    prefix: "Waitlist",
  },
  "not-currently-offered": {
    badgeClass: "bg-[var(--wonder-oat)] text-[var(--wonder-muted)] border-[var(--wonder-ink)]/15",
    prefix: "Paused",
  },
  "pending-confirmation": {
    badgeClass: "bg-[var(--wonder-sunshine-soft)] text-[#5C3D00] border-[var(--wonder-sunshine)]/50",
    prefix: "Pending confirmation",
  },
};

export function SessionSelector({ slots }: { slots: SessionSlot[] }) {
  const [selectedId, setSelectedId] = useState<string>(slots[0]?.id || "");
  const activeSlot = slots.find((s) => s.id === selectedId) ?? slots[0];

  return (
    <div className="rounded-3xl border border-[var(--wonder-ink)]/10 bg-white p-6 shadow-[var(--shadow-soft)] sm:p-8">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--wonder-sage)] px-3 py-1 text-xs font-semibold text-[var(--wonder-forest)]">
            <ClockIcon className="h-3.5 w-3.5" />
            <span>Play Time Sessions • India Standard Time (IST)</span>
          </span>
          <h2 className="mt-3 text-2xl font-bold text-[var(--wonder-plum)] sm:text-3xl">
            Flexible Two-Hour Play Time Sessions
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-[var(--wonder-muted)] sm:text-base">
            Select a two-hour Play Time Session below to see what each slot feels
            like and enquire for your child.
          </p>
        </div>
      </div>

      {/* Interactive Slot Selector Buttons */}
      <div
        role="tablist"
        aria-label="Play time sessions"
        className="mt-6 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-5"
      >
        {slots.map((slot) => {
          const selected = slot.id === activeSlot?.id;
          const statusStyle = statusPresentation[slot.status];
          return (
            <button
              key={slot.id}
              type="button"
              role="tab"
              aria-selected={selected}
              onClick={() => setSelectedId(slot.id)}
              className={`flex min-h-[76px] flex-col items-start justify-between rounded-2xl border p-3.5 text-left transition-all cursor-pointer ${
                selected
                  ? "border-[var(--wonder-plum)] bg-[var(--wonder-plum-soft)]/70 shadow-sm ring-1 ring-[var(--wonder-plum)]"
                  : "border-[var(--wonder-ink)]/12 bg-[var(--wonder-cream)]/60 hover:border-[var(--wonder-plum)]/40 hover:bg-[var(--wonder-cream)]"
              }`}
            >
              <span className="text-sm font-bold text-[var(--wonder-ink)]">
                {slot.label}
              </span>
              <span
                className={`mt-2 inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[0.7rem] font-semibold ${statusStyle.badgeClass}`}
              >
                {slot.status === "available" && <CheckIcon className="h-3 w-3" />}
                <span>{slot.statusLabel}</span>
              </span>
            </button>
          );
        })}
      </div>

      {/* Active Slot Details Panel */}
      {activeSlot && (
        <div
          role="tabpanel"
          className="mt-6 rounded-2xl border border-[var(--wonder-ink)]/10 bg-[var(--wonder-cream)]/80 p-5 sm:p-6"
        >
          <div className="grid gap-6 md:grid-cols-12 md:items-center">
            <div className="space-y-2 md:col-span-8">
              <div className="flex flex-wrap items-center gap-2.5">
                <h3 className="text-xl font-bold text-[var(--wonder-plum)]">
                  {activeSlot.label} ({activeSlot.timeZone})
                </h3>
                <span
                  className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold ${
                    statusPresentation[activeSlot.status].badgeClass
                  }`}
                >
                  {activeSlot.statusLabel}
                </span>
              </div>

              <p className="text-sm leading-relaxed text-[var(--wonder-ink)]/90">
                {activeSlot.notes}
              </p>

              <div className="flex flex-wrap gap-x-6 gap-y-2 pt-2 text-xs text-[var(--wonder-muted)] sm:text-sm">
                <span className="inline-flex items-center gap-1.5">
                  <CalendarIcon className="h-4 w-4 text-[var(--wonder-forest)]" />
                  <span>
                    <strong className="text-[var(--wonder-ink)]">Schedule:</strong>{" "}
                    {activeSlot.operatingDays}
                  </span>
                </span>
                <span>
                  <strong className="text-[var(--wonder-ink)]">Age group:</strong>{" "}
                  {activeSlot.programmeNames.join(", ")}
                </span>
              </div>
            </div>

            <div className="flex md:col-span-4 md:justify-end">
              <LinkButton
                href={`/?session=${encodeURIComponent(activeSlot.label)}#enquire`}
                variant="primary"
                size="md"
              >
                Enquire for this session
              </LinkButton>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
