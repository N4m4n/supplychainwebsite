import { ContactSection } from "../components/contact-section";
import { SiteFooter } from "../components/site-footer";
import { SiteHeader } from "../components/site-header";

export default function ContactPage() {
  return (
    <>
      <main className="site-shell">
        <section className="hero contact-hero">
          <SiteHeader activePage="contact" />
          <ContactSection />
        </section>
      </main>
      <SiteFooter showCta={false} />
    </>
  );
}
