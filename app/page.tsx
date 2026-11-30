import { ServicesPreview } from "./components/services-preview";
import { SiteFooter } from "./components/site-footer";
import { SiteHeader } from "./components/site-header";
import { TradeVisual } from "./components/trade-visual";
import { TrustStrip } from "./components/trust-strip";

export default function Home() {
  return (
    <>
      <main className="site-shell">
        <section className="hero" id="home">
          <SiteHeader />
          <div className="hero-content" id="trade-routes">
            <div className="hero-copy">
              <h1 className="hero-title">
                Your One-Stop Partner for <span>Importing &amp; Exporting</span>
              </h1>
              <p className="hero-subtitle">
                Connecting the World to Nigeria... And Nigeria to the World.
              </p>
              <p className="hero-promise">
                <span className="promise-mark" aria-hidden="true" />
                With Trust. Transparency. Lasting Relationships.
              </p>
            </div>
            <TradeVisual />
          </div>
          <TrustStrip />
        </section>
        <ServicesPreview />
        <div id="insights" />
      </main>
      <SiteFooter />
    </>
  );
}
