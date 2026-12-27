import type { Metadata } from "next";
import Link from "next/link";
import { enquiryUrl } from "../../lib/hotel-services";

export const metadata: Metadata = {
  title: "Airbnb Listing Setup Services in Nepal | Alok Das",
  description: "Independent Airbnb listing assistance for homes, apartments and hospitality properties in Nepal. Single room NPR 5,000; 2–5 rooms NPR 3,000 per room. On-site or remote consultation.",
  alternates: { canonical: "/airbnb-listing-nepal" },
  openGraph: { title: "Airbnb Listing Setup in Nepal | Alok Das", description: "Professional assistance with preparing and publishing your Airbnb listing.", url: "https://alokdas.com.np/airbnb-listing-nepal", type: "website", images: ["/og.png"] },
  twitter: { card: "summary_large_image", title: "Airbnb Listing Setup in Nepal | Alok Das", description: "Independent listing assistance, transparent pricing and practical handover.", images: ["/og.png"] },
};

const faqs = [
  ["Who can help me list my property on Airbnb in Nepal?", "Alok Das is an independent hospitality and digital growth consultant offering Airbnb listing setup assistance for property owners in Nepal, remotely or through agreed property visits."],
  ["How much does Airbnb listing assistance cost?", "The professional setup fee is NPR 5,000 for one room, NPR 3,000 per room for two to five rooms, and a custom quotation for more than five rooms. Visit costs and additional services are confirmed in writing."],
  ["Can I list my home or apartment?", "We can review your accommodation and help prepare a listing if it meets applicable platform requirements and local rules. You remain responsible for any permissions, registrations and taxes."],
  ["Can you help if I live outside Nepal?", "Remote consultation is available for owners of properties in Nepal. Account eligibility, identity, property permissions and payout requirements need to be checked for your circumstances."],
  ["Can you guarantee verification or bookings?", "No. Airbnb controls verification and listing approval. Bookings depend on demand, rates, availability, reviews and other factors."],
  ["Will I own my Airbnb account?", "Yes. The account stays under your control. You complete identity and payout steps yourself and use authorized access where available."],
  ["Are photography and property visits included?", "The scope, visit expenses and any photography requirements are agreed in your written quotation before work begins."],
];

export default function AirbnbListingPage() {
  const contact = enquiryUrl("Airbnb listing setup in Nepal");
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org", "@type": "Service",
        "@id": "https://alokdas.com.np/airbnb-listing-nepal#service",
        name: "Airbnb listing setup assistance in Nepal",
        url: "https://alokdas.com.np/airbnb-listing-nepal",
        areaServed: { "@type": "Country", name: "Nepal" },
        provider: { "@id": "https://alokdas.com.np/#alok-das" },
        offers: { "@type": "Offer", priceCurrency: "NPR", price: 5000, description: "Single-room professional setup fee; additional services quoted separately." },
      }) }} />
      <section className="hotel-page-hero">
        <div><p className="eyebrow">Independent Airbnb listing assistance · Nepal</p>
          <h1>Get your property listed on Airbnb.</h1>
          <p>Work directly with Alok Das to prepare your listing, configure property information and understand the hosting process. On-site visits by arrangement and remote consultation across Nepal.</p>
          <div className="hero-actions"><a className="button button-primary" href={contact}>Discuss your property ↗</a><a className="button button-secondary" href="#pricing">View prices</a></div>
          <div className="hero-terms"><span>15+ years of industry experience</span><span>Nepali or English</span></div>
        </div>
        <aside className="hotel-audit-card"><span>First-time hosts</span><h2>Start with a clear plan.</h2><p>Homes, apartments, homestays and small accommodation properties. Get a written scope before work starts.</p><a className="button button-light" href={contact}>Free 5-minute discovery call ↗</a></aside>
      </section>
      <section className="section services-section hotel-services"><div className="services-intro"><p className="kicker">What we can help with</p><h2>From preparation to handover.</h2></div>
        <div className="capability-list">
          <article><span>01</span><h3>Property readiness</h3><p>Review your room information, amenities, photographs, access and guest requirements.</p></article>
          <article><span>02</span><h3>Listing creation</h3><p>Prepare descriptions, room details, client-provided images, availability, rates and policies within the agreed scope.</p></article>
          <article><span>03</span><h3>Verification guidance</h3><p>Help you understand the required account and listing steps. You complete sensitive identity and payment information directly with Airbnb.</p></article>
          <article><span>04</span><h3>Practical handover</h3><p>Learn how to maintain your listing, check reservations and manage guest communication.</p></article>
        </div>
      </section>
      <section className="section services-section" id="pricing"><div className="section-heading"><div><p className="kicker">Airbnb-only setup fees</p><h2>Transparent professional pricing.</h2></div><p>Separate from multi-platform OTA packages. Travel, photography and additional work are confirmed in your quotation.</p></div>
        <div className="capability-list"><article><span>01</span><h3>NPR 5,000</h3><p>Single room.</p></article><article><span>02</span><h3>NPR 3,000 per room</h3><p>Two to five rooms.</p></article><article><span>03</span><h3>Custom bulk quotation</h3><p>More than five rooms.</p></article></div>
        <div className="hero-actions"><a className="button button-primary" href={contact}>Request your quotation ↗</a><Link className="button button-secondary" href="/hotel-growth">Multi-platform OTA services</Link></div>
      </section>
      <section className="section faq-section"><div className="section-heading"><div><p className="kicker">Airbnb setup questions</p><h2>What property owners need to know.</h2></div></div><div className="faq-list">{faqs.map(([q,a]) => <article key={q}><h3>{q}</h3><p>{a}</p></article>)}</div></section>
      <section className="final-cta"><div><h2>Ready to discuss your property?</h2><p>Independent professional assistance; not affiliated with Airbnb. Platform fees, verification and booking outcomes are separate from the consulting fee.</p></div><div className="cta-actions"><a className="button button-light" href={contact}>Contact Alok ↗</a><Link href="/#about">About Alok Das</Link><Link href="/privacy">Privacy</Link></div></section>
    </main>
  );
}
