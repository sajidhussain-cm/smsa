import Link from "next/link";

export const metadata = {
  title: "Terms of Service | SMSA",
  description:
    "The terms that apply to SMSA free trials and monthly social media content packages — what is included, how payment works, and what each side is responsible for.",
};

export default function TermsPage() {
  return (
    <main>
      <section className="section">
        <div className="wrap">
          <p className="label section-head">
            <span>Legal</span>
          </p>
          <h1 className="section-title">Terms of Service</h1>
          <div className="legal-doc">
            <p className="legal-updated">Last updated: December 6, 2026.</p>

            <h2>The service</h2>
            <p>
              SMSA produces daily social media content — videos, captions and posts — for businesses
              on a monthly package basis, and posts it for you as agreed. Package sizes and prices
              are the ones shown on this website at the time you sign up.
            </p>

            <h2>Free trial</h2>
            <p>
              Every new client gets the first 3 days free. No payment is taken for the trial. From
              day 4, content continues only on a paid package. You can stop at the end of the trial
              without owing anything.
            </p>

            <h2>Payment</h2>
            <p>
              Packages are paid monthly in advance, at the regional price shown for your country on
              this website. Work for a month begins once that month&apos;s payment is confirmed.
              Prices for existing clients are not changed mid-package; if prices change, they apply
              from the next renewal and you will be told in advance on WhatsApp.
            </p>

            <h2>What we need from you</h2>
            <ul>
              <li>Accurate business details and a WhatsApp number you actually read.</li>
              <li>Access or approvals needed to post to your accounts, as agreed when you sign up.</li>
              <li>Product photos, offers or information you want featured — content is made from what you provide and approve.</li>
            </ul>

            <h2>Content and ownership</h2>
            <p>
              Content produced for your business under a paid package is made for your business and
              posted to your accounts. You are responsible for the accuracy of claims about your
              own products, prices and offers that you ask us to feature.
            </p>

            <h2>Cancellation</h2>
            <p>
              You can cancel at any time on WhatsApp. Cancellation takes effect at the end of the
              current paid period; days already paid for are delivered as agreed. The free trial can
              be ended at any time with no charge.
            </p>

            <h2>Liability</h2>
            <p>
              We work to deliver every scheduled day of content. If we miss a day because of a
              problem on our side, that day is made up or credited. To the maximum extent permitted
              by law, we are not liable for indirect losses arising from use of the service.
            </p>

            <h2>Changes</h2>
            <p>
              We may update these terms as the service grows. The current version will always be on
              this page with its date. See also our <Link href="/privacy">Privacy Policy</Link>.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
