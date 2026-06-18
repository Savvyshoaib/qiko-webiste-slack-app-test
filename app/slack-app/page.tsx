import SlackApp from "@/pages/SlackApp";
import { getPageMetadata } from "../seo";

export const metadata = getPageMetadata({
  path: "/slack-app",
  title: "Qikobot for Slack | Qiko",
  description:
    "Install Qikobot in Slack to connect your Qiko AI workers. Sign in once, mention @Qikobot in channels, and get formatted answers in Slack.",
});

export default function SlackAppPage() {
  return <SlackApp />;
}
