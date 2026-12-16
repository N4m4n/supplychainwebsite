"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import globeImage from "../assets/globe_image.png";

const serviceItems = [
  { label: "Regulatory Affairs", href: "/services/regulatory-affairs" },
  { label: "Pre-Shipment Process", href: "/services/pre-shipment-process" },
  { label: "Freight Forwarding (sea and air)", href: "/services/freight-forwarding" },
  { label: "Customs and Compliance", href: "/services/customs-and-compliance" },
  { label: "Delivery from Ports", href: "/services/delivery-from-ports" },
  { label: "Exports", href: "/services/exports" },
  { label: "Value Added Services", href: "/services/value-added-services" },
];

type SitePage = "home" | "services" | "about" | "contact";

export function SiteHeader({ activePage = "home" }: { activePage?: SitePage }) {
  const pathname = usePathname();
  const servicesMenuRef = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    if (servicesMenuRef.current) {
      servicesMenuRef.current.open = false;
    }
  }, [pathname]);

  function closeServicesMenu() {
    if (servicesMenuRef.current) {
      servicesMenuRef.current.open = false;
    }
  }

  return (
    <header className="site-header">
      <div className="brand">
        <Image
          alt=""
          className="brand-globe"
          priority
          sizes="(max-width: 760px) 72px, 92px"
          src={globeImage}
        />
        <span className="brand-copy">
          <span className="brand-name">OTITO GLOBAL</span>
          <span className="brand-description">LOGISTICS &amp; ADVISORY LLP</span>
          <span className="brand-motto">Trade&nbsp; • &nbsp;Transport&nbsp; • &nbsp;Grow</span>
        </span>
      </div>
      <nav className="primary-navigation" aria-label="Main navigation">
        <Link
          className={`nav-link${activePage === "home" ? " nav-current" : ""}`}
          href="/"
          aria-current={activePage === "home" ? "page" : undefined}
          onClick={closeServicesMenu}
        >
          Home
        </Link>
        <details className="nav-dropdown" ref={servicesMenuRef}>
          <summary
            aria-current={activePage === "services" ? "page" : undefined}
            className={`nav-link nav-dropdown-trigger${activePage === "services" ? " nav-current" : ""}`}
          >
            Our Services
            <svg aria-hidden="true" viewBox="0 0 12 12">
              <path d="m2 4 4 4 4-4" />
            </svg>
          </summary>
          <div className="nav-dropdown-menu">
            {serviceItems.map((service) => (
              <Link key={service.href} href={service.href} onClick={closeServicesMenu}>
                {service.label}
              </Link>
            ))}
          </div>
        </details>
        <Link
          className={`nav-link${activePage === "about" ? " nav-current" : ""}`}
          href="/about"
          aria-current={activePage === "about" ? "page" : undefined}
          onClick={closeServicesMenu}
        >
          About Us
        </Link>
        <Link
          className={`nav-link${activePage === "contact" ? " nav-current" : ""}`}
          href="/contact"
          aria-current={activePage === "contact" ? "page" : undefined}
          onClick={closeServicesMenu}
        >
          Contact Us
        </Link>
      </nav>
    </header>
  );
}
