import { stats } from "@/lib/clinic";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";

export function StatsSection() {
  return (
    <section className="relative py-16 md:py-20 bg-[color:var(--color-stone)]">
      <Container>
        <div className="grid gap-8 md:gap-12 md:grid-cols-4">
          {stats.map((stat, i) => (
            <Reveal key={stat.label} delay={i * 0.08}>
              <div className="text-center md:text-left">
                <p className="font-serif text-5xl md:text-6xl text-[color:var(--color-primary-500)] leading-none">
                  {stat.value}
                </p>
                <p className="mt-4 text-sm text-[color:var(--color-graphite)] leading-relaxed max-w-xs mx-auto md:mx-0">
                  {stat.label}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
