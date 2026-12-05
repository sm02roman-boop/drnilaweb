"use client";

import dynamic from "next/dynamic";

/* The environment check sits around the import so that the package is left out of production bundles entirely. */
const Agentation =
  process.env.NODE_ENV === "development"
    ? dynamic(() => import("agentation").then((module) => module.Agentation), { ssr: false })
    : () => null;

export function DevTools() {
  return <Agentation />;
}
