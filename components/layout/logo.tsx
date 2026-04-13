import Link from "next/link";
import Image from "next/image";
import { clinic } from "@/lib/clinic";

export function Logo({ tone = "dark" }: { tone?: "dark" | "light" }) {
  return (
    <Link
      href="/"
      aria-label={clinic.name}
      className="group inline-flex items-center transition-opacity hover:opacity-85"
    >
      <span
        className={`relative block h-10 md:h-12 w-[110px] md:w-[140px] ${
          tone === "light" ? "brightness-0 invert" : ""
        }`}
      >
        <Image
          src="/images/brand/logo.webp"
          alt={clinic.name}
          fill
          priority
          sizes="140px"
          className="object-contain object-left"
        />
      </span>
    </Link>
  );
}
