import type { Metadata } from "next";
import AreasClient from "./AreasClient";

export const metadata: Metadata = {
  title: "Service Areas | Man With The Van",
  description: "We cover all of the Greater Toronto Area and surrounding regions. Find out if we serve your postal code.",
};

export default function AreasPage() {
  return <AreasClient />;
}
