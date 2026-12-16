import Image from "next/image";
import { notFound } from "next/navigation";
import deliveryBaseImage from "../../assets/base_image_delivery_from_ports.png";
import bipcImage from "../../assets/Gemini_Generated_Image_60952321f4943d24-2.png";
import aeoImage from "../../assets/Gemini_Generated_Image_60952321f4943d24-3.png";
import ckdImage from "../../assets/Gemini_Generated_Image_60952321f4943d24.png";
import ecowasImage from "../../assets/Gemini_Generated_Image_852e4289be18f1e5-3.png";
import factoryImage from "../../assets/Gemini_Generated_Image_852e4289be18f1e5-4.png";
import valueServicesBottomImage from "../../assets/bottom_value_added.png";
import exportBackgroundImage from "../../assets/export_base_imge.png";
import onTimeIcon from "../../assets/on_time.svg";
import realTimeTrackingIcon from "../../assets/real_time_tracking.svg";
import safeTransportationIcon from "../../assets/safe_transportation.svg";
import reliableFleetIcon from "../../assets/reliable_fleet.svg";
import secureCargoIcon from "../../assets/secure_cargo.svg";
import { SiteHeader } from "../../components/site-header";

const services: Record<string, string> = {
  "regulatory-affairs": "Regulatory Affairs",
  "pre-shipment-process": "Pre-Shipment Process",
  "freight-forwarding": "Freight Forwarding (sea and air)",
  "customs-and-compliance": "Customs and Compliance",
  "delivery-from-ports": "Delivery from Ports",
  exports: "Exports",
  "value-added-services": "Value Added Services",
};

export function generateStaticParams() {
  return Object.keys(services).map((slug) => ({ slug }));
}

