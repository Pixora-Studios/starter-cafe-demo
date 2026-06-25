import HomeContent from "@/components/HomeContent";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "The Clay Spoon — South Indian Cafe in Bhubaneswar",
  description: "Modern South Indian fusion cafe in Bhubaneswar. Serving fresh idlis, dosas, curries, and filter coffee. Visit us at Janpath Road, Unit 4.",
};

export default function Home() {
  return <HomeContent />;
}
