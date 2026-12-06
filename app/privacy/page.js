import Link from "next/link";

export const metadata = {
  title: "Privacy Policy | SMSA",
  description:
    "How SMSA handles your information when you start a free trial or run a content package with us — what we collect, why, and what we never do with it.",
};

export default function PrivacyPage() {
  return (
    <main>
      <section className="section">
        <div className="wrap">
          <p className="label section-head">
            <span>Legal</span>
          </p>
          <h1 className="section-title">Privacy Policy</h1>
          <div className="legal-doc">
            <p className="legal-updated">Last updated: December 6, 2026.</p>

            <h2>What we collect</h2>
            <p>
              SMSA is a done-for-you social media content service. To start a free trial or a paid
              package, the signup form asks for:
            </p>
            <ul>
              <li>Your business name and business type</li>
              <li>Your name</li>
              <li>Your WhatsApp number</li>
              <li>Your country, and what kind of content you want</li>
            </ul>
            <p>
              That is all. We do not ask for passwords to your social media accounts through this
              website, and we never ask for payment card details in the signup form.
            </p>

            <h2>How we use it</h2>
            <ul>
              <li>To contact you on WhatsApp about your trial, your content and your package.</li>
              <li>To plan and produce the videos, captions and posts you signed up for.</li>
              <li>To keep a record of your package — plan, dates and delivery status.</li>
            </ul>
            <p>
              We do not sell your details, we do not share them with advertisers, and we do not add
              you to third-party marketing lists.
            </p>

            <h2>Cookies</h2>
            <p>
              This website does not set advertising or tracking cookies for visitors. A strictly
              necessary session cookie is used only in the administration area to keep the site
              owner signed in. If advertising is introduced in future, this policy will be updated
              first to describe the cookies involved and how to opt out.
            </p>

            <h2>Where data lives</h2>
            <p>
              The site is hosted on Vercel. Signup details are kept in the service&apos;s own
              administration records so your package can be run and supported. Content we produce
              for you is posted to your own social media accounts as agreed with you.
            </p>

            <h2>Your choices</h2>
            <p>
              You can ask at any time — on the same WhatsApp number you signed up with — what
              details we hold about your business, to have them corrected, or to have them deleted.
              If your package has ended, we will delete your signup details on request.
            </p>

            <h2>Changes to this policy</h2>
            <p>
              If how we handle data changes, this page will be updated with a new date before the
              change takes effect. See also our <Link href="/terms">Terms of Service</Link>.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
