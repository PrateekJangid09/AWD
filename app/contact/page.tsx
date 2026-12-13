import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import ContactRevamp from "@/components/revamp/ContactRevamp";
import SkyBand from "@/components/revamp/SkyBand";
import {
  CONTACT_EMAIL,
  ORG_ID,
  absUrl,
  pageMeta,
  typedPageGraph,
} from "@/lib/seo";

const title = "Contact us";
const description =
  "Questions, corrections, partnerships. Send a note and a person will read it.";

export const metadata: Metadata = pageMeta({
  title,
  description,
  path: "/contact",
});

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ topic?: string }>;
}) {
  const { topic } = await searchParams;
  const featured = topic === "featured";

  return (
    <>
      <JsonLd
        data={typedPageGraph({
          type: "ContactPage",
          path: "/contact",
          name: "Contact AllWebsites.Design",
          description,
          crumbs: [
            { name: "Home", path: "/" },
            { name: "Contact" },
          ],
          extra: {
            about: { "@id": ORG_ID },
            mainEntity: {
              "@type": "ContactPoint",
              contactType: "editorial",
              email: CONTACT_EMAIL,
              url: absUrl("/contact"),
              availableLanguage: "English",
            },
          },
        })}
      />
      <SkyBand
        crumbs={[{ label: "Home", href: "/" }, { label: "Contact us" }]}
        title="Contact us"
        sub={
          featured
            ? "Tell us which site you’d like featured and which month. We’ll reply with availability and pricing."
            : "Questions, corrections, partnerships. Send a note and a person will read it."
        }
      />
      <ContactRevamp topic={topic} contactEmail={CONTACT_EMAIL} />
    </>
  );
}
