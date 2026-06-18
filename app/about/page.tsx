import About from "@/pages/About";
import { getPageMetadata } from "../seo";

export const metadata = getPageMetadata({
  path: "/about",
  title: "About Qiko | AI Digital Workforce Platform",
  description:
    "Learn how Qiko helps creators and businesses turn human expertise into scalable, secure AI digital workers built on real knowledge and production-ready infrastructure.",
});

export default function AboutPage() {
  return <About />;
}
