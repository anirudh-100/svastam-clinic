import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";

export default function NotFound() {
  return (
    <section className="pt-40 pb-24 min-h-[70vh] flex items-center bg-gradient-to-br from-[color:var(--color-primary-50)] via-[color:var(--color-cream)] to-[color:var(--color-rose-50)]">
      <Container>
        <div className="max-w-2xl text-center mx-auto">
          <p className="eyebrow mb-5 flex items-center justify-center gap-3">
            <span className="inline-block h-px w-10 bg-[color:var(--color-gold-500)]" />
            404
            <span className="inline-block h-px w-10 bg-[color:var(--color-gold-500)]" />
          </p>
          <h1 className="mb-6">Page not found</h1>
          <p className="text-lg text-[color:var(--color-graphite)] mb-10">
            The page you&apos;re looking for doesn&apos;t exist or has moved. Let us help you find your way.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <ButtonLink href="/" variant="primary" size="lg">
              Back to home
            </ButtonLink>
            <ButtonLink href="/contact" variant="outline" size="lg">
              Contact us
            </ButtonLink>
          </div>
        </div>
      </Container>
    </section>
  );
}
