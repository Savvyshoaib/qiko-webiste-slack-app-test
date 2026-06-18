import TermsAndConditions from "@/pages/TermsAndConditions";
import { getPageMetadata } from "../seo";

export const metadata = getPageMetadata({
  path: "/terms",
  title: "Terms and Conditions | Qiko",
  description:
    "Read Qiko's terms and conditions for using the platform, digital workers, subscriptions, services, and related website features.",
});

export default function TermsPage() {
  return <TermsAndConditions />;
}
