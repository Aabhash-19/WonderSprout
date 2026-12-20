import { createClient, type SanityClient } from "next-sanity";
import { isSanityConfigured, sanityEnv } from "./env";

let cachedClient: SanityClient | null = null;

export function getSanityClient(usePreview = false): SanityClient | null {
  if (!isSanityConfigured()) return null;

  if (usePreview && sanityEnv.readToken) {
    return createClient({
      projectId: sanityEnv.projectId,
      dataset: sanityEnv.dataset,
      apiVersion: sanityEnv.apiVersion,
      useCdn: false,
      token: sanityEnv.readToken,
      perspective: "drafts",
    });
  }

  if (!cachedClient) {
    cachedClient = createClient({
      projectId: sanityEnv.projectId,
      dataset: sanityEnv.dataset,
      apiVersion: sanityEnv.apiVersion,
      useCdn: process.env.NODE_ENV === "production",
      perspective: "published",
    });
  }

  return cachedClient;
}
