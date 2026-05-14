import type { Metadata } from "next";
import AboutClient from "./AboutClient";

export const metadata: Metadata = {
  title: "About Us | Man With The Van",
  description: "Learn about our story, values, and the team behind the Greater Toronto Area's most trusted moving service.",
};

export default function AboutPage() {
  return <AboutClient />;
}
