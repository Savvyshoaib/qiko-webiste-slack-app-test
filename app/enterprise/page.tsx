import Enterprise from "@/pages/Enterprise";
import { getPageMetadata } from "../seo";

export const metadata = getPageMetadata({
  path: "/enterprise",
  title: "Enterprise AI Digital Workers | Private & On-Prem Deployment",
  description:
    "Deploy private, secure AI digital workers for your business. Qiko supports custom AI workers, proprietary data, on-premise, hybrid, and cloud deployment.",
});

export default function EnterprisePage() {
  return <Enterprise />;
}
