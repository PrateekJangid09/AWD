import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import SkyBand from "@/components/revamp/SkyBand";
import SubmitForm from "@/components/revamp/SubmitForm";
import { CONTACT_EMAIL, pageMeta, typedPageGraph } from "@/lib/seo";

const title = "Submit your website";
const description =
  "Send us a site you designed, built or love. Every submission is reviewed by a person before it joins the archive.";

export const metadata: Metadata = pageMeta({
  title,
  description,
  path: "/submit",
});

export default async function SubmitPage({
  searchParams,
}: {
  searchParams: Promise<{ url?: string }>;
}) {
  const { url } = await searchParams;
  const initialUrl = typeof url === "string" ? url : "";

  return (
    <>
      <JsonLd
        data={typedPageGraph({
          type: "WebPage",
          path: "/submit",
          name: title,
          description,
          crumbs: [
            { name: "Home", path: "/" },
            { name: "Submit" },
          ],
        })}
      />
      <SkyBand
        crumbs={[{ label: "Home", href: "/" }, { label: "Submit your website" }]}
        title="Submit your website"
        sub="Send us a site you designed, built or love. Every submission is reviewed by a person."
      />
      <SubmitForm initialUrl={initialUrl} contactEmail={CONTACT_EMAIL} />
    </>
  );
}
