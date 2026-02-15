"use client";

import { useState } from "react";
import { Dashboard } from "@/components/dashboard";
import { LandingHero } from "@/components/landing-hero";

export default function Home() {
  const [entered, setEntered] = useState(false);

  if (entered) {
    return <Dashboard />;
  }

  return <LandingHero onEnter={() => setEntered(true)} />;
}
