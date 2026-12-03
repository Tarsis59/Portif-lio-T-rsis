"use client";
import { cn } from "@/lib/utils";
import { AnimatePresence, motion } from "framer-motion";
import { Code2, Menu, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Button } from "../ui/button";

const navItems = [
  { name: "Sobre", href: "#criacao" },
  { name: "Habilidades", href: "#sobre" },
  { name: "Serviços", href: "#servicos" },
  { name: "Experiência", href: "#experiencia" },
  { name: "Casos", href: "#casos" },
  { name: "Projetos", href: "#projetos" },
  { name: "Certificados", href: "#certificados" },
  { name: "Contato", href: "#contato" },
];

export const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // Highlight the link of the section currently crossing the middle of the screen.
  const [active, setActive] = useState("");
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => e.isIntersecting && setActive(`#${e.target.id}`));
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    navItems.forEach((item) => {
      const el = document.querySelector(item.href);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!isMobileMenuOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setIsMobileMenuOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isMobileMenuOpen]);

  const menuVariants = {
    hidden: { opacity: 0, y: -20 },
    visible: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -20 },
  };

  return (
    <motion.header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",

        isScrolled
          ? "border-b border-border/50 bg-background/80 backdrop-blur-lg"
          : "bg-transparent"
      )}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
    >
      <div className="container mx-auto flex h-16 max-w-7xl items-center justify-between px-4">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <Code2 className="h-6 w-6 text-primary" />
          <span className="font-outfit text-xl font-bold text-foreground">
            TÁRSIS.DEV
          </span>
        </Link>

        {/* Navegação Desktop */}
        <nav aria-label="Seções" className="hidden items-center gap-4 whitespace-nowrap lg:flex xl:gap-6">
          {navItems.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              aria-current={active === item.href ? "location" : undefined}
              className={`rounded-md font-medium transition-colors hover:text-primary ${
                active === item.href ? "text-primary" : "text-foreground/80"
              }`}
            >
              {item.name}
            </Link>
          ))}
          <Button asChild>
            <Link href="#contato">Contrate-me</Link>
          </Button>
        </nav>

        {/* Botão do Menu Mobile */}
        <div className="lg:hidden">
          <Button
            variant="ghost"
            size="icon"
            aria-label={isMobileMenuOpen ? "Fechar menu" : "Abrir menu"}
            aria-expanded={isMobileMenuOpen}
            aria-controls="menu-mobile"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </Button>
        </div>
      </div>

      {/* Menu Mobile Dropdown */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            variants={menuVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            id="menu-mobile"
            className="absolute top-16 left-0 max-h-[calc(100dvh-4rem)] w-full overflow-y-auto border-b border-border bg-background/95 p-4 shadow-lg backdrop-blur-md lg:hidden"
          >
            <nav className="flex flex-col gap-4">
              {navItems.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`rounded-md px-4 py-2 text-lg font-medium transition-colors hover:bg-card hover:text-primary ${
                    active === item.href ? "text-primary" : "text-foreground/80"
                  }`}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {item.name}
                </Link>
              ))}
              <Button asChild className="w-full">
                <Link
                  href="#contato"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Contrate-me
                </Link>
              </Button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};
