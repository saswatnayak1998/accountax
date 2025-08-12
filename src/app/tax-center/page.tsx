import Container from "@/components/Container";
import Link from "next/link";

export default function TaxCenterPage() {
  return (
    <main>
      <Container className="py-12">
        <h1 className="text-3xl font-semibold tracking-tight text-gray-900">Tax Center</h1>
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {[
            { label: "Track Your Refund", href: "https://www.irs.gov/refunds" },
            { label: "Tax Due Dates", href: "https://www.irs.gov/filing/individuals/when-to-file" },
            { label: "Tax Rates", href: "https://www.irs.gov/filing/federal-income-tax-rates-and-brackets" },
            { label: "IRS Forms & Publications", href: "https://www.irs.gov/forms-instructions" },
            { label: "Record Retention Guide", href: "https://www.irs.gov/businesses/small-businesses-self-employed/recordkeeping" },
            { label: "State Tax Forms", href: "https://www.taxadmin.org/state-tax-forms" },
          ].map((item) => (
            <Link
              key={item.label}
              href={item.href}
              target="_blank"
              className="rounded-lg border border-black/10 p-5 hover:bg-gray-50"
            >
              {item.label} →
            </Link>
          ))}
        </div>
      </Container>
    </main>
  );
} 