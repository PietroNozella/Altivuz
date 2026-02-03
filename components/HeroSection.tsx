"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { Menu, X } from "lucide-react";

const navLinks = [
  { label: "Sobre a Altivuz", href: "#sobre" },
  { label: "Nossa plataforma", href: "#plataforma" },
  { label: "Planos", href: "#planos" },
];

function ArrowIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      <path
        d="M4 12L12 4M12 4H6M12 4V10"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function HeroSection() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <section className="relative min-h-[100dvh] overflow-hidden bg-white sm:min-h-screen">
      {/* Gradiente radial sutil no centro (atrás das elipses) */}
      <div
        className="pointer-events-none absolute inset-0 z-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_40%,rgba(59,130,246,0.06),transparent)]"
        aria-hidden
      />

      {/* Elipse esquerda — 1217×506, rotação anti-horária, maior parte fora à esquerda, centro vertical */}
      <div
        className="pointer-events-none absolute z-[1]"
        style={{
          width: "1217px",
          height: "506px",
          left: "-820px",
          top: "50%",
          transform: "translateY(-50%) rotate(-12deg)",
          background: "radial-gradient(ellipse 50% 50% at center, rgba(0, 71, 171, 0.38) 0%, rgba(0, 71, 171, 0.18) 50%, transparent 75%)",
          filter: "blur(60px)",
        }}
        aria-hidden
      />

      {/* Elipse direita — 1217×441, rotação horária, maior parte fora à direita, alta na seção */}
      <div
        className="pointer-events-none absolute z-[1]"
        style={{
          width: "1217px",
          height: "441px",
          right: "-820px",
          top: "12%",
          transform: "rotate(12deg)",
          background: "radial-gradient(ellipse 50% 50% at center, rgba(28, 86, 162, 0.38) 0%, rgba(28, 86, 162, 0.18) 50%, transparent 75%)",
          filter: "blur(70px)",
        }}
        aria-hidden
      />

      {/* Navbar fixa e transparente */}
      <header className="fixed left-0 right-0 top-0 z-50 border-b border-gray-100/80 bg-white/80 backdrop-blur-md">
        <nav className="mx-auto flex h-14 min-h-[44px] max-w-6xl items-center justify-between px-4 sm:h-16 sm:px-6 lg:px-8">
          {/* Logo */}
          <Link href="/" className="relative h-9 w-[120px] sm:h-10 sm:w-[140px]" onClick={closeMenu}>
            <Image
              src="/logo-altivuz.png"
              alt="Altivuz Investimentos"
              fill
              className="object-contain object-left"
              sizes="(max-width: 640px) 120px, 140px"
              priority
            />
          </Link>

          {/* Links centralizados — apenas desktop */}
          <ul className="absolute left-1/2 hidden -translate-x-1/2 gap-8 lg:flex">
            {navLinks.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-sm font-semibold text-[#5B5B5B] transition-colors hover:text-gray-900"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>

          {/* Desktop: botões. Mobile: hamburger */}
          <div className="flex items-center gap-2 sm:gap-3">
            <div className="hidden lg:flex lg:items-center lg:gap-3">
              <Link
                href="/login"
                className="rounded-[20px] bg-[#ECECEC] px-4 py-2.5 text-sm font-semibold text-gray-700 transition-colors hover:bg-gray-200"
              >
                Login
              </Link>
              <Link
                href="/assine"
                className="flex items-center gap-2 rounded-lg bg-[#1C56A2] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#164a8a]"
              >
                Assine Agora
                <ArrowIcon />
              </Link>
            </div>
            <button
              type="button"
              onClick={() => setMenuOpen((o) => !o)}
              className="flex h-10 w-10 items-center justify-center rounded-lg text-[#5B5B5B] hover:bg-gray-100 lg:hidden"
              aria-expanded={menuOpen}
              aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
            >
              {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </nav>

        {/* Overlay menu mobile */}
        <div
          className={`fixed inset-0 top-14 z-40 bg-white/95 backdrop-blur-lg transition-opacity duration-200 lg:hidden ${menuOpen ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"}`}
          aria-hidden={!menuOpen}
        >
          <div className="flex flex-col gap-1 px-4 py-6">
            {navLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={closeMenu}
                className="flex min-h-[44px] items-center rounded-xl px-4 py-3 text-base font-semibold text-[#5B5B5B] hover:bg-gray-100 hover:text-gray-900"
              >
                {item.label}
              </Link>
            ))}
            <div className="mt-4 flex flex-col gap-2 border-t border-gray-100 pt-4">
              <Link
                href="/login"
                onClick={closeMenu}
                className="flex min-h-[44px] items-center justify-center rounded-xl bg-[#ECECEC] px-4 py-3 text-sm font-semibold text-gray-700"
              >
                Login
              </Link>
              <Link
                href="/assine"
                onClick={closeMenu}
                className="flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#1C56A2] px-4 py-3 text-sm font-medium text-white"
              >
                Assine Agora
                <ArrowIcon />
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Content */}
      <div className="relative z-10 flex min-h-[calc(100dvh-3.5rem)] flex-col items-center justify-center px-4 pb-8 pt-20 text-center sm:min-h-screen sm:px-6 sm:pt-24">
        <h1 className="font-hanken max-w-3xl text-center text-2xl font-normal leading-tight tracking-tight text-gray-900 sm:text-4xl lg:text-5xl">
          Transforme seus <span className="font-bold text-[#1C56A2]">investimentos</span> com{" "}
          <span className="font-bold text-[#1C56A2]">análises</span> claras e responsáveis.
        </h1>
        <p className="mt-4 max-w-2xl text-base text-gray-600 sm:mt-6 sm:text-lg md:text-xl">
          Na Altivuz, conectamos você às melhores oportunidades de investimento
          com transparência e objetividade.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3 sm:mt-10 sm:gap-4">
          <Link
            href="#planos"
            className="inline-flex min-h-[44px] items-center rounded-lg bg-gray-900 px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-gray-800"
          >
            Conheça os planos
          </Link>
          <Link
            href="#contato"
            className="inline-flex min-h-[44px] items-center rounded-lg px-5 py-3 text-sm font-bold text-gray-700 transition-colors hover:text-gray-900 hover:underline"
          >
            Fale conosco
          </Link>
        </div>
      </div>
    </section>
  );
}
