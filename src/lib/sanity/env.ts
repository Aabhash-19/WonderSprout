export const sanityEnv = {
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "",
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || "production",
  apiVersion: process.env.NEXT_PUBLIC_SANITY_API_VERSION || "2025-12-01",
  readToken: process.env.SANITY_API_READ_TOKEN || "",
};

export function isSanityConfigured(): boolean {
  return /^[a-z0-9-]+$/.test(sanityEnv.projectId) && sanityEnv.projectId.length > 0;
}
