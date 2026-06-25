import ContactContent from "@/components/ContactContent";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us — The Clay Spoon",
  description: "Visit us at Unit 4, Bhubaneswar, or reach out for reservations and inquiries. We're open daily to serve you.",
};

export default function Contact() {
  return <ContactContent />;
}
