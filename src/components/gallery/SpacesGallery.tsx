"use client";

import * as Dialog from "@radix-ui/react-dialog";
import Image from "next/image";
import { useRef, useState } from "react";
import { CloseIcon, ExpandIcon, ArrowRightIcon } from "@/components/icons/WonderIcons";
import type { FacilitySpace } from "@/types/content";

const ZONES: Array<"All" | FacilitySpace["zone"]> = [
  "All",
  "Arrival & Outdoor",
  "Active Play",
  "Learning & Sensory",
];

export function SpacesGallery({ spaces }: { spaces: FacilitySpace[] }) {
  const [selectedZone, setSelectedZone] = useState<"All" | FacilitySpace["zone"]>("All");
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const triggerRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  const visibleSpaces =
    selectedZone === "All"
      ? spaces
      : spaces.filter((space) => space.zone === selectedZone);

  const activeSpace =
    activeIndex !== null ? visibleSpaces[activeIndex] ?? null : null;

  const handleClose = () => {
    const closingSpace = activeSpace;
    setActiveIndex(null);
    if (closingSpace) {
      requestAnimationFrame(() => {
        triggerRefs.current[closingSpace.id]?.focus();
      });
    }
  };

  return (
    <div>
      {/* Zone filter buttons */}
      <div
        role="group"
        aria-label="Filter spaces by zone"
        className="flex flex-wrap gap-2"
      >
        {ZONES.map((zone) => {
          const isActive = selectedZone === zone;
          return (
            <button
              key={zone}
              type="button"
              aria-pressed={isActive}
              onClick={() => {
                setSelectedZone(zone);
                setActiveIndex(null);
              }}
              className={`min-h-[42px] rounded-full border px-4 py-2 text-sm font-semibold transition-colors cursor-pointer ${
                isActive
                  ? "border-[var(--wonder-plum)] bg-[var(--wonder-plum)] text-white"
                  : "border-[var(--wonder-ink)]/15 bg-white text-[var(--wonder-ink)] hover:border-[var(--wonder-plum)]/40 hover:bg-[var(--wonder-plum-soft)]/50"
              }`}
            >
              {zone === "All" ? "All Planned Spaces" : zone}
            </button>
          );
        })}
      </div>

      {/* Responsive Editorial Two-Column Grid */}
      <div className="mt-8 grid gap-7 md:grid-cols-2">
        {visibleSpaces.map((space, idx) => (
          <article
            key={space.id}
            id={space.slug}
            className="flex flex-col overflow-hidden rounded-3xl border border-[var(--wonder-ink)]/10 bg-white shadow-[var(--shadow-card)] transition-shadow hover:shadow-[var(--shadow-soft)]"
          >
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-[var(--wonder-oat)]">
              <Image
                src={space.imageUrl}
                alt={space.altText}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
              />
              <button
                ref={(el) => {
                  triggerRefs.current[space.id] = el;
                }}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className="absolute right-3 bottom-3 inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-[var(--wonder-ink)]/85 px-3.5 py-2 text-xs font-semibold text-white backdrop-blur-xs transition-colors hover:bg-[var(--wonder-plum)] cursor-pointer"
              >
                <ExpandIcon className="h-4 w-4" />
                <span>
                  Inspect Space <span className="sr-only">— {space.name}</span>
                </span>
              </button>
            </div>

            <div className="flex flex-1 flex-col justify-between p-6">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="rounded-full bg-[var(--wonder-sage)] px-3 py-1 text-xs font-semibold text-[var(--wonder-forest)]">
                    {space.zone}
                  </span>
                </div>

                <h2 className="mt-3 text-2xl font-bold text-[var(--wonder-plum)]">
                  {space.name}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[var(--wonder-ink)]/90 sm:text-[0.95rem]">
                  {space.summary}
                </p>

                <div className="mt-4 rounded-2xl bg-[var(--wonder-cream)] p-4">
                  <p className="text-xs font-bold uppercase tracking-wider text-[var(--wonder-forest)]">
                    Learning Purpose
                  </p>
                  <p className="mt-1 text-sm text-[var(--wonder-ink)]/90">
                    {space.learningPurpose}
                  </p>
                </div>

                <ul className="mt-4 space-y-1.5 text-sm text-[var(--wonder-muted)]">
                  {space.highlights.map((highlight) => (
                    <li key={highlight} className="flex items-start gap-2">
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--wonder-leaf)]"
                        aria-hidden="true"
                      />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {space.cautionNote && (
                <p className="mt-4 border-t border-[var(--wonder-ink)]/8 pt-3 text-xs text-[var(--wonder-muted)]">
                  {space.cautionNote}
                </p>
              )}
            </div>
          </article>
        ))}
      </div>

      {/* Accessible Lightbox Modal */}
      <Dialog.Root
        open={activeSpace !== null}
        onOpenChange={(open) => {
          if (!open) handleClose();
        }}
      >
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-50 bg-[var(--wonder-ink)]/75 backdrop-blur-xs" />
          <Dialog.Content
            onCloseAutoFocus={(event) => {
              event.preventDefault();
              if (activeSpace) {
                triggerRefs.current[activeSpace.id]?.focus();
              }
            }}
            className="fixed top-1/2 left-1/2 z-50 max-h-[92vh] w-[calc(100vw-2rem)] max-w-4xl -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-3xl bg-[var(--wonder-cream)] p-5 shadow-2xl focus:outline-none sm:p-7"
          >
            {activeSpace && (
              <div>
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[var(--wonder-forest)]">
                      {activeSpace.zone}
                    </p>
                    <Dialog.Title className="mt-1 text-2xl font-bold text-[var(--wonder-plum)]">
                      {activeSpace.name}
                    </Dialog.Title>
                  </div>
                  <Dialog.Close asChild>
                    <button
                      type="button"
                      aria-label="Close space preview"
                      className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[var(--wonder-ink)]/15 bg-white text-[var(--wonder-ink)] hover:bg-[var(--wonder-oat)] cursor-pointer"
                    >
                      <CloseIcon className="h-5 w-5" />
                    </button>
                  </Dialog.Close>
                </div>

                <div className="relative mt-4 aspect-[16/10] w-full overflow-hidden rounded-2xl bg-[var(--wonder-oat)]">
                  <Image
                    src={activeSpace.imageUrl}
                    alt={activeSpace.altText}
                    fill
                    sizes="(max-width: 1024px) 100vw, 896px"
                    className="object-cover"
                  />
                </div>

                <Dialog.Description className="mt-4 text-sm leading-relaxed text-[var(--wonder-ink)] sm:text-base">
                  {activeSpace.summary} {activeSpace.learningPurpose}
                </Dialog.Description>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--wonder-ink)]/10 pt-4">
                  <span className="text-xs text-[var(--wonder-muted)]">
                    Space {(activeIndex ?? 0) + 1} of {visibleSpaces.length}
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        setActiveIndex((prev) =>
                          prev === null
                            ? 0
                            : (prev - 1 + visibleSpaces.length) % visibleSpaces.length
                        )
                      }
                      className="min-h-[40px] rounded-xl border border-[var(--wonder-ink)]/15 bg-white px-4 py-2 text-sm font-semibold text-[var(--wonder-ink)] hover:bg-[var(--wonder-oat)] cursor-pointer"
                    >
                      Previous
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setActiveIndex((prev) =>
                          prev === null ? 0 : (prev + 1) % visibleSpaces.length
                        )
                      }
                      className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-[var(--wonder-plum)] px-4 py-2 text-sm font-semibold text-white hover:bg-[var(--wonder-plum-dark)] cursor-pointer"
                    >
                      <span>Next</span>
                      <ArrowRightIcon className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            )}
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </div>
  );
}
