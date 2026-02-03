import Link from "next/link";
import { Play, BookOpen, Sheet, ArrowUpRight } from "lucide-react";

const resources = [
  {
    title: "Vídeos Explicativos",
    description: "Atualizações do mercado e insights exclusivos.",
    icon: Play,
    bgClass: "bg-[#7f1d1d]",
  },
  {
    title: "E-books Exclusivos",
    description: "Conteúdo educativo sobre investimentos.",
    icon: BookOpen,
    bgClass: "bg-[#0f4c5c]",
  },
  {
    title: "Planilhas de Apoio",
    description: "Ferramentas práticas para controle financeiro.",
    icon: Sheet,
    bgClass: "bg-[#14532d]",
  },
];

export default function ResourcesSection() {
  return (
    <section className="relative overflow-hidden bg-[#0a0f1a] px-4 py-10 sm:px-6 sm:py-16 lg:px-8">
      {/* Grid sutil de fundo */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `
            linear-gradient(to right, white 1px, transparent 1px),
            linear-gradient(to bottom, white 1px, transparent 1px)
          `,
          backgroundSize: "48px 48px",
        }}
        aria-hidden
      />

      <div className="relative mx-auto max-w-6xl">
        {/* Três cards coloridos */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 sm:gap-4">
          {resources.map(({ title, description, icon: Icon, bgClass }) => (
            <article
              key={title}
              className={`rounded-2xl ${bgClass} p-4 text-white shadow-lg sm:p-6`}
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-white/30 bg-white/10">
                <Icon className="h-5 w-5" aria-hidden />
              </div>
              <h3 className="mt-4 text-lg font-bold">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/90">
                {description}
              </p>
            </article>
          ))}
        </div>

        {/* CTA centralizado */}
        <div className="mt-10 flex flex-col items-center text-center sm:mt-14 lg:mt-16">
          <h2 className="max-w-2xl text-2xl font-extrabold leading-tight text-white sm:text-3xl md:text-4xl lg:text-5xl">
            Transforme a sua maneira de investir com a Altivuz
          </h2>
          <Link
            href="/assine"
            className="mt-6 inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-white px-6 py-3.5 text-sm font-semibold text-gray-900 transition-opacity hover:opacity-90 sm:mt-8"
          >
            assine agora
            <ArrowUpRight className="h-4 w-4" aria-hidden />
          </Link>
        </div>
      </div>
    </section>
  );
}
