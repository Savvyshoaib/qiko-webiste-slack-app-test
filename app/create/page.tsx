import CreateLLM from "@/pages/CreateLLM";
import { getPageMetadata } from "../seo";

export const metadata = getPageMetadata({
  path: "/create",
  title: "Create a Digital Worker | Qiko AI Worker Builder",
  description:
    "Start creating your Qiko digital worker. Describe your use case, upload your expertise, and let Qiko handle model setup, RAG, APIs, and deployment.",
});

export default function CreatePage() {
  return <CreateLLM />;
}
