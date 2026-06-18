import Pricing from "@/pages/Pricing";
import { getPageMetadata } from "../seo";

export const metadata = getPageMetadata({
  path: "/pricing",
  title: "Qiko Pricing | Digital Worker Plans from $49",
  description:
    "Explore Qiko pricing for digital workers. Launch an AI worker from $49 and scale with advanced features, custom training, voice, integrations, and enterprise deployment.",
});

export default function PricingPage() {
  return <Pricing />;
}
