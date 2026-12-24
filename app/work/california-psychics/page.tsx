import { CaseStudyPage } from "@/components/v2/CaseStudyPage";
import { SideLabel } from "@/components/v2/SideLabel";
import { COPY, META } from "@/content/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: META.casestudy.title,
  description: META.casestudy.description,
  path: "/work/california-psychics",
});

export default function CaseStudyRoute() {
  return (
    <>
      <SideLabel text={COPY.caseSideLabel} />
      <CaseStudyPage />
    </>
  );
}
