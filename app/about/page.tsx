import { AboutSection } from "../components/about-section";
import { SiteFooter } from "../components/site-footer";
import { SiteHeader } from "../components/site-header";

export default function AboutPage() {
  return (
    <>
      <main className="site-shell">
        <section className="hero">
          <SiteHeader activePage="about" />
          <AboutSection />
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
