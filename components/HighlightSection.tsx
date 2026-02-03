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
    <section className="px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="relative min-h-[280px] overflow-hidden rounded-2xl shadow-xl sm:min-h-[320px] sm:rounded-3xl md:min-h-[380px]">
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
          <div className="relative z-10 flex min-h-[280px] flex-col justify-center p-5 sm:min-h-[320px] sm:p-8 md:min-h-[380px] md:max-w-[55%] md:p-12 lg:p-20">
            <div className="relative mb-4 h-9 w-9 sm:mb-6 sm:h-11 sm:w-11">
              <Image
                src="/logo-z.png"
                alt=""
                fill
                className="object-contain"
                sizes="(max-width: 640px) 36px, 44px"
                aria-hidden
              />
            </div>
            <h2 className="text-left text-xl font-normal leading-tight text-white sm:text-2xl md:text-3xl lg:text-4xl">
              <span className="block">Seu Próximo Passo</span>
              <span className="block">Rumo à <span className="font-bold">Independência</span></span>
              <span className="block font-bold">Financeira</span>
            </h2>
            <p className="mt-3 max-w-lg text-sm leading-relaxed text-white/90 sm:mt-5 sm:text-base">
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
