import Image from "next/image";
import Link from "next/link";
import growingTogetherIcon from "../assets/growing-together-group.svg";
import globalReachIcon from "../assets/global-reach-ship.svg";
import globeImage from "../assets/globe_image.png";
import lagosImage from "../assets/lagos_vi.png";
import safeSecureIcon from "../assets/safe-secure-shield-check.svg";
import { TrustIcon } from "./trust-strip";

type FooterHighlightIcon = "handshake" | "ship" | "shield" | "group";

function FooterHighlight({
  icon,
  title,
  subtitle,
}: {
  icon: FooterHighlightIcon;
  title: string;
  subtitle: string;
}) {
  return (
    <div className="footer-highlight">
      <span className="footer-highlight-icon">
        {icon === "handshake" ? (
          <TrustIcon kind="handshake" />
        ) : (
          <Image
            alt=""
            height={56}
            src={
              icon === "ship"
                ? globalReachIcon
                : icon === "shield"
                  ? safeSecureIcon
                  : growingTogetherIcon
            }
            width={56}
          />
        )}
      </span>
      <span className="footer-highlight-copy">
        <strong>{title}</strong>
        <span>{subtitle}</span>
      </span>
    </div>
  );
}

export function SiteFooter({ showCta = true }: { showCta?: boolean }) {
  return (
    <footer className="site-footer">
      <div
        className={`footer-highlights${showCta ? "" : " footer-highlights-no-cta"}`}
      >
        <FooterHighlight icon="handshake" title="100%" subtitle="Client Focus" />
        <FooterHighlight icon="ship" title="Global" subtitle="Reach" />
        <FooterHighlight icon="shield" title="Safe & Secure" subtitle="Supply Chain" />
        <FooterHighlight icon="group" title="Growing" subtitle="Together" />
        {showCta && (
          <div className="footer-cta">
            <p>Let&rsquo;s Grow Together</p>
            <Link href="/contact">
              Contact Us Today
              <svg aria-hidden="true" fill="none" viewBox="0 0 20 20">
                <path d="M3 10h13m-5-5 5 5-5 5" />
              </svg>
            </Link>
          </div>
        )}
      </div>

      <div className="footer-main">
        <div className="footer-lagos">
          <Image
            alt="Lagos waterfront and skyline"
            fill
            sizes="(max-width: 760px) 100vw, 30vw"
            src={lagosImage}
          />
        </div>
        <div className="footer-brand">
          <Image alt="" className="footer-brand-globe" src={globeImage} />
          <span className="footer-brand-copy">
            <strong>OTITO GLOBAL</strong>
            <span>LOGISTICS &amp; ADVISORY LLP</span>
            <em>Trade <i>•</i> Transport <i>•</i> Grow</em>
          </span>
        </div>
        <div className="footer-contact">
          <a href="tel:+2348031234567">
            <svg aria-hidden="true" fill="none" viewBox="0 0 24 24">
              <path d="M7.1 3.8 4.7 5c-.8.4-1.2 1.3-1 2.2 1.5 6.1 6.3 10.9 12.4 12.4.9.2 1.8-.2 2.2-1l1.2-2.4-4.1-2-1.6 2c-2.6-1.2-4.7-3.3-5.9-5.9l2-1.6-1.8-3.9-1-.9Z" />
            </svg>
            <span>+234 803 123 4567</span>
          </a>
          <a href="mailto:info@otitoglobal.com">
            <svg aria-hidden="true" fill="none" viewBox="0 0 24 24">
              <path d="M3 6.5h18v11H3v-11Zm.5.5 8.5 6 8.5-6" />
            </svg>
            <span>info@otitoglobal.com</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
