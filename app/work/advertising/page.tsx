import { AdvertisingPage } from "@/components/v2/AdvertisingPage";
import { SideLabel } from "@/components/v2/SideLabel";
import { COPY, META } from "@/content/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: META.advertising.title,
  description: META.advertising.description,
  path: "/work/advertising",
});

export default function AdvertisingRoute() {
  return (
    <>
      <SideLabel text={COPY.sideLabel} />
      <AdvertisingPage />
    </>
  );
}
