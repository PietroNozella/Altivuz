import Link from "next/link";
import Image from "next/image";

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
  return (
    <section className="relative min-h-screen overflow-hidden bg-white">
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
        <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6 lg:px-8">
          {/* Logo */}
          <Link href="/" className="relative h-10 w-[140px]">
            <Image
              src="/logo-altivuz.png"
              alt="Altivuz Investimentos"
              fill
              className="object-contain object-left"
              sizes="140px"
              priority
            />
          </Link>

          {/* Links centralizados */}
          <ul className="absolute left-1/2 flex -translate-x-1/2 gap-8">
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

          {/* Botões à direita */}
          <div className="flex items-center gap-3">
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
        </nav>
      </header>

      {/* Hero Content */}
      <div className="relative z-10 flex min-h-screen flex-col items-center justify-center px-6 pt-24 text-center">
        <h1 className="font-hanken max-w-3xl text-center text-3xl font-normal leading-tight tracking-tight text-gray-900 sm:text-4xl lg:text-5xl">
          Transforme seus <span className="font-bold text-[#1C56A2]">investimentos</span> com{" "}
          <span className="font-bold text-[#1C56A2]">análises</span> claras e responsáveis.
        </h1>
        <p className="mt-6 max-w-2xl text-lg text-gray-600 sm:text-xl">
          Na Altivuz, conectamos você às melhores oportunidades de investimento
          com transparência e objetividade.
        </p>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <Link
            href="#planos"
            className="rounded-lg bg-gray-900 px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-gray-800"
          >
            Conheça os planos
          </Link>
          <Link
            href="#contato"
            className="rounded-lg px-6 py-3 text-sm font-bold text-gray-700 transition-colors hover:text-gray-900 hover:underline"
          >
            Fale conosco
          </Link>
        </div>
      </div>
    </section>
  );
}
