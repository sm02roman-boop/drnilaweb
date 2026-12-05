"use client";

import { useEffect, useState } from "react";
import { upcomingChamber, type Upcoming } from "@/lib/schedule";

/** Null on the server and first render, because a static page cannot know today's date. */
export function useUpcomingChamber(): Upcoming | null {
  const [upcoming, setUpcoming] = useState<Upcoming | null>(null);

  useEffect(() => {
    const update = () => setUpcoming(upcomingChamber());
    update();
    const timer = window.setInterval(update, 60000);
    return () => window.clearInterval(timer);
  }, []);

  return upcoming;
}
