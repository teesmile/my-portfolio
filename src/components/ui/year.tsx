"use client";

import { useSyncExternalStore } from "react";

const never = () => () => {};

/** The year it is. The pages are built ahead, so they carry the year of their
    build; the browser puts in its own, and the line is right on New Year's Day
    without a new build. */
export function Year({ built }: { built: number }) {
  return useSyncExternalStore(
    never,
    () => Math.max(built, new Date().getFullYear()),
    () => built,
  );
}
