import { cn } from "@/lib/utils";
import type { HTMLAttributes } from "react";

export function Container({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("container-tight container-px", className)} {...props} />;
}

export function Section({
  className,
  eyebrow,
  heading,
  subheading,
  children,
  ...props
}: HTMLAttributes<HTMLElement> & {
  eyebrow?: string;
  heading?: string;
  subheading?: string;
}) {
  return (
    <section className={cn("section-y", className)} {...props}>
      <Container>
        {(eyebrow || heading || subheading) && (
          <div className="max-w-2xl mb-12">
            {eyebrow && (
              <p className="eyebrow mb-4 flex items-center gap-3">
                <span className="gold-line" /> {eyebrow}
              </p>
            )}
            {heading && <h2 className="mb-4">{heading}</h2>}
            {subheading && (
              <p className="text-[color:var(--color-graphite)] text-lg">{subheading}</p>
            )}
          </div>
        )}
        {children}
      </Container>
    </section>
  );
}
