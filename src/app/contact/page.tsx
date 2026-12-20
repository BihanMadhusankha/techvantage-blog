import { constructMetadata } from "@/lib/seo";
import { ContactForm } from "@/components/contact/ContactForm";

export const metadata = constructMetadata({
  title: "Contact Us",
  description:
    "Get in touch with the TechVantage editorial team for feedback, corrections, technical discussions, and partnership inquiries.",
  path: "/contact/",
});

export default function ContactPage() {
  return (
    <div className="container mx-auto px-4 py-24 max-w-5xl">
      <div className="grid lg:grid-cols-2 gap-16">
        <div className="space-y-8">
          <header className="space-y-4">
            <h1 className="text-4xl md:text-5xl font-bold tracking-tighter">
              Get in <span className="text-blue-600">Touch</span>
            </h1>
            <p className="text-xl text-neutral-600 dark:text-neutral-400">
              Have a tech question, correction request, or editorial inquiry? Reach out directly to the TechVantage team.
            </p>
          </header>

          <div className="space-y-6">
            <a
              href="mailto:techvantage@techvantage.blog"
              className="flex items-center gap-4 group"
            >
              <div className="w-12 h-12 rounded-2xl bg-blue-50 dark:bg-blue-900/20 flex items-center justify-center text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-all">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect width="20" height="16" x="2" y="4" rx="2" />
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                </svg>
              </div>
              <div>
                <p className="text-sm text-neutral-500 uppercase tracking-widest font-bold">Editorial Email</p>
                <p className="text-lg font-medium group-hover:text-blue-600 transition-colors">
                  techvantage@techvantage.blog
                </p>
              </div>
            </a>

            <div className="p-6 rounded-2xl bg-neutral-50 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 space-y-2 text-sm text-neutral-600 dark:text-neutral-400">
              <p className="font-bold text-neutral-900 dark:text-white">Response Window</p>
              <p>
                We review reader questions, factual corrections, and press tips regularly and aim to reply within 1–3 business days.
              </p>
            </div>
          </div>
        </div>

        <ContactForm />
      </div>
    </div>
  );
}
