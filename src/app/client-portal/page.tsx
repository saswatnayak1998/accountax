import Container from "@/components/Container";

export default function ClientPortalPage() {
  return (
    <main>
      <Container className="py-12">
        <h1 className="text-3xl font-semibold tracking-tight text-gray-900">Client Portal</h1>
        <p className="mt-3 max-w-3xl text-gray-700">
          Secure document exchange and messaging. If you already have an account, please use the
          link provided by our office. Portal access for new clients will be shared upon onboarding.
        </p>
      </Container>
    </main>
  );
} 