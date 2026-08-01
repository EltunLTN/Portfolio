import type { Metadata } from "next";
import { ContactForm } from "@/components/contact/ContactForm";
import { ContactMethods } from "@/components/contact/ContactMethods";
import { PageContainer } from "@/components/layout/PageContainer";
import { PageHeader } from "@/components/layout/PageHeader";
import { SITE_CONFIG } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Start a conversation with Eltun Jalilli about AI engineering, machine learning or software products.",
};

export default function ContactPage() {
  const configured = Boolean(process.env.RESEND_API_KEY && process.env.CONTACT_FROM_EMAIL);

  return (
    <main id="main-content">
      <PageHeader
        eyebrow="Contact"
        title="Let’s build something useful."
        description="If you are exploring an intelligent product, a machine-learning system or a difficult software problem, share the context and the outcome you are trying to create."
      />
      <section className="section section--first">
        <PageContainer className="contact-layout">
          <div className="contact-copy">
            <p className="eyebrow">Availability</p>
            <h2>Open to thoughtful technical conversations.</h2>
            <p>{SITE_CONFIG.availability}</p>
            <ContactMethods />
          </div>
          <ContactForm configured={configured} />
        </PageContainer>
      </section>
    </main>
  );
}
