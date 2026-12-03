import { createRoot } from "react-dom/client";
import ResponsiveHeroBanner from "@/components/ui/responsive-hero-banner";
import HowItWorks from "@/components/ui/how-it-works";
import "./index.css";

const heroEl = document.getElementById("hero-root");
if (heroEl) {
  createRoot(heroEl).render(<ResponsiveHeroBanner />);
}

const stepsEl = document.getElementById("how-it-works-root");
if (stepsEl) {
  createRoot(stepsEl).render(<HowItWorks />);
}
