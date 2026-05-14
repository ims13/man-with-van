import type { Metadata } from "next";
import PricingClient from "./PricingClient";

export const metadata: Metadata = {
  title: "Pricing & Get a Quote | Man With The Van",
  description: "Transparent, fixed pricing for all moving services. Get your free quote today.",
};

export default function PricingPage() {
  return <PricingClient />;
}
