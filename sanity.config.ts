import { visionTool } from "@sanity/vision";
import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { sanityEnv } from "./src/lib/sanity/env";
import { deskStructure } from "./sanity/deskStructure";
import { schemaTypes } from "./sanity/schemas";

export default defineConfig({
  basePath: "/studio",
  projectId: sanityEnv.projectId || "unconfigured-project-id",
  dataset: sanityEnv.dataset || "production",
  title: "WonderSprout Studio CMS",
  schema: {
    types: schemaTypes,
  },
  plugins: [
    structureTool({
      structure: deskStructure,
    }),
    visionTool({
      defaultApiVersion: sanityEnv.apiVersion,
    }),
  ],
});
