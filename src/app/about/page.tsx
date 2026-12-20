import Image from "next/image";
import Link from "next/link";
import { constructMetadata } from "@/lib/seo";

export const metadata = constructMetadata({
  title: "About Us",
  description:
    "Learn about TechVantage, our mission to provide deep-dive technical analysis, editorial standards, and the team behind reliable insights on AI, hardware, and software.",
  path: "/about/",
});

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white dark:bg-neutral-950 text-neutral-900 dark:text-neutral-100 selection:bg-blue-200 dark:selection:bg-blue-900">
      <section className="container mx-auto px-4 py-16 md:py-24 max-w-5xl">
        <header className="mb-16 md:mb-24 text-center md:text-left">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6 leading-tight">
            About TechVantage: <br className="hidden md:block" />
            <span className="text-blue-600 dark:text-blue-500">
              Bridging the Gap Between Innovation and Insight
            </span>
          </h1>
          <p className="text-xl md:text-2xl text-neutral-600 dark:text-neutral-400 font-light max-w-3xl leading-relaxed">
            Our mission is to provide clear, fact-checked technical analysis on artificial intelligence, breakthrough hardware, and the evolving digital economy for a global audience.
          </p>
        </header>

        {/* Founder Profile / Authority Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-24">
          <div className="lg:col-span-5 w-full max-w-md mx-auto lg:mx-0">
            <div className="rounded-3xl bg-neutral-900 text-white p-8 shadow-2xl border border-neutral-800 space-y-6">
              <div className="relative aspect-square w-40 mx-auto overflow-hidden rounded-2xl ring-2 ring-blue-500/40 shadow-lg">
                <Image
                  src="/logo.png"
                  alt="TechVantage Editorial Crest"
                  fill
                  priority
                  sizes="160px"
                  className="object-cover"
                />
              </div>
              <div className="text-center space-y-2">
                <p className="text-xs font-bold uppercase tracking-widest text-blue-400">
                  Founder &amp; Editor-in-Chief
                </p>
                <h2 className="text-2xl font-bold tracking-tight">Bihan Madhusankha</h2>
                <p className="text-sm text-neutral-400">
                  BIT Undergraduate, University of Moratuwa
                </p>
              </div>
              <div className="grid grid-cols-2 gap-3 pt-4 border-t border-neutral-800 text-center">
                <div className="rounded-xl bg-neutral-800/60 p-3">
                  <div className="text-xs uppercase tracking-wider text-neutral-400">Focus</div>
                  <div className="text-sm font-semibold text-white mt-1">AI &amp; Hardware</div>
                </div>
                <div className="rounded-xl bg-neutral-800/60 p-3">
                  <div className="text-xs uppercase tracking-wider text-neutral-400">Standard</div>
                  <div className="text-sm font-semibold text-white mt-1">Fact-Checked</div>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <h2 className="text-3xl font-bold tracking-tight">Why Trust TechVantage?</h2>
            <div className="w-12 h-1 bg-blue-600 rounded-full" />
            <p className="text-lg text-neutral-600 dark:text-neutral-300 leading-relaxed">
              Authored and directed by <strong>Bihan Madhusankha</strong>, TechVantage is built on a foundation of rigorous academic study and practical technical research. Pursuing a Bachelor of Information Technology (BIT) at the <strong>University of Moratuwa</strong>, Bihan brings an engineering-first mindset to technology journalism.
            </p>
            <p className="text-lg text-neutral-600 dark:text-neutral-300 leading-relaxed">
              With a background spanning software development, data-driven sales, and market analysis, TechVantage examines not only how emerging technologies work under the hood, but also how they impact consumers, developers, and the broader tech economy.
            </p>
            <p className="text-lg text-neutral-600 dark:text-neutral-300 leading-relaxed">
              Every article we publish is researched against primary announcements, official documentation, benchmark reports, and verified industry reporting so readers get actionable, zero-fluff context instead of recycled press releases.
            </p>
          </div>
        </div>

        {/* What We Cover */}
        <section className="mb-20 p-8 md:p-12 bg-neutral-50 dark:bg-neutral-900 rounded-3xl border border-neutral-200 dark:border-neutral-800">
          <h2 className="text-3xl font-bold mb-10 text-center tracking-tight">What We Cover</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white dark:bg-neutral-950 p-6 rounded-2xl shadow-sm border border-neutral-100 dark:border-neutral-800 hover:border-blue-500/30 transition-colors">
              <h3 className="text-xl font-bold text-blue-600 dark:text-blue-400 mb-3">Artificial Intelligence</h3>
              <p className="text-neutral-600 dark:text-neutral-400">
                Actionable guides and critical analysis on frontier models, local LLMs, AI developer tools, and autonomous software workflows.
              </p>
            </div>
            <div className="bg-white dark:bg-neutral-950 p-6 rounded-2xl shadow-sm border border-neutral-100 dark:border-neutral-800 hover:border-blue-500/30 transition-colors">
              <h3 className="text-xl font-bold text-blue-600 dark:text-blue-400 mb-3">Hardware &amp; Devices</h3>
              <p className="text-neutral-600 dark:text-neutral-400">
                Detailed technical breakdowns of smartphones, cameras, gaming consoles, AI PC silicon, and next-generation consumer hardware.
              </p>
            </div>
            <div className="bg-white dark:bg-neutral-950 p-6 rounded-2xl shadow-sm border border-neutral-100 dark:border-neutral-800 hover:border-blue-500/30 transition-colors">
              <h3 className="text-xl font-bold text-blue-600 dark:text-blue-400 mb-3">Software &amp; Security</h3>
              <p className="text-neutral-600 dark:text-neutral-400">
                Coverage of major OS releases, platform privacy changes, cybersecurity advisories, and policy shifts affecting everyday users.
              </p>
            </div>
            <div className="bg-white dark:bg-neutral-950 p-6 rounded-2xl shadow-sm border border-neutral-100 dark:border-neutral-800 hover:border-blue-500/30 transition-colors">
              <h3 className="text-xl font-bold text-blue-600 dark:text-blue-400 mb-3">Practical Tutorials</h3>
              <p className="text-neutral-600 dark:text-neutral-400">
                Step-by-step setup guides and buying breakdowns designed to help readers configure tools safely and make informed decisions.
              </p>
            </div>
          </div>
        </section>

        {/* Editorial Standards & Advertising Disclosure */}
        <section className="mb-20">
          <div className="bg-blue-50 dark:bg-blue-900/10 p-8 md:p-12 rounded-3xl border border-blue-100 dark:border-blue-900/20 space-y-4">
            <h2 className="text-3xl font-bold tracking-tight">Editorial Independence &amp; Disclosure</h2>
            <p className="text-lg text-neutral-600 dark:text-neutral-300 leading-relaxed">
              We believe our readers deserve complete <strong>transparency</strong> and <strong>technical accuracy</strong>. When a story involves leaks, rumors, or early benchmarks, we clearly label the source and distinguish verified specifications from speculation. If an error is discovered, we promptly update and correct the article.
            </p>
            <p className="text-base text-neutral-600 dark:text-neutral-400 leading-relaxed">
              To keep TechVantage free to read, our website may display third-party advertisements (such as Google AdSense) and occasional clearly disclosed links to retail products. Advertising never influences our editorial verdicts, rankings, or coverage decisions.
            </p>
          </div>
        </section>

        {/* Contact/Connect */}
        <section className="text-center py-12 border-t border-neutral-200 dark:border-neutral-800">
          <h2 className="text-3xl font-bold mb-6 tracking-tight">Let&apos;s Connect</h2>
          <p className="text-lg text-neutral-500 dark:text-neutral-400 max-w-2xl mx-auto mb-8">
            Have a question, correction, news tip, or partnership inquiry? We welcome feedback from readers and industry professionals alike.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center px-8 py-4 text-base font-bold text-white bg-blue-600 rounded-full hover:bg-blue-700 transition-colors shadow-lg shadow-blue-600/20"
            >
              Reach Out to TechVantage
            </Link>
            <Link
              href="/blog"
              className="inline-flex items-center justify-center px-8 py-4 text-base font-bold text-neutral-900 dark:text-white bg-neutral-100 dark:bg-neutral-900 rounded-full hover:bg-neutral-200 dark:hover:bg-neutral-800 transition-colors border border-neutral-200 dark:border-neutral-800"
            >
              Browse All Articles
            </Link>
          </div>
        </section>
      </section>
    </div>
  );
}
