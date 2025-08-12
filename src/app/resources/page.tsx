import Container from "@/components/Container";
import Link from "next/link";

export default function ResourcesPage() {
  return (
    <main>
      <Container className="py-12">
        <h1 className="text-3xl font-semibold tracking-tight text-gray-900">Resources</h1>
        <ul className="mt-4 list-disc pl-6 text-gray-700">
          <li>
            <Link href="https://www.irs.gov/" target="_blank" className="text-[var(--brand-accent)] hover:underline">
              Internal Revenue Service
            </Link>
          </li>
          <li>
            <Link href="https://www.sba.gov/" target="_blank" className="text-[var(--brand-accent)] hover:underline">
              U.S. Small Business Administration
            </Link>
          </li>
          <li>
            <Link href="https://www.ftb.ca.gov/" target="_blank" className="text-[var(--brand-accent)] hover:underline">
              California Franchise Tax Board
            </Link>
          </li>
        </ul>
      </Container>
    </main>
  );
} 