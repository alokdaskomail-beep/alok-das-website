import type { Metadata } from "next";
import Link from "next/link";
import { enquiryUrl } from "../../lib/hotel-services";

export const metadata: Metadata = {
  title: "Graphic Design, Event Graphics & Signage in Nepal | Alok Das",
  description: "Custom graphic design for events, hospitality signage and business communication. Independent design consultation in Nepal.",
  alternates: { canonical: "/graphic-design" },
  openGraph: { title: "Creative Design & Signage | Alok Das", description: "Custom design for events, guest instructions and business communication.", url: "https://alokdas.com.np/graphic-design", type: "website", images: ["/og.png"] },
};
export default function GraphicDesignPage() {
  const contact = enquiryUrl("custom graphic design and signage");
  return <main>
    <section className="hotel-page-hero"><div><p className="eyebrow">Creative design & visual communication</p><h1>Design that communicates clearly.</h1><p>Custom graphic design for events, accommodation properties and businesses in Nepal. Work directly with Alok Das to define your brief, message and design requirements.</p><div className="hero-actions"><a className="button button-primary" href={contact}>Discuss your design brief ↗</a></div></div><aside className="hotel-audit-card"><span>Custom quotations</span><h2>Designed around your requirements.</h2><p>Scope, dimensions, deliverables and timing are agreed before work begins.</p></aside></section>
    <section className="section services-section hotel-services"><div className="services-intro"><p className="kicker">Design services</p><h2>For events and everyday communication.</h2></div><div className="capability-list">
      <article><span>01</span><h3>Event graphics</h3><p>Custom artwork for event announcements, banners and backdrops.</p></article>
      <article><span>02</span><h3>Instructional signage</h3><p>Clear guest instructions, directional signs and property information.</p></article>
      <article><span>03</span><h3>Business communication</h3><p>Discuss your custom promotional and informational graphic requirements.</p></article>
    </div></section>
    <section className="section faq-section"><div className="section-heading"><h2>Before requesting a quote</h2></div><div className="faq-list"><article><h3>What should I provide?</h3><p>Share the intended audience, wording, dimensions, deadline and available brand assets.</p></article><article><h3>Is printing or installation included?</h3><p>Design deliverables and any printing or installation arrangements are confirmed separately in your quotation.</p></article></div></section>
    <section className="final-cta"><div><h2>Tell me what you need to communicate.</h2><p>Send your brief for a custom quotation.</p></div><div className="cta-actions"><a className="button button-light" href={contact}>Contact Alok ↗</a><Link href="/">Back to home</Link><Link href="/privacy">Privacy</Link></div></section>
  </main>;
}
