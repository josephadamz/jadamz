import { ResumePage } from "@/components/v2/ResumePage";
import { SideLabel } from "@/components/v2/SideLabel";
import { COPY, META } from "@/content/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: META.resume.title,
  description: META.resume.description,
  path: "/resume",
});

export default function ResumeRoute() {
  return (
    <>
      <SideLabel text={COPY.sideLabel} />
      <ResumePage />
    </>
  );
}
