"use client";

// The blog's Sanity Studio, served by the site at /studio
// (app/studio/[[...tool]]/page.jsx). Project: "CP Blog".
import { visionTool } from "@sanity/vision";
import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { schemaTypes } from "./sanity/schemaTypes";

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";
const apiVersion = process.env.NEXT_PUBLIC_SANITY_API_VERSION || "2025-02-19";

export default defineConfig({
  name: "default",
  title: "CP Blog",
  basePath: "/studio",
  projectId,
  dataset,
  schema: { types: schemaTypes },
  // Vision is the GROQ playground, handy for testing queries.
  plugins: [structureTool(), visionTool({ defaultApiVersion: apiVersion })],
});
