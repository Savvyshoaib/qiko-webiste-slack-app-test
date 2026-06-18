import SlackAppPrivacy from "@/pages/SlackAppPrivacy";
import { getPageMetadata } from "../../seo";

export const metadata = getPageMetadata({
  path: "/slack-app/privacy",
  title: "Privacy Policy — Qikobot for Slack | Qiko",
  description: "Privacy policy for Qikobot, the Slack integration for Qiko AI workers.",
});

export default function SlackAppPrivacyPage() {
  return <SlackAppPrivacy />;
}
