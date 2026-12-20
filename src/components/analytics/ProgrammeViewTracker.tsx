"use client";

import { useEffect } from "react";
import { trackEvent } from "@/lib/analytics/track";

export function ProgrammeViewTracker({
  programme,
  ageBand,
}: {
  programme: string;
  ageBand: string;
}) {
  useEffect(() => {
    trackEvent("programme_view", { programme, ageBand });
  }, [programme, ageBand]);

  return null;
}
