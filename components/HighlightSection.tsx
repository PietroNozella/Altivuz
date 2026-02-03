import Image from "next/image";

interface HighlightSectionProps {
  /** Imagem de fundo da seção (homem + gráficos). */
  backgroundImage?: string;
}

const DEFAULT_BACKGROUND = "/highlight-bg.png";

export default function HighlightSection({
  backgroundImage = DEFAULT_BACKGROUND,
}: HighlightSectionProps) {
  return (
    <section className="px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="relative min-h-[320px] overflow-hidden rounded-3xl shadow-xl md:min-h-[380px]">
          {/* Imagem de fundo (cobre toda a área) */}
          <Image
            src={backgroundImage}
            alt=""
            fill
            sizes="(max-width: 1024px) 100vw, 1152px"
            className="object-cover object-[70%_center]"
            priority={false}
            aria-hidden
          />

          {/* Conteúdo à esquerda sobre o fundo */}
          <div className="relative z-10 flex min-h-[320px] flex-col justify-center p-10 md:min-h-[380px] md:max-w-[55%] md:p-20">
            <div className="relative mb-6 h-11 w-11">
              <Image
                src="/logo-z.png"
                alt=""
                fill
                className="object-contain"
                sizes="44px"
                aria-hidden
              />
            </div>
            <h2 className="text-left text-2xl font-normal leading-tight text-white sm:text-3xl md:text-[1.75rem] lg:text-4xl">
              <span className="block">Seu Próximo Passo</span>
              <span className="block">Rumo à <span className="font-bold">Independência</span></span>
              <span className="block font-bold">Financeira</span>
            </h2>
            <p className="mt-5 max-w-lg text-sm leading-relaxed text-white/90 sm:text-base">
              Oferecemos um ambiente completo de educação e análise de
              investimentos em renda variável, com conteúdos exclusivos
              elaborados por nosso time de profissionais.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
