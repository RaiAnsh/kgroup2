import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { Container } from "@/components/ui/Container";
import { ContactForm } from "@/components/forms/ContactForm";
import { siteConfig } from "@/data/siteConfig";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Contact",
  description:
    "Get in touch with K Group & Co Ltd for renovation questions, project inquiries, or general contact — serving Ontario and Canada.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Get in touch"
        description="For a detailed project inquiry, use the quote form. For anything else, reach out here."
      />

      <section className="py-24 sm:py-32">
        <Container>
          <div className="grid gap-16 lg:grid-cols-[1fr_1.2fr]">
            <div>
              <h2 className="text-display-3 text-brand-black">Contact details</h2>
              <ul className="mt-6 space-y-4 text-sm text-brand-graphite">
                <li>
                  <p className="text-eyebrow text-brand-grey">Email</p>
                  <a href={`mailto:${siteConfig.email}`} className="link-underline mt-1 block">
                    {siteConfig.email}
                  </a>
                  <span className="text-xs text-brand-grey">(pending confirmation)</span>
                </li>
                <li>
                  <p className="text-eyebrow text-brand-grey">Phone</p>
                  <a href={`tel:${siteConfig.phone}`} className="link-underline mt-1 block">
                    {siteConfig.phoneDisplay}
                  </a>
                  <span className="text-xs text-brand-grey">(pending confirmation)</span>
                </li>
                <li>
                  <p className="text-eyebrow text-brand-grey">Instagram</p>
                  <a
                    href={siteConfig.socials.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-underline mt-1 block"
                  >
                    {siteConfig.instagramHandle}
                  </a>
                </li>
                <li>
                  <p className="text-eyebrow text-brand-grey">Service Area</p>
                  <p className="mt-1">
                    {siteConfig.serviceArea.statement} Serving {siteConfig.serviceArea.primary}{" "}
                    with select projects across Canada.
                  </p>
                </li>
              </ul>
            </div>

            <ContactForm />
          </div>
        </Container>
      </section>
    </>
  );
}
