import type { Metadata } from "next";
import ContactClient from "./ContactClient";

export const metadata: Metadata = {
  title: "Contact Us | Man With The Van",
  description: "Get in touch with Man With The Van. We're available 7 days a week.",
};

export default function ContactPage() {
  return <ContactClient />;
}
