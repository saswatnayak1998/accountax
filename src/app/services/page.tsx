import Container from "@/components/Container";

export default function ServicesPage() {
  return (
    <main>
      <Container className="py-12">
        <h1 className="text-3xl font-semibold tracking-tight text-gray-900">Services</h1>
        <p className="mt-3 max-w-3xl text-gray-700">
          Comprehensive support for individuals and businesses—from tax preparation to bookkeeping,
          payroll, and IRS representation.
        </p>

        <section id="personal-tax" className="mt-10">
          <h2 className="text-2xl font-semibold">Personal Tax Services</h2>
          <ul className="mt-3 list-disc pl-6 text-gray-700">
            <li>Tax preparation for individuals and families</li>
            <li>Tax planning and estimated payments</li>
            <li>Online and printable tax organizer</li>
          </ul>
        </section>

        <section id="business-tax" className="mt-10">
          <h2 className="text-2xl font-semibold">Business Tax Services</h2>
          <ul className="mt-3 list-disc pl-6 text-gray-700">
            <li>Entity selection and tax filings</li>
            <li>Quarterly and annual compliance</li>
            <li>Strategic tax planning</li>
          </ul>
        </section>

        <section id="accounting" className="mt-10">
          <h2 className="text-2xl font-semibold">Accounting Services</h2>
          <ul className="mt-3 list-disc pl-6 text-gray-700">
            <li>Small business bookkeeping</li>
            <li>Payroll setup and processing</li>
            <li>Cash flow management and budgeting</li>
            <li>Financial statements and reviews</li>
          </ul>
        </section>

        <section id="tax-problems" className="mt-10">
          <h2 className="text-2xl font-semibold">Tax Problems & Representation</h2>
          <ul className="mt-3 list-disc pl-6 text-gray-700">
            <li>IRS audit representation</li>
            <li>Back taxes, liens, levies, and wage garnishments</li>
            <li>Offers in compromise and payment plans</li>
            <li>Innocent spouse relief</li>
          </ul>
        </section>

        <section id="quickbooks" className="mt-10">
          <h2 className="text-2xl font-semibold">QuickBooks Services</h2>
          <ul className="mt-3 list-disc pl-6 text-gray-700">
            <li>QuickBooks setup and cleanup</li>
            <li>Training and ongoing support</li>
            <li>Process optimization and integrations</li>
          </ul>
        </section>

        <section id="planning" className="mt-10">
          <h2 className="text-2xl font-semibold">Tax Planning & Advisory</h2>
          <ul className="mt-3 list-disc pl-6 text-gray-700">
            <li>Year-round planning and projections</li>
            <li>Retirement and entity strategy guidance</li>
            <li>Multi-state and local considerations</li>
          </ul>
        </section>
      </Container>
    </main>
  );
} 