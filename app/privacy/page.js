// app/privacy/page.js
// -----------------------------------------------------------------------------
// © 2026 Alaa Fayyad. All rights reserved.
// In-app privacy policy, reachable at /privacy and linked from the app footer.
// Keep this in sync with PRIVACY.md at the repo root.
// -----------------------------------------------------------------------------

import Link from "next/link";

const C = {
  bg: "#20251b", paper: "#f7f4ec", ink: "#23241f", inkSoft: "#7a7c70",
  line: "#e6e1d4", accent: "#d8552e",
};

export const metadata = {
  title: "Privacy · Fattoura",
  description: "How Fattoura handles your receipt photos and data.",
};

function A({ href, children }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" style={{ color: C.accent }}>
      {children}
    </a>
  );
}

export default function Privacy() {
  return (
    <div style={{ background: C.bg, minHeight: "100%", padding: "20px 12px", fontFamily: "system-ui, sans-serif" }}>
      <div style={{ maxWidth: 640, margin: "0 auto" }}>
        <Link href="/" style={{ color: C.paper, opacity: 0.6, fontSize: 13, textDecoration: "none" }}>
          ← Back to Fattoura
        </Link>

        <div style={{ background: C.paper, borderRadius: 14, padding: "22px 20px", marginTop: 14, color: C.ink, lineHeight: 1.6 }}>
          <h1 style={{ fontSize: 22, fontWeight: 800, marginBottom: 4 }}>Privacy Policy</h1>
          <div style={{ fontSize: 12, color: C.inkSoft, marginBottom: 18 }}>Last updated: 13 July 2026</div>

          <p style={{ marginBottom: 16 }}>
            <strong>Fattoura</strong> helps you split a restaurant bill by reading a photo of a receipt and
            dividing the items among people. This policy explains what happens to the data you provide.
          </p>

          <Section title="What the app does with your data">
            <p style={{ marginBottom: 10 }}>
              <strong>Receipt images.</strong> When you scan a receipt, the app resizes the photo in your
              browser and sends it to our server, which forwards it to the <strong>Google Gemini API</strong> so
              the items and totals can be read. The image is used only to extract the text on the receipt and
              is not stored by this app.
            </p>
            <p>
              <strong>Names and amounts you type.</strong> People's names, prices, tips, and payment amounts
              stay in your browser's memory only. They are <strong>never</strong> sent to our server or to
              Google, and are cleared as soon as you refresh or close the page.
            </p>
          </Section>

          <Section title="Where your data goes">
            <p>
              Receipt images are processed by <strong>Google's Gemini API</strong>. Google's handling of that
              data is governed by Google's own terms:{" "}
              <A href="https://policies.google.com/privacy">Google Privacy Policy</A> and{" "}
              <A href="https://ai.google.dev/gemini-api/terms">Gemini API terms</A>.
            </p>
          </Section>

          <Section title="What we store">
            <p>
              <strong>No database and no accounts.</strong> This app has no backend database. Receipt images are
              passed through to Google for processing and are not saved on our servers. The app sets no tracking
              cookies and has no login.
            </p>
          </Section>

          <Section title="Analytics">
            <p>
              The app uses <strong>Vercel Analytics</strong> to count page views and understand basic, aggregate
              usage. It does not use cookies or collect personally identifying information.{" "}
              <A href="https://vercel.com/docs/analytics/privacy-policy">Learn more</A>.
            </p>
          </Section>

          <Section title="Your choices">
            <p>
              Nothing you enter is persisted, so there is nothing to delete on our side — refreshing the page
              clears the current session. Avoid uploading receipts containing information you do not want
              processed by a third-party AI service.
            </p>
          </Section>

          <p style={{ fontSize: 12, color: C.inkSoft, marginTop: 20, paddingTop: 14, borderTop: `1px solid ${C.line}` }}>
            © 2026 <a href="https://alaafayyad.vercel.app/" style={{ color: "inherit", textDecoration: "underline" }}>Alaa Fayyad</a>. All rights reserved.
          </p>
        </div>
      </div>
    </div>
  );
}

function Section({ title, children }) {
  return (
    <div style={{ marginBottom: 18 }}>
      <h2 style={{ fontSize: 13, fontWeight: 700, textTransform: "uppercase", letterSpacing: 0.6, color: C.inkSoft, marginBottom: 8 }}>
        {title}
      </h2>
      {children}
    </div>
  );
}
