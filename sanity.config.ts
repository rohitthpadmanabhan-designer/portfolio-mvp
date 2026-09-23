"use client"

import { defineConfig } from "sanity"
import { structureTool } from "sanity/structure"
import { dataset, projectId } from "./src/sanity/env"
import { schemaTypes } from "./src/sanity/schemaTypes"
import { structure } from "./src/sanity/structure"

export default defineConfig({
  name: "rohitth-portfolio",
  title: "Rohitth work",
  basePath: "/studio",
  projectId: projectId || "missing",
  dataset,
  plugins: [structureTool({ structure })],
  schema: { types: schemaTypes },
})
