"use client";

import { useSyncExternalStore } from "react";
import { experienceMonthsAt, formatExperience, nextExperienceUpdateAt, experienceStartLabel } from "@/lib/experience";

function subscribe(onChange: () => void) {
  // Recheck on the monthly joining-date anniversary, even if the tab stays open.
  let timer: ReturnType<typeof setTimeout>;
  const schedule = () => {
    const now = new Date();
    const nextMonth = nextExperienceUpdateAt(now).getTime();
    timer = setTimeout(() => { onChange(); schedule(); }, Math.min(nextMonth - now.getTime() + 100, 2_147_483_647));
  };
  const refresh = () => onChange();
  schedule();
  window.addEventListener("focus", refresh);
  document.addEventListener("visibilitychange", refresh);
  return () => {
    clearTimeout(timer);
    window.removeEventListener("focus", refresh);
    document.removeEventListener("visibilitychange", refresh);
  };
}

const snapshot = () => experienceMonthsAt(new Date());
const serverSnapshot = () => null;

export default function ExperienceDuration() {
  // Keep the prerendered page stable, then use the visitor's current date.
  const months = useSyncExternalStore(subscribe, snapshot, serverSnapshot);
  return <span title={`Completed months since ${experienceStartLabel}, calculated in India time`}>{months === null ? `Since ${experienceStartLabel}` : `${formatExperience(months)} of experience`}</span>;
}
