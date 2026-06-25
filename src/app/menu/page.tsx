import MenuContent from "@/components/MenuContent";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Menu — The Clay Spoon",
  description: "Explore our menu featuring South Indian classics, Clay Spoon specials, and refreshing coastal-style beverages.",
};

export default function Menu() {
  return <MenuContent />;
}
