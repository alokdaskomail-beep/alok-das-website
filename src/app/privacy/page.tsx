export const metadata = {
  title: "Privacy & Analytics | Alok Das",
  alternates: { canonical: "/privacy" },
  openGraph: { title: "Privacy & Analytics | Alok Das", url: "https://alokdas.com.np/privacy", description: "Privacy information for website visitors and customer enquiries." },
  description:
    "How alokdas.com.np uses basic analytics, contact links and enquiry information.",
};

export default function PrivacyPage() {
  return (
    <main className="privacy-page">

      <section>
        <p className="kicker">Privacy & analytics</p>
        <h1>Simple, practical privacy information.</h1>
        <p>
          This website may use basic analytics to understand page visits,
          traffic sources and enquiry actions. The purpose is to improve the
          website and understand which pages are useful to visitors.
        </p>
        <p>
          If you contact Alok Das through WhatsApp, phone or email, the details
          you provide are used only to respond to your enquiry and discuss the
          work you requested.
        </p>
        <p>
          The Local Business Growth visibility-check form prepares a WhatsApp
          message in your browser. This website does not retain those form
          fields; information is shared only if you choose to send the message
          through WhatsApp.
        </p>
        <p>
          This website links to external services such as WhatsApp, Google Tag
          Manager and live client websites. Those services may process data
          according to their own privacy policies.
        </p>
        <p>
          For privacy questions, email{" "}
          <a href="mailto:alokdaskomail@gmail.com">alokdaskomail@gmail.com</a>.
        </p>
        <a className="button button-primary" href="/">
          Back to home
        </a>
      </section>
    </main>
  );
}
