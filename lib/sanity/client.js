// Reads published content from Sanity's query API with a plain fetch, so the
// site needs no Sanity packages. Add the project ID and dataset to .env.local;
// until then, isSanityConfigured is false and callers fall back to placeholders.
const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";
const apiVersion = process.env.NEXT_PUBLIC_SANITY_API_VERSION || "2025-02-19";

export const isSanityConfigured = Boolean(projectId);

// GROQ query → result. Cached by Next and refreshed every `revalidate` seconds.
export async function sanityFetch(
  query,
  params = {},
  { revalidate = 60 } = {},
) {
  const url = new URL(
    `https://${projectId}.apicdn.sanity.io/v${apiVersion}/data/query/${dataset}`,
  );

  url.searchParams.set("query", query);

  Object.entries(params).forEach(([key, value]) => {
    url.searchParams.set(`$${key}`, JSON.stringify(value));
  });

  const response = await fetch(url, { next: { revalidate, tags: ["sanity"] } });

  if (!response.ok) {
    throw new Error(`Sanity query failed: ${response.status}`);
  }

  const { result } = await response.json();

  return result;
}
