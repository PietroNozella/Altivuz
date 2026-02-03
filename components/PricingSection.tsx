import Link from "next/link";
import { Layers, Landmark, TrendingUp, ArrowRight } from "lucide-react";

const plans = [
  {
    title: "Altivuz Estratégia Completa",
    description:
      "Acesso total a todas as estratégias, análises de mercado e recomendações premium em um só lugar.",
    icon: Layers,
  },
  {
    title: "Altivuz Essencial Renda Passiva",
    description:
      "Foco em Fundos Imobiliários (FIIs) e ativos geradores de dividendos consistentes.",
    icon: Landmark,
  },
  {
    title: "Altivuz Portfólio Inteligente",
    description:
      "Seleção balanceada de ações e renda fixa para crescimento sustentável do patrimônio.",
    icon: TrendingUp,
  },
];

export default function PricingSection() {
  return (
    <section className="bg-[#0a0f1a] px-4 py-10 sm:px-6 sm:py-16 lg:px-8">
      <div className="mx-auto max-w-6xl">
        {/* Header: título à esquerda, parágrafo à direita */}
        <div className="grid grid-cols-1 gap-4 sm:gap-6 lg:grid-cols-2 lg:items-start">
          <h2 className="text-xl font-normal leading-tight text-white sm:text-2xl md:text-3xl lg:text-4xl">
            <span className="block">Saiba mais sobre a</span>
            <span className="block">plataforma da <span className="font-bold">Altivuz</span></span>
          </h2>
          <p className="text-sm leading-relaxed text-white/90 sm:text-base md:text-lg">
            Acesso a uma plataforma moderna com indicadores qualitativos e
            quantitativos dos ativos listados na bolsa, consolidando informações
            essenciais em um único lugar.
          </p>
        </div>

        {/* Grid de 3 cards */}
        <div className="mt-8 grid grid-cols-1 gap-4 sm:mt-12 sm:gap-6 md:grid-cols-3">
          {plans.map(({ title, description, icon: Icon }) => (
            <article
              key={title}
              className="flex flex-col rounded-2xl bg-[#0f1729] p-5 sm:p-7"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-sky-500/20 text-white">
                  <Icon className="h-5 w-5" aria-hidden />
                </div>
                <span className="text-lg font-bold text-white">R$ 97,00</span>
              </div>
              <h3 className="mt-4 text-lg font-bold text-white sm:text-xl">
                {title}
              </h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-white/85">
                {description}
              </p>
              <Link
                href="/contratar"
                className="mt-5 inline-flex min-h-[44px] w-fit items-center gap-2 text-sm font-medium text-sky-400 transition-colors hover:text-sky-300 sm:mt-6"
              >
                contratar agora
                <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
