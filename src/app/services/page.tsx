import type { Metadata } from "next";
import ServicesClient from "./ServicesClient";

export const metadata: Metadata = {
  title: "Services | Man With The Van",
  description: "Full range of professional moving services: house removals, office relocations, packing, storage, same-day moves, and specialist item handling.",
};

export default function ServicesPage() {
  return <ServicesClient />;
}
