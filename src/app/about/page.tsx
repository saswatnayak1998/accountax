import Container from "@/components/Container";

export default function AboutPage() {
  return (
    <main>
      <Container className="py-12">
        <h1 className="text-3xl font-semibold tracking-tight text-gray-900">About</h1>
        <p className="mt-4 max-w-3xl text-gray-700">
          At AccounTax Service, we’re committed to earning your trust with clear communication,
          meticulous work, and dependable results. Our team brings years of experience serving
          individuals and small businesses throughout San Francisco, CA.
        </p>
        <p className="mt-4 max-w-3xl text-gray-700">
          We believe in proactive planning, responsive support, and secure technology that keeps your
          data protected. Whether you need a one-time tax return or an ongoing accounting partner,
          we’re here to help.
        </p>
      </Container>
    </main>
  );
} 