export default async function ServicePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  if (!services[slug]) {
    notFound();
  }

  if (slug === "regulatory-affairs") {
    return (
      <main className="regulatory-page">
        <section className="regulatory-hero">
          <SiteHeader activePage="services" />

          <div className="regulatory-heading">
            <h1>Regulatory Affairs</h1>
            <p>Navigate Complex Regulatory Landscape with Confidence</p>
          </div>

          <p className="regulatory-intro">
            We provide customer friendly services for NAFDAC permits, certifications, SON Registrations
            and corporate compliance. We handle the relationship with great transparency to build trust.
            We believe that this is a journey and we both have to travel together till safe landing of
            products to Nigeria.
          </p>

          <div className="regulatory-card-grid">
            <article className="regulatory-card">
              <Image
                alt="National Agency for Food and Drug Administration and Control"
                className="regulatory-card-logo nafdaq-logo"
                height={170}
                src="/service-assets/nafdaq.png"
                width={170}
              />
              <h2>
                National Agency for Food
                <br />
                and Drug Administration
                <br />
                and Control (NAFDAC)
              </h2>
              <p>
                Regulates and controls the importation, manufacture, distribution and sale of food,
                drugs, cosmetics and other regulated products in Nigeria.
              </p>
              <span className="regulatory-card-check">Ensuring Safe
                <br />
                Quality Products
              </span>
            </article>

            <article className="regulatory-card">
              <Image
                alt="Standards Organisation of Nigeria"
                className="regulatory-card-logo son-logo"
                height={170}
                src="/service-assets/son.webp"
                width={170}
              />
              <h2>
                Standards Organisation
                <br />
                of Nigeria (SON)
              </h2>
              <p>
                Sets and enforces standards, certifies products and services, and ensures conformity
                with Nigerian and international standards.
              </p>
              <span className="regulatory-card-check">Ensuring Conformance
                <br />
                Greater Trade
              </span>
            </article>

            <article className="regulatory-card">
              <Image
                alt="Trademark Registry"
                className="regulatory-card-logo trademark-logo"
                height={170}
                src="/service-assets/trademark.svg"
                width={170}
              />
              <h2>Trademark Registry</h2>
              <p>
                Registers trademarks and protects intellectual property rights in Nigeria, helping
                businesses establish their brand and build market credibility.
              </p>
              <span className="regulatory-card-check">Protecting
                <br />
                Brand in Nigeria
              </span>
            </article>
          </div>
        </section>
      </main>
    );
  }

  if (slug === "pre-shipment-process") {
    const preShipmentSteps = [
      {
        number: 1,
        title: "HS Code\nClassification",
        description: "Determine the correct Harmonized System code for your goods.",
        matters: "It drives duties, licensing and inspection requirements.",
      },
      {
        number: 2,
        title: "Destination\nAgency Requirements",
        description: "Identify and meet the inspection and regulatory requirements at the destination.",
        matters: "Ensures compliance with local regulations.",
      },
      {
        number: 3,
        title: "Form M",
        description: "Prepare and file Form M, where required, with the relevant authority.",
        matters: "Allows the shipment to proceed.",
      },
      {
        number: 4,
        title: "Shipment and\nFinal Documentation",
        description: "Prepare commercial and transport documents, including the invoice, packing list and BL/AWB.",
        matters: "Supports customs clearance.",
      },
      {
        number: 5,
        title: "PAAR",
        description: "Review the Pre-Arrival Assessment Report and obtain documents with its findings.",
        matters: "Reduces the risk of delays and holds.",
      },
      {
        number: 6,
        title: "Customs\nDeclaration and Clearance",
        description: "Submit the customs declaration and obtain clearance for release of your shipment.",
        matters: "Gets your goods across the border.",
      },
    ];

    return (
      <main className="pre-shipment-page">
        <section className="pre-shipment-hero">
          <SiteHeader activePage="services" />

          <div className="pre-shipment-banner">
            <h1>The Pre-Shipment Process</h1>
            <p>A structured documentation chain for smooth and compliant international trade</p>
          </div>

          <p className="pre-shipment-intro">
            We firmly believe that correct and complete Documentation is the key for the success of any
            shipment whether it is imports or Exports, we do guide our partners at each stage of
            documentation for larger success.
          </p>

          <div className="pre-shipment-grid">
            {preShipmentSteps.map((step) => (
              <article className="pre-shipment-card" key={step.number}>
                <span className="pre-shipment-number">{step.number}</span>
                <h2>
                  {step.title.split("\n").map((line) => (
                    <span key={line}>{line}</span>
                  ))}
                </h2>

                <div className="pre-shipment-illustration" aria-hidden="true">
                  {step.number === 1 && (
                    <svg viewBox="0 0 160 130">
                      <rect x="28" y="20" width="94" height="82" rx="5" fill="#fff" stroke="#315f91" strokeWidth="4" />
                      <text x="75" y="45" textAnchor="middle" fill="#315f91" fontSize="17" fontWeight="800">HS CODE</text>
                      <path d="M42 60h58M42 73h58M42 86h42" stroke="#91aeca" strokeWidth="5" />
                      <circle cx="112" cy="95" r="28" fill="#fff" stroke="#315f91" strokeWidth="5" />
                      <path d="m132 116 18 18" stroke="#315f91" strokeWidth="10" strokeLinecap="round" />
                    </svg>
                  )}
                  {step.number === 2 && (
                    <svg viewBox="0 0 160 130">
                      <rect x="28" y="38" width="104" height="78" rx="5" fill="#fff" stroke="#315f91" strokeWidth="5" />
                      <rect x="64" y="24" width="32" height="22" rx="4" fill="#315f91" />
                      <circle cx="80" cy="26" r="8" fill="#fff" />
                      <path d="m42 58 7 7 12-15M42 82l7 7 12-15M42 104l7 7 12-15" fill="none" stroke="#315f91" strokeWidth="5" />
                      <circle cx="129" cy="93" r="24" fill="#4e9eb9" stroke="#315f91" strokeWidth="4" />
                      <path d="M129 69v48M105 93h48M112 77c11 9 23 9 34 0M112 109c11-9 23-9 34 0" fill="none" stroke="#fff" strokeWidth="3" />
                    </svg>
                  )}
                  {step.number === 3 && (
                    <svg viewBox="0 0 160 130">
                      <rect x="32" y="15" width="96" height="102" rx="5" fill="#fff" stroke="#315f91" strokeWidth="4" />
                      <text x="80" y="44" textAnchor="middle" fill="#315f91" fontSize="18" fontWeight="800">FORM M</text>
                      <path d="M48 60h64M48 74h58M48 88h48" stroke="#91aeca" strokeWidth="6" />
                      <path d="m104 91 29-47 10 6-29 47-16 10z" fill="#315f91" />
                      <path d="m98 107 16-10-15-9z" fill="#263f59" />
                    </svg>
                  )}
                  {step.number === 4 && (
                    <svg viewBox="0 0 180 130">
                      <path d="M18 76h144l-30 38H48z" fill="#244f73" />
                      <rect x="35" y="57" width="28" height="19" fill="#cf5c43" />
                      <rect x="63" y="45" width="28" height="31" fill="#397ba1" />
                      <rect x="91" y="54" width="28" height="22" fill="#c9903b" />
                      <rect x="119" y="38" width="28" height="38" fill="#397ba1" />
                      <path d="m29 114 122 0" stroke="#1d7891" strokeWidth="5" />
                      <rect x="13" y="88" width="18" height="26" fill="#315f91" />
                    </svg>
                  )}
                  {step.number === 5 && (
                    <svg viewBox="0 0 160 130">
                      <rect x="28" y="20" width="104" height="92" rx="5" fill="#fff" stroke="#315f91" strokeWidth="5" />
                      <text x="80" y="48" textAnchor="middle" fill="#315f91" fontSize="20" fontWeight="800">PAAR</text>
                      <path d="M45 64h70M45 78h52M45 92h62" stroke="#91aeca" strokeWidth="6" />
                      <circle cx="122" cy="100" r="22" fill="#08733c" stroke="#fff" strokeWidth="5" />
                      <path d="m112 100 7 7 14-16" fill="none" stroke="#fff" strokeWidth="5" />
                    </svg>
                  )}
                  {step.number === 6 && (
                    <svg viewBox="0 0 170 130">
                      <circle cx="85" cy="46" r="28" fill="#315f91" />
                      <path d="M59 46h52M85 18v56M65 30c12 8 28 8 40 0M65 62c12-8 28-8 40 0" fill="none" stroke="#fff" strokeWidth="3" />
                      <path d="M49 72h72l-9 36H58z" fill="#315f91" />
                      <rect x="70" y="86" width="30" height="22" rx="3" fill="#fff" />
                      <circle cx="135" cy="91" r="22" fill="#08733c" />
                      <path d="m125 91 7 7 14-16" fill="none" stroke="#fff" strokeWidth="5" />
                    </svg>
                  )}
                </div>

                <p className="pre-shipment-description">{step.description}</p>
                <div className="pre-shipment-matters">
                  <strong>Why it matters:</strong>
                  <span>{step.matters}</span>
                </div>
              </article>
            ))}
          </div>

          <div className="pre-shipment-outcome">
            <span aria-hidden="true">✓</span>
            <p>Accurate and complete documentation at every step keeps your shipment on track from origin to destination.</p>
          </div>
        </section>
      </main>
    );
  }

  if (slug === "freight-forwarding") {
    return (
      <main className="freight-page">
        <section className="freight-hero">
          <SiteHeader activePage="services" />

          <div className="freight-banner">
            <h1>Freight Forwarding</h1>
            <p>Sea and air freight, planned around your shipment</p>
          </div>

          <p className="freight-intro">
            Selecting of right set of shipping line and Port is equally important for success in
            Nigeria or any part of the world. Planning to avoid rush of Festive seasons, Congestions
            and disruptions across the globe is key for success.
          </p>

          <div className="freight-card-grid">
            <article className="freight-card">
              <Image
                alt="Airplane in flight representing air freight"
                className="freight-card-image"
                height={600}
                src="/service-assets/airplane.png"
                width={900}
              />
              <h2>Air Freight</h2>
            </article>
            <article className="freight-card">
              <Image
                alt="Cargo ship representing sea freight"
                className="freight-card-image"
                height={600}
                src="/service-assets/ship.png"
                width={900}
              />
              <h2>Sea Freight</h2>
            </article>
          </div>
        </section>
      </main>
    );
  }

  if (slug === "customs-and-compliance") {
    const complianceCards = [
      {
        title: "Customs Laws and Procedures",
        image: "/service-assets/audit1.png",
        alt: "Customs compliance review",
      },
      {
        title: "Documentation Requirements",
        image: "/service-assets/audit2.png",
        alt: "International trade documentation",
      },
      {
        title: "Shipment Compliance",
        image: "/service-assets/audit3.png",
        alt: "Shipment customs compliance",
      },
    ];

    return (
      <main className="freight-page">
        <section className="freight-hero">
          <SiteHeader activePage="services" />

          <div className="freight-banner">
            <h1>Customs and Compliance</h1>
            <p>Guidance through customs laws, procedures and documentation</p>
          </div>

          <p className="freight-intro">
            Customs compliance is one of the most important pillars of international trade. Whether a
            company imports goods into Nigeria, India, the USA, the UK, or any other country, it must
            follow the customs laws, procedures, documentation requirements and regulations of the
            destination country.
            <br />
            <br />
            We firmly believe that customs compliance is not a choice; it is a legal obligation. Our
            experienced team handles this very well for your shipments.
          </p>

          <div className="freight-card-grid compliance-card-grid">
            {complianceCards.map((card) => (
              <article className="freight-card" key={card.image}>
                <Image
                  alt={card.alt}
                  className="freight-card-image"
                  height={600}
                  src={card.image}
                  width={900}
                />
                <h2>{card.title}</h2>
              </article>
            ))}
          </div>
        </section>
      </main>
    );
  }

  if (slug === "delivery-from-ports") {
    const deliveryFeatures = [
      { title: "Safe Transportation", image: safeTransportationIcon, alt: "Safe transportation shield" },
      { title: "Reliable Fleet", image: reliableFleetIcon, alt: "Reliable delivery fleet" },
      { title: "Secure Cargo Handling", image: secureCargoIcon, alt: "Secure cargo handling" },
      { title: "Real-Time Tracking", image: realTimeTrackingIcon, alt: "Real-time shipment tracking" },
      { title: "On-Time Delivery", image: onTimeIcon, alt: "On-time delivery clock" },
    ];

    return (
      <main className="delivery-page">
        <section className="delivery-hero">
          <SiteHeader activePage="services" />

          <div className="delivery-hero-copy">
            <p className="delivery-eyebrow">Port to Destination</p>
            <h1>
              Delivery from Ports
              <span>(Safety and Reliability)</span>
            </h1>
          </div>

          <div className="delivery-visual" aria-label="Cargo ship and trucks delivering goods">
            <Image
              alt="Cargo ship at port with container trucks on the road"
              fill
              priority
              sizes="100vw"
              src={deliveryBaseImage}
            />
          </div>

          <div className="delivery-feature-strip" aria-label="Delivery service features">
            {deliveryFeatures.map((feature) => (
              <article className="delivery-feature" key={feature.title}>
                <Image
                  alt={feature.alt}
                  height={64}
                  src={feature.image}
                  width={64}
                />
                <h2>{feature.title}</h2>
              </article>
            ))}
          </div>

          <p className="delivery-tagline">
            Supply chains that keep business moving
          </p>
        </section>
      </main>
    );
  }

  if (slug === "exports") {
    const keyPorts = ["Apapa", "Tin can island", "Lekki deep sea port", "Onne"];

    return (
      <main className="exports-page">
        <div className="exports-background-frame">
          <Image
            alt=""
            className="exports-background"
            fill
            priority
            sizes="100vw"
            src={exportBackgroundImage}
          />
        </div>
        <div className="exports-content">
          <SiteHeader activePage="services" />
          <aside className="exports-ports-card" aria-labelledby="exports-ports-heading">
            <h1 id="exports-ports-heading">Nigeria&rsquo;s key ports</h1>
            <ul>
              {keyPorts.map((port) => (
                <li key={port}>{port}</li>
              ))}
            </ul>
          </aside>
        </div>
      </main>
    );
  }

  if (slug === "value-added-services") {
    const valueAddedServices = [
      {
        title: "ECOWAS\nApprovals",
        description: "Trade freely across West Africa",
        image: ecowasImage,
        alt: "ECOWAS emblem representing regional trade approvals",
      },
      {
        title: "Factory\nRegistrations",
        description: "Get your business compliant",
        image: factoryImage,
        alt: "Factory representing factory registration",
      },
      {
        title: "CKD\nApprovals",
        description: "Support for CKD operations",
        image: ckdImage,
        alt: "Car undergoing CKD assembly and inspection",
      },
      {
        title: "BIPC",
        description: "Smooth business registration process",
        image: bipcImage,
        alt: "Business Information Processing Centre emblem",
      },
      {
        title: "AEO\nCertifications",
        description: "Trusted global trade partner",
        image: aeoImage,
        alt: "AEO global trade certification emblem",
      },
    ];

    return (
      <main className="value-services-page">
        <section className="value-services-hero">
          <SiteHeader activePage="services" />

          <div className="value-services-heading">
            <p className="value-services-eyebrow">Beyond logistics</p>
            <h1>Value Added Services</h1>
            <p>Your Complete Trade Support Partner</p>
          </div>

          <div className="value-services-grid">
            {valueAddedServices.map((service) => (
              <article className="value-service-card" key={service.title}>
                {service.image ? (
                  <Image
                    alt={service.alt}
                    className="value-service-image"
                    height={180}
                    src={service.image}
                    width={240}
                  />
                ) : (
                  <span className="value-service-icon" aria-hidden="true">
                    <svg viewBox="0 0 64 64">
                      <path d="M8 40V26h29v14M37 31h11l8 9v9H8v-9M15 49a5 5 0 1 0 10 0m18 0a5 5 0 1 0 10 0" />
                      <path d="M15 26l5-10h18v10M27 16v10m-9 7h8m6 0h8" />
                    </svg>
                  </span>
                )}
                <h2>
                  {service.title.split("\n").map((line) => (
                    <span key={line}>{line}</span>
                  ))}
                </h2>
                <p>{service.description}</p>
              </article>
            ))}
          </div>

          <div className="value-services-visual">
            <Image
              alt="Cargo ship, truck, and Nigeria flag representing compliant, reliable, globally connected trade"
              className="value-services-bottom-image"
              fill
              sizes="100vw"
              src={valueServicesBottomImage}
            />
          </div>
        </section>
      </main>
    );
  }

  return (
    <main className="site-shell">
      <section className="hero">
        <SiteHeader activePage="services" />
      </section>
    </main>
  );
}
