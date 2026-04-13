"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Phone } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { Logo } from "./logo";
import { ButtonLink } from "@/components/ui/button";
import { clinic } from "@/lib/clinic";
import { cn } from "@/lib/utils";

const nav = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/gallery", label: "Gallery" },
  { href: "/testimonials", label: "Reviews" },
  { href: "/contact", label: "Contact" },
];

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all duration-500",
          scrolled
            ? "bg-[color:var(--color-cream)]/92 backdrop-blur-md shadow-[var(--shadow-soft)] border-b border-[color:var(--color-stone-dark)]"
            : "bg-transparent"
        )}
      >
        <div className="container-tight container-px flex h-16 md:h-20 items-center justify-between">
          <Logo />
          <nav className="hidden lg:flex items-center gap-8">
            {nav.map((item) => {
              const active = pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href));
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "text-sm font-medium link-underline transition-colors",
                    active
                      ? "text-[color:var(--color-primary-500)]"
                      : "text-[color:var(--color-charcoal)] hover:text-[color:var(--color-primary-500)]"
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
          <div className="hidden lg:flex items-center gap-3">
            <a
              href={`tel:${clinic.phone.replace(/\s/g, "")}`}
              className="flex items-center gap-2 text-sm font-medium text-[color:var(--color-charcoal)] hover:text-[color:var(--color-primary-500)]"
            >
              <Phone className="h-4 w-4" /> {clinic.phone}
            </a>
            <ButtonLink href="/contact" variant="primary" size="sm">
              Book Consultation
            </ButtonLink>
          </div>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="lg:hidden inline-flex h-11 w-11 items-center justify-center rounded-full text-[color:var(--color-charcoal)] hover:bg-[color:var(--color-stone)]"
            aria-label={open ? "Close menu" : "Open menu"}
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </header>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 lg:hidden"
          >
            <div className="absolute inset-0 bg-[color:var(--color-cream)]" />
            <motion.div
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -20, opacity: 0 }}
              transition={{ duration: 0.4, delay: 0.1 }}
              className="relative flex h-full flex-col pt-24 container-px"
            >
              <nav className="flex flex-col gap-6 border-t border-[color:var(--color-stone-dark)] pt-8">
                {nav.map((item, i) => (
                  <motion.div
                    key={item.href}
                    initial={{ x: -20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: 0.15 + i * 0.05 }}
                  >
                    <Link
                      href={item.href}
                      className="font-serif text-3xl text-[color:var(--color-charcoal)] hover:text-[color:var(--color-primary-500)]"
                    >
                      {item.label}
                    </Link>
                  </motion.div>
                ))}
              </nav>
              <div className="mt-auto pb-10 pt-10 flex flex-col gap-4">
                <ButtonLink href="/contact" variant="primary" size="lg" className="w-full">
                  Book Consultation
                </ButtonLink>
                <a
                  href={`tel:${clinic.phone.replace(/\s/g, "")}`}
                  className="flex items-center justify-center gap-2 text-sm font-medium text-[color:var(--color-charcoal)]"
                >
                  <Phone className="h-4 w-4" /> {clinic.phone}
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
