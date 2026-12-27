import { hotelPackages, serviceTerms } from "../lib/hotel-services";

const termTitles = ["Initial consultation", "Payment terms", "Service timeline", "Property visits & travel", "Additional costs", "Ongoing support", "Account ownership & guarantees"];

export default function HotelServicePackages() {
  return (
    <>
      <div className="engagement-grid">
        {hotelPackages.map((pkg) => (
          <article className={pkg.featured ? "engagement-featured" : ""} key={pkg.name}>
            <p>{pkg.eyebrow}</p>
            <h3>{pkg.name}</h3>
            <div className="package-price"><small>Package fee</small><strong>{pkg.price}</strong><span>{pkg.timeline}</span></div>
            <ul>{pkg.items.map((item) => <li key={item}>{item}</li>)}</ul>
            <a className="package-link" href={pkg.href}>{pkg.cta ?? "Ask about this package"} <span aria-hidden="true">↗</span></a>
          </article>
        ))}
      </div>
      <div className="service-terms" aria-label="Service scope and booking terms">
        <h3>Before we begin</h3>
        <p className="terms-intro">Clear terms, no surprises. Select a topic for details.</p>
        <div className="terms-accordion">{serviceTerms.map((note, index) => <details key={note}><summary>{termTitles[index] ?? "Service terms"}</summary><p>{note}</p></details>)}</div>
      </div>
    </>
  );
}
