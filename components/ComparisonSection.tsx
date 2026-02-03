import { X, Check } from "lucide-react";

const withoutAltivuz = [
  "Falta de orientação clara e personalizada",
  "Relatórios e análises complexas e confusas",
  "Marketing agressivo e promessas irreais",
  "Ausência de monitoramento e acompanhamento ativo",
  "Dificuldade em tomar decisões seguras e eficientes",
];

const withAltivuz = [
  "Análises simples e diretas, compreensíveis para todos os investidores.",
  "Suporte personalizado e humanizado através de canais como WhatsApp e Telegram.",
  "Estratégias testadas e realistas, sem falsas promessas.",
  "Monitoramento contínuo das carteiras recomendadas, alinhado aos objetivos dos clientes.",
];

export default function ComparisonSection() {
  return (
    <section className="bg-gray-50/50 px-4 py-10 sm:px-6 sm:py-16 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <h2 className="text-center text-xl font-normal leading-tight text-gray-900 sm:text-2xl md:text-3xl lg:text-4xl">
          O <span className="font-bold">mercado financeiro</span> está cheio de ruído. <span className="font-bold">A Altivuz traz clareza.</span>
        </h2>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:mt-10 sm:gap-6 md:grid-cols-2 md:items-stretch lg:gap-8">
          {/* Card Esquerdo — Sem a Altivuz */}
          <div className="flex flex-col rounded-2xl border border-gray-100 bg-white p-5 shadow-lg sm:p-8">
            <h3 className="text-lg font-normal text-gray-900 sm:text-xl">
              Sem a <span className="font-bold">Altivuz</span>
            </h3>
            <ul className="mt-6 flex flex-1 flex-col gap-4">
              {withoutAltivuz.map((item) => (
                <li key={item} className="flex gap-3">
                  <span
                    className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-red-100 text-red-600"
                    aria-hidden
                  >
                    <X className="h-3.5 w-3.5" strokeWidth={2.5} />
                  </span>
                  <span className="text-sm leading-relaxed text-gray-700 sm:text-base">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Card Direito — Com a Altivuz */}
          <div className="flex flex-col rounded-2xl bg-[#0f1729] p-5 shadow-xl sm:p-8">
            <h3 className="text-lg font-normal text-white sm:text-xl">
              Com a <span className="font-bold">Altivuz</span>
            </h3>
            <ul className="mt-6 flex flex-1 flex-col gap-4">
              {withAltivuz.map((item) => (
                <li key={item} className="flex gap-3">
                  <span
                    className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-400"
                    aria-hidden
                  >
                    <Check className="h-3.5 w-3.5" strokeWidth={2.5} />
                  </span>
                  <span className="text-sm leading-relaxed text-white sm:text-base">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
