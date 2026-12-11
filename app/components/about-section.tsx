export function AboutSection() {
  return (
    <section className="about-section" aria-labelledby="about-heading">
      <div className="about-copy">
        <p className="eyebrow">ABOUT OTITO GLOBAL</p>
        <h1 className="about-heading" id="about-heading">
          One supply chain.
          <br />
          <em>Two directions.</em>
        </h1>
        <p className="about-lead">
          We are building a one-stop reliable supply chain solution for the
          world to Nigeria and Nigeria to the world.
        </p>
        <p className="about-description">
          We remain committed to providing transparent, sustainable solutions
          to our partners in one of the most complex markets in Africa, Nigeria.
          Our services are built across cross-border freight (ocean and air),
          customs clearance and compliance, and value-added activities for
          Nigeria&apos;s trade system.
        </p>
      </div>

      <aside className="about-services" aria-labelledby="about-services-heading">
        <h2 className="about-services-heading" id="about-services-heading">
          Built around cross-border trade
        </h2>
        <ol className="about-service-list">
          <li className="about-service-item">
            <span className="about-service-number">01</span>
            <span>
              <strong>Cross-border freight</strong>
              <small>Ocean and air</small>
            </span>
          </li>
          <li className="about-service-item">
            <span className="about-service-number">02</span>
            <span>
              <strong>Customs clearance</strong>
              <small>Clearance and compliance</small>
            </span>
          </li>
          <li className="about-service-item">
            <span className="about-service-number">03</span>
            <span>
              <strong>Value-added services</strong>
              <small>Support for Nigeria&apos;s trade system</small>
            </span>
          </li>
        </ol>
      </aside>
    </section>
  );
}
