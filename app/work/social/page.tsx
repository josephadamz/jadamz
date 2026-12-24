import { SideLabel } from "@/components/v2/SideLabel";
import { SocialPage } from "@/components/v2/SocialPage";
import { COPY, META } from "@/content/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: META.social.title,
  description: META.social.description,
  path: "/work/social",
});

export default function SocialRoute() {
  return (
    <>
      <SideLabel text={COPY.sideLabel} />
      <SocialPage />
    </>
  );
}
