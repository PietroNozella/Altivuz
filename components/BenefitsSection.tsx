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
    <section className="bg-white px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <h2 className="text-center text-2xl font-normal text-gray-900 sm:text-3xl lg:text-4xl">
          Benefícios que só a <span className="font-bold">Altivuz</span> tem
        </h2>

        <div className="mt-12 grid grid-cols-1 place-items-center gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {benefits.map(({ title, description, icon: Icon }) => (
            <article
              key={title}
              className="group flex h-[502px] w-[411px] max-w-full flex-col rounded-[24px] bg-[#F4F9FF] p-5 shadow-sm transition-transform duration-300 ease-out hover:-translate-y-2 sm:p-6"
            >
              {/* Fundo de ondas + ícone por cima */}
              <div
                className="relative -mx-1 -mt-1 mb-4 h-28 overflow-hidden rounded-t-xl bg-[#F4F9FF] sm:-mx-2 sm:-mt-2 sm:mb-5 sm:h-32"
                style={{
                  backgroundImage: 'url(/card-waves-bg.png)',
                  backgroundSize: 'contain',
                  backgroundPosition: 'center',
                  backgroundRepeat: 'no-repeat',
                }}
              >
                {/* Ícone quadrado azul escuro no centro (por cima das ondas) */}
                <div className="absolute left-1/2 top-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-xl bg-[#04244D] text-white shadow-md">
                  <Icon className="h-6 w-6" aria-hidden />
                </div>
              </div>

              <h3 className="text-center text-lg font-bold text-gray-900">
                {title}
              </h3>
              <p className="mt-2 flex-1 text-center text-sm leading-relaxed text-gray-600">
                {description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
