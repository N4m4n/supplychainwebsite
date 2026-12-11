export function ContactSection() {
  return (
    <section className="contact-section" aria-label="Contact Otito Global">
      <div className="contact-intro">
        <p className="contact-eyebrow">
          Request an import consultation
          <span aria-hidden="true" />
        </p>
        <h1 className="contact-heading">
          Let&rsquo;s simplify
          <br />
          <em>your next import.</em>
        </h1>
        <p className="contact-description">
          We act as your inside partners and understand the requirements in
          detail. We do not just provide plain logistics; we provide full
          guidance on the best way to do the transaction right from product
          registration till safe delivery of goods to your warehouse. Our hands
          on experience and commercial background make us unique in the Nigeria
          Trade Ecosystem. Kindly advise us what services you need.
        </p>
      </div>

      <div className="contact-form-panel">
        <h2 className="contact-form-heading">Talk to Us</h2>
        <form className="contact-form">
          <div className="contact-fields">
            <div className="contact-field">
              <label htmlFor="contact-first-name">
                First Name <span aria-hidden="true">*</span>
              </label>
              <input
                autoComplete="given-name"
                id="contact-first-name"
                name="firstName"
                placeholder="First Name"
                required
              />
            </div>
            <div className="contact-field">
              <label htmlFor="contact-last-name">
                Last Name <span aria-hidden="true">*</span>
              </label>
              <input
                autoComplete="family-name"
                id="contact-last-name"
                name="lastName"
                placeholder="Last Name"
                required
              />
            </div>
            <div className="contact-field contact-field-wide">
              <label htmlFor="contact-email">
                Work Email <span aria-hidden="true">*</span>
              </label>
              <input
                autoComplete="email"
                id="contact-email"
                name="email"
                placeholder="work@company.com"
                required
                type="email"
              />
            </div>
            <div className="contact-field">
              <label htmlFor="contact-country-code">
                Country Code <span aria-hidden="true">*</span>
              </label>
              <input
                autoComplete="tel-country-code"
                id="contact-country-code"
                inputMode="tel"
                name="countryCode"
                placeholder="+234"
                required
                type="text"
              />
            </div>
            <div className="contact-field">
              <label htmlFor="contact-phone">
                Phone Number <span aria-hidden="true">*</span>
              </label>
              <input
                autoComplete="tel-national"
                id="contact-phone"
                inputMode="tel"
                name="phone"
                placeholder="123 456 7890"
                required
                type="tel"
              />
            </div>
            <div className="contact-field contact-field-wide">
              <label htmlFor="contact-company">
                Company Name <span aria-hidden="true">*</span>
              </label>
              <input
                autoComplete="organization"
                id="contact-company"
                name="company"
                placeholder="Your Company"
                required
              />
            </div>
          </div>

          <label className="contact-consent">
            <input name="terms" required type="checkbox" />
            <span>
              I agree to the <u>Terms of Service</u> and <u>Privacy Policy</u>
              <span aria-hidden="true"> *</span>
            </span>
          </label>
          <label className="contact-consent">
            <input name="marketingConsent" type="checkbox" />
            <span>
              I agree to receive logistics insights, service updates, and
              promotional communications from Otito Global. I understand that I
              can withdraw my consent at any time.
            </span>
          </label>

          <button className="contact-submit" type="button">
            Submit
          </button>
        </form>
      </div>
    </section>
  );
}
