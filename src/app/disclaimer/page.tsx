import Container from "@/components/Container";

export default function DisclaimerPage() {
  return (
    <main>
      <Container className="py-12">
        <h1 className="text-3xl font-semibold tracking-tight text-gray-900">Disclaimer</h1>
        <p className="mt-4 max-w-3xl text-gray-700">
          Content on this site is for informational purposes only and does not constitute legal,
          tax, or accounting advice. Consult a professional about your specific situation.
        </p>
      </Container>
    </main>
  );
} 