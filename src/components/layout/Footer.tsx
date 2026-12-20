import Link from 'next/link';

export function Footer() {
  return (
    <footer className="w-full border-t bg-background py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">

          {/* Brand column */}
          <div className="col-span-1 md:col-span-2">
            <Link href="/" className="text-xl font-bold tracking-tighter mb-4 inline-block">
              TECH<span className="text-blue-600">VANTAGE</span>
            </Link>
            <p className="text-sm text-neutral-600 dark:text-neutral-400 max-w-xs">
              Independent, fact-checked guides, hardware reviews, and AI analysis for developers and tech enthusiasts.
            </p>
            <p className="text-sm text-neutral-600 dark:text-neutral-400 mt-4">
              Editorial Inquiries:{' '}
              <a
                href="mailto:techvantage@techvantage.blog"
                className="font-medium text-blue-600 dark:text-blue-400 hover:underline"
              >
                techvantage@techvantage.blog
              </a>
            </p>
          </div>

          {/* Categories column */}
          <div>
            <h3 className="font-semibold mb-4">Explore</h3>
            <ul className="space-y-2 text-sm text-neutral-600 dark:text-neutral-400">
              <li><Link href="/blog" className="hover:text-blue-600">All Articles</Link></li>
              <li><Link href="/category/ai" className="hover:text-blue-600">Artificial Intelligence</Link></li>
              <li><Link href="/category/hardware" className="hover:text-blue-600">Hardware</Link></li>
              <li><Link href="/category/software" className="hover:text-blue-600">Software</Link></li>
              <li><Link href="/category/tutorials" className="hover:text-blue-600">Tutorials &amp; Guides</Link></li>
            </ul>
          </div>

          {/* Support column */}
          <div>
            <h3 className="font-semibold mb-4">Editorial &amp; Legal</h3>
            <ul className="space-y-2 text-sm text-neutral-600 dark:text-neutral-400">
              <li><Link href="/about" className="hover:text-blue-600">About Us</Link></li>
              <li><Link href="/contact" className="hover:text-blue-600">Contact</Link></li>
              <li><Link href="/privacy" className="hover:text-blue-600">Privacy Policy</Link></li>
              <li><Link href="/terms" className="hover:text-blue-600">Terms of Service</Link></li>
            </ul>
          </div>

        </div>
        <div className="border-t mt-12 pt-8 text-center text-xs text-neutral-600 dark:text-neutral-400">
          <p>© {new Date().getFullYear()} TechVantage by Bihan Madhusankha. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
