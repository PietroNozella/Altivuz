import Link from "next/link";
import Image from "next/image";
import { ExternalLink } from "lucide-react";

const navLinks = [
  { label: "Sobre a Altivuz", href: "#sobre" },
  { label: "Nossa plataforma", href: "#plataforma" },
  { label: "Planos", href: "#planos" },
];

const socialLinks = [
  { label: "LinkedIn", href: "https://linkedin.com", external: true },
  { label: "Instagram", href: "https://instagram.com", external: true },
  { label: "WhatsApp", href: "https://wa.me", external: true },
];

export default function Footer() {
  return (
    <footer className="bg-[#0a0f1a] pt-1">
      <div className="rounded-t-2xl bg-white px-4 py-10 sm:rounded-t-3xl sm:px-8 sm:py-12 lg:px-12 lg:py-14">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 sm:grid-cols-2 sm:gap-10 lg:grid-cols-3">
          {/* Logo e contato */}
          <div>
            <Link href="/" className="relative inline-block h-9 w-[120px] sm:h-10 sm:w-[140px]">
              <Image
                src="/logo-altivuz.png"
                alt="Altivuz Investimentos"
                fill
                className="object-contain object-left"
                sizes="(max-width: 640px) 120px, 140px"
              />
            </Link>
            <h3 className="mt-4 text-sm font-bold text-gray-900 sm:mt-6">Altivuz</h3>
            <a
              href="mailto:comercial@altivuz.com.br"
              className="mt-1 block min-h-[44px] py-2 text-sm text-gray-600 hover:text-gray-900"
            >
              comercial@altivuz.com.br
            </a>
            <p className="mt-4 text-left text-xs text-gray-500 sm:mt-6">
              © 2025 | <span className="font-bold text-gray-700">Altivuz</span> | Todos os direitos reservados
            </p>
          </div>

          {/* Navegação */}
          <div>
            <h3 className="text-xl font-semibold text-gray-900 sm:text-2xl">Navegação</h3>
            <ul className="mt-3 sm:mt-4">
              {navLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="flex min-h-[44px] items-center text-sm font-normal text-[#707070] hover:text-gray-900"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Redes sociais */}
          <div>
            <h3 className="text-xl font-semibold text-gray-900 sm:text-2xl">Social</h3>
            <ul className="mt-3 sm:mt-4">
              {socialLinks.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex min-h-[44px] items-center gap-1.5 text-sm font-normal text-[#707070] hover:text-gray-900"
                  >
                    {item.label}
                    <ExternalLink className="h-3.5 w-3.5 text-sky-500" aria-hidden />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
