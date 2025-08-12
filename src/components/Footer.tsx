import Link from "next/link";
import Container from "@/components/Container";

export default function Footer() {
  return (
    <footer className="mt-24 border-t border-black/5 bg-[#f7f7f5]">
      <Container className="py-12">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          <div className="md:col-span-2">
            <h3 className="text-lg font-semibold text-[var(--brand-ink)]">AccounTax Service</h3>
            <p className="mt-2 text-sm text-gray-600">
              Trusted tax and accounting services for individuals and businesses in San Francisco, CA.
            </p>
            <p className="mt-3 text-sm text-[var(--brand-gray)]">
              123 Market St, San Francisco, CA 94105
            </p>
            <p className="text-sm text-[var(--brand-gray)]">(415) 555-1234</p>
            <p className="text-sm text-[var(--brand-gray)]">info@ekcotax.com</p>
          </div>
          <div>
            <h4 className="text-sm font-semibold">Company</h4>
            <ul className="mt-3 space-y-2 text-sm text-[var(--brand-gray)]">
              <li><Link href="/about" className="hover:text-[var(--brand-accent)]">About</Link></li>
              <li><Link href="/services" className="hover:text-[var(--brand-accent)]">Services</Link></li>
              <li><Link href="/contact" className="hover:text-[var(--brand-accent)]">Contact</Link></li>
              <li><Link href="/client-portal" className="hover:text-[var(--brand-accent)]">Client Portal</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-semibold">Resources</h4>
            <ul className="mt-3 space-y-2 text-sm text-[var(--brand-gray)]">
              <li><Link href="/guides" className="hover:text-[var(--brand-accent)]">Guides</Link></li>
              <li><Link href="/tax-center" className="hover:text-[var(--brand-accent)]">Tax Center</Link></li>
              <li><Link href="/newsletter" className="hover:text-[var(--brand-accent)]">Newsletter</Link></li>
              <li><Link href="/resources" className="hover:text-[var(--brand-accent)]">Links & Tools</Link></li>
            </ul>
          </div>
        </div>
        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-black/5 pt-6 text-sm text-[var(--brand-gray)] md:flex-row">
          <p>© {new Date().getFullYear()} AccounTax Service. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <Link href="/privacy" className="hover:text-[var(--brand-accent)]">Privacy Policy</Link>
            <Link href="/disclaimer" className="hover:text-[var(--brand-accent)]">Disclaimer</Link>
          </div>
        </div>
      </Container>
    </footer>
  );
} 