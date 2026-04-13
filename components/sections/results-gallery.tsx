import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Section } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { resultsItems, treatmentItems, type GalleryItem } from "@/data/gallery";

export function ResultsGallerySection() {
  // Mix portrait results + landscape treatments for a rich masonry feel
  const featured = [
    resultsItems[0],
    treatmentItems[0],
    resultsItems[1],
    treatmentItems[2],
    resultsItems[2],
    treatmentItems[5],
  ].filter(Boolean);

  return (
    <Section
      className="bg-[color:var(--color-cream)]"
      eyebrow="Real Results"
      heading="Transformations that speak for themselves"
      subheading="Thousands of patients. Thousands of stories. A selection of the work we are proudest of — every outcome delivered personally by Dr. Neeharika."
    >
      <div className="grid gap-4 md:gap-5 md:grid-cols-6 md:grid-rows-2">
        {/* Large card */}
        <Reveal className="md:col-span-2 md:row-span-2">
          <GalleryCard item={featured[0]} large />
        </Reveal>
        {/* Top row */}
        <Reveal className="md:col-span-2" delay={0.05}>
          <GalleryCard item={featured[1]} wide />
        </Reveal>
        <Reveal className="md:col-span-2" delay={0.1}>
          <GalleryCard item={featured[2]} />
        </Reveal>
        {/* Bottom row */}
        <Reveal className="md:col-span-2" delay={0.15}>
          <GalleryCard item={featured[3]} />
        </Reveal>
        <Reveal className="md:col-span-2" delay={0.2}>
          <GalleryCard item={featured[4]} wide />
        </Reveal>
      </div>

      <div className="mt-10 text-center">
        <Link
          href="/gallery"
          className="inline-flex items-center gap-2 text-sm font-medium text-[color:var(--color-primary-500)] link-underline"
        >
          Explore the full gallery
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </Section>
  );
}

function GalleryCard({
  item,
  large = false,
  wide = false,
}: {
  item: GalleryItem | undefined;
  large?: boolean;
  wide?: boolean;
}) {
  if (!item) return null;
  const aspect = large ? "aspect-[4/5]" : wide ? "aspect-[16/10]" : "aspect-[4/3]";
  return (
    <div className={`group relative h-full w-full overflow-hidden rounded-[var(--radius-xl)] bg-[color:var(--color-stone)] shadow-[var(--shadow-soft)] ${aspect}`}>
      <Image
        src={item.src}
        alt={item.alt}
        fill
        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 40vw, 33vw"
        className="object-cover transition-transform duration-700 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent opacity-80 group-hover:opacity-100 transition-opacity" />
      {item.caption && (
        <div className="absolute bottom-0 inset-x-0 p-5">
          <p className="text-xs uppercase tracking-[0.18em] text-[color:var(--color-gold-300)] mb-1">
            Dr. Neeharika Goyal
          </p>
          <p className="font-serif text-lg md:text-xl text-white leading-tight">
            {item.caption}
          </p>
        </div>
      )}
    </div>
  );
}
