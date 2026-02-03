import { BookOpen, Video, Users } from "lucide-react";

const benefits = [
  {
    title: "Acesso a Conteúdos Exclusivos Dedicados",
    description:
      "Somos uma equipe de desenvolvedores com experiência em diversas tecnologias e com um único propósito: agregar valor em todas as nossas soluções.",
    icon: BookOpen,
  },
  {
    title: "Vídeos, Lives e Podcasts Onde Você Estiver",
    description:
      "Nosso time mantém você sempre conectado ao melhor conteúdo de forma dinâmica.",
    icon: Video,
  },
  {
    title: "Time de Analistas Certificados",
    description:
      "Profissionais qualificados para oferecer recomendações seguras e embasadas.",
    icon: Users,
  },
];

export default function BenefitsSection() {
  return (
    <section className="bg-white px-4 py-10 sm:px-6 sm:py-16 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <h2 className="text-center text-xl font-normal text-gray-900 sm:text-2xl md:text-3xl lg:text-4xl">
          Benefícios que só a <span className="font-bold">Altivuz</span> tem
        </h2>

        <div className="mt-8 grid grid-cols-1 gap-6 sm:mt-12 sm:grid-cols-2 sm:gap-8 lg:grid-cols-3 lg:place-items-center">
          {benefits.map(({ title, description, icon: Icon }) => (
            <article
              key={title}
              className="group flex min-h-0 w-full flex-col rounded-2xl bg-[#F4F9FF] p-4 shadow-sm transition-transform duration-300 ease-out hover:-translate-y-2 sm:max-w-[411px] sm:rounded-[24px] sm:p-6 sm:min-h-[502px] lg:h-[502px] lg:w-[411px]"
            >
              {/* Fundo de ondas + ícone por cima */}
              <div
                className="relative -mx-0.5 -mt-0.5 mb-3 h-24 overflow-hidden rounded-t-lg bg-[#F4F9FF] sm:-mx-2 sm:-mt-2 sm:mb-5 sm:h-32 sm:rounded-t-xl"
                style={{
                  backgroundImage: 'url(/card-waves-bg.png)',
                  backgroundSize: 'contain',
                  backgroundPosition: 'center',
                  backgroundRepeat: 'no-repeat',
                }}
              >
                {/* Ícone quadrado azul escuro no centro (por cima das ondas) */}
                <div className="absolute left-1/2 top-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-lg bg-[#04244D] text-white shadow-md sm:h-12 sm:w-12 sm:rounded-xl">
                  <Icon className="h-5 w-5 sm:h-6 sm:w-6" aria-hidden />
                </div>
              </div>

              <h3 className="text-center text-base font-bold text-gray-900 sm:text-lg">
                {title}
              </h3>
              <p className="mt-1.5 flex-1 text-center text-sm leading-relaxed text-gray-600 sm:mt-2">
                {description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
