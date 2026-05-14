import type { Metadata } from "next";
import TestimonialsClient from "./TestimonialsClient";

export const metadata: Metadata = {
  title: "Testimonials | Man With The Van",
  description: "Read what our 5,000+ happy customers say about their moving experience with Man With The Van.",
};

export default function TestimonialsPage() {
  return <TestimonialsClient />;
}
