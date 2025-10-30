import type { Metadata } from "next"
import AboutPageComponent from "@/components/about"

export const metadata: Metadata = {
  title: "About | Car Rental",
  description: "Learn more about our car rental service in Sydney: our mission, values, and what makes us different.",
}

export default function AboutPage() {
  return <AboutPageComponent />
}
