import AboutContent from "@/components/AboutContent";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Our Story — The Clay Spoon",
  description: "Learn about Arjun Mohanty's journey and the philosophy behind The Clay Spoon — bringing authentic South Indian flavors to Bhubaneswar.",
};

export default function About() {
  return <AboutContent />;
}
