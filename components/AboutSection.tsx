import Link from "next/link";
import { Target, Eye, CheckCircle2, ArrowUpRight } from "lucide-react";

const cards = [
  {
    title: "Missão",
    icon: Target,
    text: "Proporcionar orientação confiável e objetiva para que você invista com segurança e eficiência.",
    bgClass: "bg-[#1C56A2]",
  },
  {
    title: "Visão",
    icon: Eye,
    text: "Os nossos valores incluem total transparência em todas as nossas recomendações, sempre com o foco no sucesso do cliente. Atendimento próximo, sem complicação e sem burocracia. Comunicação simples, direta e sempre objetiva.",
    bgClass: "bg-[#0A3C7D]",
  },
  {
    title: "Valores",
    icon: CheckCircle2,
    text: "Criar um ecossistema de investimentos baseado na transparência, no conhecimento e na responsabilidade financeira.",
    bgClass: "bg-[#04244D]",
  },
];

export default function AboutSection() {
  return (
    <section className="bg-white px-4 py-10 sm:px-6 sm:py-16 lg:px-8">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 sm:gap-10 lg:grid-cols-2 lg:gap-14 lg:items-start">
        {/* Coluna esquerda: pilha de cards */}
        <div className="flex flex-col gap-3 sm:gap-5">
          {cards.map(({ title, icon: Icon, text, bgClass }) => (
            <div
              key={title}
              className={`relative overflow-hidden rounded-2xl ${bgClass} p-5 pr-12 text-white shadow-lg sm:p-7 sm:pr-14`}
            >
              <div className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/20 sm:right-4 sm:top-4 sm:h-10 sm:w-10">
                <Icon className="h-4 w-4 text-white sm:h-5 sm:w-5" aria-hidden />
              </div>
              <h3 className="text-base font-bold sm:text-xl">{title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-white/95 sm:mt-2 sm:text-base">
                {text}
              </p>
            </div>
          ))}
        </div>

        {/* Coluna direita: título, texto e botão */}
        <div className="flex flex-col justify-center lg:pt-4">
          <h2 className="text-2xl font-normal leading-tight tracking-tight text-gray-900 sm:text-3xl md:text-4xl lg:text-[2.5rem]">
            A Altivuz nasceu para{" "}
            <span className="font-bold">transformar</span> a maneira como{" "}
            <span className="font-bold">você investe</span>.
          </h2>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-gray-600 sm:mt-6 sm:text-lg">
            Somos uma casa de análise independente, focada em recomendações
            claras e acessíveis para capacitar investidores com transparência e
            objetividade.
          </p>
          <Link
            href="/assine"
            className="mt-6 inline-flex min-h-[44px] w-fit items-center justify-center gap-2 rounded-lg bg-gray-900 px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-gray-800 sm:mt-8"
          >
            Assine agora
            <ArrowUpRight className="h-4 w-4" aria-hidden />
          </Link>
        </div>
      </div>
    </section>
  );
}
