import Link from "next/link";
import { constructMetadata } from "@/lib/seo";

export const metadata = constructMetadata({
  title: "Privacy Policy",
  description:
    "How TechVantage collects, uses, and safeguards visitor data, including analytics, cookies, and Google AdSense advertising disclosures.",
  path: "/privacy/",
});

export default function PrivacyPage() {
  return (
    <div className="container mx-auto px-4 py-24 max-w-4xl">
      <header className="border-b pb-8 mb-12">
        <h1 className="text-4xl md:text-5xl font-bold tracking-tighter mb-4 text-blue-600">
          Privacy Policy
        </h1>
        <p className="text-neutral-500">Last Updated: December 20, 2026</p>
      </header>

      <div className="prose dark:prose-invert lg:prose-lg max-w-none space-y-8">
        <section>
          <p>
            At <strong>TechVantage</strong>, accessible from{" "}
            <a href="https://www.techvantage.blog/" className="text-blue-600 hover:underline">
              https://www.techvantage.blog/
            </a>
            , one of our main priorities is the privacy of our visitors. This Privacy Policy explains what types of information are collected and recorded by TechVantage and how we use it.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold">Information We Collect</h2>
          <p>
            If you contact us directly via email, we may receive your name, email address, and the contents of your message so we can respond to your inquiry. We do not sell personal contact details to third parties.
          </p>
          <p>
            We also use standard web analytics (Google Analytics) to understand aggregate site traffic, popular articles, device types, and page load performance so we can improve our content and user experience.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold">Log Files</h2>
          <p>
            TechVantage follows a standard procedure of using server log files. The information collected includes IP addresses, browser type, Internet Service Provider (ISP), date/time stamp, referring/exit pages, and click counts. This data is used strictly for analyzing trends, administering the site, and diagnosing technical errors.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold">Cookies, Google AdSense &amp; Third-Party Advertising</h2>
          <p>
            Like most websites, TechVantage uses cookies to store visitor preferences (such as dark/light theme choice) and to support analytics and advertising.
          </p>
          <p>
            Third-party vendors, including <strong>Google</strong>, use cookies (such as the Google AdSense / DoubleClick cookie) to serve ads based on a user&apos;s prior visits to TechVantage or other websites on the internet. Google&apos;s use of advertising cookies enables it and its partners to serve ads to our visitors based on their browsing activity.
          </p>
          <ul>
            <li>
              Visitors may opt out of personalized advertising at any time by visiting{" "}
              <a
                href="https://adssettings.google.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 hover:underline"
              >
                Google Ads Settings
              </a>
              .
            </li>
            <li>
              You can review Google&apos;s advertising privacy practices at{" "}
              <a
                href="https://policies.google.com/technologies/ads"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 hover:underline"
              >
                https://policies.google.com/technologies/ads
              </a>
              .
            </li>
            <li>
              You can also opt out of third-party vendor personalized cookies via{" "}
              <a
                href="https://www.aboutads.info/choices/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 hover:underline"
              >
                aboutads.info
              </a>{" "}
              or disable cookies through your individual browser settings.
            </li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-bold">Third-Party Privacy Policies</h2>
          <p>
            TechVantage&apos;s Privacy Policy does not apply to other advertisers or external websites linked from our articles. We advise you to consult the respective Privacy Policies of third-party services for more detailed information about their practices and opt-out instructions.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold">GDPR Data Protection Rights (EEA &amp; UK Visitors)</h2>
          <p>Every user in the European Economic Area and the UK is entitled to the following rights:</p>
          <ul>
            <li><strong>The right to access</strong> – Request copies of your personal data.</li>
            <li><strong>The right to rectification</strong> – Request correction of inaccurate information.</li>
            <li><strong>The right to erasure</strong> – Request deletion of your personal data under applicable conditions.</li>
            <li><strong>The right to restrict or object to processing</strong> – Request limits on how your data is processed.</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-bold">CCPA / CPRA Privacy Rights (California Visitors)</h2>
          <p>Under the CCPA/CPRA, California consumers have the right to request disclosure of the categories and specific pieces of personal data collected, request deletion of personal data, and opt out of the sale or sharing of personal information.</p>
        </section>

        <section>
          <h2 className="text-2xl font-bold">Children&apos;s Information</h2>
          <p>
            TechVantage does not knowingly collect any Personally Identifiable Information from children under the age of 13. If you believe your child has provided such information on our website, please contact us immediately so we can promptly remove it from our records.
          </p>
        </section>

        <section className="bg-neutral-50 dark:bg-neutral-900 p-8 rounded-3xl border border-neutral-200 dark:border-neutral-800 space-y-3">
          <h2 className="text-2xl font-bold mt-0">Consent &amp; Contact</h2>
          <p className="mb-0">
            By using our website, you consent to our Privacy Policy and agree to our{" "}
            <Link href="/terms" className="text-blue-600 hover:underline">
              Terms of Service
            </Link>
            . For any privacy questions or data requests, email us at{" "}
            <a href="mailto:techvantage@techvantage.blog" className="text-blue-600 hover:underline font-semibold">
              techvantage@techvantage.blog
            </a>
            .
          </p>
        </section>
      </div>
    </div>
  );
}
