import Link from "next/link";
import Container from "@/components/Container";

export default function Home() {
  return (
    <main>
      <section className="relative overflow-hidden bg-gradient-to-b from-[#f5f6f2] to-white">
        <Container className="py-20 md:py-28">
          <div className="max-w-3xl">
            <h1 className="text-4xl font-semibold tracking-tight text-[var(--brand-ink)] md:text-5xl">
              Tax and Accounting you can trust.
            </h1>
            <p className="mt-5 text-lg text-[var(--brand-gray)]">
              From personal tax returns to small business bookkeeping and payroll, we provide
              clear guidance and dependable service so you can focus on what matters most.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center rounded-md bg-[var(--brand-accent)] px-5 py-3 text-white shadow-sm hover:brightness-95"
              >
                Schedule a Consultation
              </Link>
              <Link
                href="/services"
                className="inline-flex items-center justify-center rounded-md border border-black/10 px-5 py-3 text-[var(--brand-ink)] hover:bg-gray-50"
              >
                Explore Services
              </Link>
            </div>
            <p className="mt-6 text-sm text-[color:rgb(60,60,60)]">
              Serving individuals and businesses in San Francisco, CA.
            </p>
          </div>
        </Container>
      </section>

      <section>
        <Container className="py-16">
          <h2 className="text-2xl font-semibold tracking-tight text-[var(--brand-ink)]">How we help</h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                title: "Personal Tax Preparation",
                desc:
                  "Accurate, timely returns with proactive deductions and credits guidance.",
                href: "/services#personal-tax",
              },
              {
                title: "Business Tax & Planning",
                desc:
                  "Entity selection, quarterly estimates, and strategies to reduce tax liability.",
                href: "/services#business-tax",
              },
              {
                title: "Bookkeeping & Payroll",
                desc:
                  "Full-service bookkeeping and compliant payroll so your books stay clean.",
                href: "/services#accounting",
              },
              {
                title: "IRS Representation",
                desc:
                  "Audits, back taxes, liens and levies—experienced representation on your side.",
                href: "/services#tax-problems",
              },
              {
                title: "QuickBooks Support",
                desc:
                  "Setup, training, and ongoing support to get the most from QuickBooks.",
                href: "/services#quickbooks",
              },
              {
                title: "Planning & Advisory",
                desc:
                  "Forward-looking tax planning and cash flow analysis for better decisions.",
                href: "/services#planning",
              },
            ].map((card) => (
              <Link
                key={card.title}
                href={card.href}
                className="group rounded-lg border border-black/10 p-6 transition hover:border-[var(--brand-accent)]/30 hover:bg-[#f5f6f2]"
              >
                <h3 className="text-lg font-semibold text-[var(--brand-ink)] group-hover:text-[var(--brand-accent)]">
                  {card.title}
                </h3>
                <p className="mt-2 text-sm text-[color:rgb(60,60,60)]">{card.desc}</p>
                <span className="mt-4 inline-flex items-center text-sm font-medium text-[var(--brand-accent)]">
                  Learn more →
                </span>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-[#f7f7f5]">
        <Container className="py-16">
          <div className="grid gap-10 md:grid-cols-2 md:items-center">
            <div>
              <h2 className="text-2xl font-semibold tracking-tight text-[var(--brand-ink)]">
                A process built for clarity and confidence
              </h2>
              <ul className="mt-6 space-y-3 text-[var(--brand-gray)]">
                <li>• Discovery call to understand your needs</li>
                <li>• Secure document sharing via our client portal</li>
                <li>• Transparent pricing before we begin</li>
                <li>• Timely delivery and year-round support</li>
              </ul>
              <div className="mt-6">
                <Link href="/contact" className="text-[var(--brand-accent)] hover:underline">
                  Get started →
                </Link>
              </div>
            </div>
            <div className="rounded-xl border border-black/10 bg-white p-6 shadow-sm">
              <blockquote className="text-[var(--brand-ink)]/90">
                “Nothing strikes fear like an IRS letter. AccounTax helped me navigate an audit with
                professionalism and ease. Highly recommend.”
              </blockquote>
              <p className="mt-4 text-sm text-gray-600">— Small Business Owner, San Francisco</p>
            </div>
          </div>
        </Container>
      </section>

      <section>
        <Container className="py-16 text-center">
          <h2 className="text-2xl font-semibold tracking-tight text-[var(--brand-ink)]">
            Ready to feel confident about your taxes?
          </h2>
          <p className="mt-3 text-[var(--brand-gray)]">
            Contact us to schedule a consultation. We’ll listen first, then outline a clear plan.
          </p>
          <div className="mt-6">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-md bg-[var(--brand-accent)] px-5 py-3 text-white shadow-sm hover:brightness-95"
            >
              Contact Us
            </Link>
          </div>
        </Container>
      </section>
    </main>
  );
}
