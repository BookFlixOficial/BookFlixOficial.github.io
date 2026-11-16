import { AlertTriangle, CalendarOff, HeartHandshake } from "lucide-react";

export default function Home() {
  return (
    <div className="bg-[#121212] text-white selection:bg-red-500 selection:text-white min-h-screen font-sans flex items-center justify-center p-6 relative overflow-hidden">
      {/* Efeito de fundo sutil */}
      <div className="absolute top-0 left-0 w-full min-h-screen bg-gradient-to-b from-red-900/15 via-[#121212] to-[#121212] z-0 pointer-events-none" />

      <main className="max-w-3xl w-full bg-[#1a1a1a] border border-red-500/20 rounded-3xl p-8 md:p-14 shadow-2xl relative z-10 space-y-8">
        {/* Badge de Data de Encerramento */}
        <div className="flex justify-center md:justify-start">
          <div className="inline-flex items-center gap-2.5 bg-red-500/10 border border-red-500/30 px-4 py-2 rounded-full text-red-500 text-sm font-bold tracking-wide uppercase">
            <CalendarOff size={18} />
            <span>Encerramento das atividades - 01/12/2026</span>
          </div>
        </div>

        {/* Título Principal */}
        <div className="space-y-3 text-center md:text-left border-b border-white/10 pb-8">
          <h1 className="text-3xl md:text-5xl font-black tracking-tight text-white leading-tight">
            Encerramento do <span className="text-[#E50914]">BookFlix Oficial</span>
          </h1>
          <p className="text-gray-400 text-base md:text-lg">
            Comunicado oficial sobre a descontinuação dos nossos serviços e servidores.
          </p>
        </div>

        {/* Corpo da Mensagem */}
        <div className="space-y-6 text-gray-300 text-base md:text-lg leading-relaxed">
          <p>
            <strong className="text-white font-bold">Há meses estamos sem receber doações.</strong> Deixamos este aviso também como um desabafo e crítica: infelizmente, muitas pessoas não dão valor ao esforço gratuito alheio. A nossa equipe teve um trabalho imenso para criar, manter e atualizar o aplicativo, e nem mesmo uma simples contribuição de R$ 5,00 mensais estava sendo feita pela comunidade.
          </p>

          <div className="bg-black/40 border-l-4 border-[#E50914] p-5 rounded-r-xl flex items-start gap-4">
            <HeartHandshake className="text-[#E50914] shrink-0 mt-1" size={24} />
            <p className="text-sm md:text-base text-gray-200">
              <strong className="text-white">Agradecemos muito às poucas pessoas que doaram e acreditaram no nosso trabalho</strong> desde o início, mas infelizmente daremos encerramento definitivo ao app.
            </p>
          </div>

          <p>
            <strong className="text-white font-bold">Já cancelamos a nossa página de doações.</strong> Para se ter ideia da inviabilidade, de cada doação de R$ 5,00 feita na plataforma, nós recebíamos apenas <strong className="text-red-400 font-semibold">R$ 3,91</strong> por conta das taxas. Mesmo assim, tentamos dar continuidade por conta própria, atendendo aos pedidos e mantendo tudo no ar.
          </p>

          <p>
            Porém, chegou a um ponto insustentável: não conseguimos mais arcar com os custos de infraestrutura e servidores sem apoio. Por esse motivo, não daremos prosseguimento ao projeto.
          </p>
        </div>

        {/* Rodapé do Card */}
        <div className="pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-gray-500">
          <div className="flex items-center gap-2 text-amber-500/80">
            <AlertTriangle size={16} />
            <span>Os servidores serão desligados permanentemente na data informada.</span>
          </div>
          <span className="font-semibold text-gray-400">Equipe BookFlix Oficial</span>
        </div>
      </main>
    </div>
  );
}