import Image from "next/image";
import { Container } from "@/components/ui/container";

const memberships = [
  { src: "/images/badges/iadvl.png", name: "IADVL", width: 120 },
  { src: "/images/badges/acsi.png", name: "ACSI", width: 120 },
  { src: "/images/badges/allergan.png", name: "Allergan Medical Institute", width: 140 },
];

export function TrustBar() {
  return (
    <section className="bg-white border-y border-[color:var(--color-stone-dark)] py-10">
      <Container>
        <div className="flex flex-col items-center gap-6 md:flex-row md:justify-between md:gap-10">
          <p className="text-xs uppercase tracking-[0.2em] text-[color:var(--color-graphite)] text-center md:text-left md:max-w-[200px]">
            Recognised &amp; trusted member of
          </p>
          <div className="flex flex-wrap items-center justify-center gap-8 md:gap-14">
            {memberships.map((m) => (
              <div
                key={m.name}
                className="relative transition-transform duration-300 hover:scale-105"
              >
                <Image
                  src={m.src}
                  alt={`${m.name} — professional membership`}
                  width={m.width}
                  height={60}
                  className="h-12 md:h-14 w-auto object-contain"
                />
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
