import CreateLLM from "@/pages/CreateLLM";
import { getPageMetadata } from "../seo";

export const metadata = getPageMetadata({
  path: "/contact",
  title: "Contact Qiko | Start Your AI Digital Worker",
  description:
    "Contact Qiko to launch your AI digital worker. Share your use case and let our platform handle setup, RAG wiring, APIs, and deployment.",
});

export default function ContactPage() {
  return <CreateLLM />;
}
