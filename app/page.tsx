import Home from "@/pages/Home";
import { getPageMetadata } from "./seo";

export const metadata = getPageMetadata({
  path: "/",
  title: "Qiko | Build & Sell Custom AI Digital Workers",
  description:
    "Build and sell custom AI digital workers with Qiko. Upload your expertise, configure behavior, and launch a production-ready AI worker without managing models, GPUs, or infrastructure.",
});

export default function Page() {
  return <Home />;
}
