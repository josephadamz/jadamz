import { SideLabel } from "@/components/v2/SideLabel";
import { MotionPage } from "@/components/v2/MotionPage";
import { COPY, META } from "@/content/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: META.motion.title,
  description: META.motion.description,
  path: "/work/motion",
});

export default function MotionRoute() {
  return (
    <>
      <SideLabel text={COPY.sideLabel} />
      <MotionPage />
    </>
  );
}
