"use client";

import { NextStudio } from "next-sanity/studio";
import config from "../../../../sanity.config";

export function StudioClientShell() {
  return <NextStudio config={config} />;
}
