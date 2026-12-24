import { ContactPage } from "@/components/v2/ContactPage";
import { SideLabel } from "@/components/v2/SideLabel";
import { COPY, META } from "@/content/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: META.contact.title,
  description: META.contact.description,
  path: "/contact",
});

export default function ContactRoute() {
  return (
    <>
      <SideLabel text={COPY.sideLabel} />
      <ContactPage />
    </>
  );
}
