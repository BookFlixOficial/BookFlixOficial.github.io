import {
  BookOpen,
  Calendar,
  CheckCircle2,
  Crown,
  Gift,
  History,
  PowerOff,
  Rocket,
  Send,
  Sparkles,
} from "lucide-react";

interface TimelineEvent {
  date: string;
  version?: string;
  title: string;
  description: string;
  status: "upcoming" | "scheduled" | "active" | "completed";
}

const timelineEvents: TimelineEvent[] = [
  {
    date: "02 de Abril de 2027",
    version: "Novo Projeto",
    title: "Lançamento do Novo App de Leitura e Arquivos",
    description:
      "Previsão de estreia da nossa nova plataforma focada em gerenciamento de leitura e arquivos (inicialmente PDF e EPUB). Marcado para o dia 02/04 para ninguém achar que é pegadinha de 1º de abril!",
    status: "upcoming",
  },
  {
    date: "01 de Janeiro de 2027",
    version: "Encerramento",
    title: "Desligamento Oficial do BookFlix",
    description:
      "Encerramento definitivo dos servidores e das atividades do aplicativo atual do BookFlix.",
    status: "scheduled",
  },
  {
    date: "Dezembro de 2026",
    version: "Especial de Fim de Ano",
    title: "Modo VIP Liberado para Todos",
    description:
      "Como presente de Natal e agradecimento à comunidade, todos os recursos VIP foram liberados gratuitamente durante todo o mês de dezembro.",
    status: "active",
  },
  {
    date: "16 de Novembro de 2026",
    title: "Comunicado de Transição",
    description:
      "Publicação do aviso oficial no portal informando os motivos e o cronograma de encerramento do projeto atual.",
    status: "completed",
  },
  {
    date: "20 de Julho de 2026",
    version: "v2.4.0",
    title: "Sistema de Suporte e Melhorias de Perfil",
    description:
      "Lançamento da versão 2.4.0 do APK com painel interno de chamados/suporte, ajustes de desempenho e destaque para apoiadores.",
    status: "completed",
  },
  {
    date: "23 de Março de 2026",
    version: "v2.3.0",
    title: "Otimização de Downloads e Notificações",
    description:
      "Atualização do aplicativo para a versão 2.3.0 com melhorias no fluxo de download dos livros e alertas de pedidos atendidos.",
    status: "completed",
  },
  {
    date: "05 de Março de 2026",
    version: "v2.2.0",
    title: "Expansão de Recursos de Leitura",
    description:
      "Publicação da versão 2.2.0 trazendo aprimoramentos na navegação do acervo e estabilidade geral.",
    status: "completed",
  },
  {
    date: "26 de Fevereiro de 2026",
    version: "v2.1.0",
    title: "Refinamentos de Interface",
    description:
      "Lançamento da versão 2.1.0 com correções rápidas e melhorias na experiência do usuário.",
    status: "completed",
  },
  {
    date: "22 de Fevereiro de 2026",
    version: "v2.0.0",
    title: "Segunda Geração do BookFlix",
    description:
      "Grande atualização para a arquitetura v2.0.0 e otimizações de indexação e SEO no portal oficial.",
    status: "completed",
  },
  {
    date: "21 de Fevereiro de 2026",
    version: "v1.0.0",
    title: "Primeiro Lançamento Oficial do APK",
    description:
      "Disponibilização pública da primeira versão estável (v1.0.0) do aplicativo BookFlix para Android.",
    status: "completed",
  },
  {
    date: "28 de Janeiro de 2026",
    title: "Início do Projeto BookFlix Oficial",
    description:
      "Criação do repositório, estruturação inicial da plataforma web e início da jornada para democratizar a leitura.",
    status: "completed",
  },
];

export default function Home() {
  const getStatusBadge = (status: TimelineEvent["status"]) => {
    switch (status) {
      case "upcoming":
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
            <Rocket size={13} /> Em Breve (2027)
          </span>
        );
      case "scheduled":
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-red-500/15 text-red-400 border border-red-500/30">
            <PowerOff size={13} /> Programado
          </span>
        );
      case "active":
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-amber-500/15 text-amber-400 border border-amber-500/30">
            <Sparkles size={13} /> Ativo Agora
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-white/5 text-gray-400 border border-white/10">
            <CheckCircle2 size={13} /> Concluído
          </span>
        );
    }
  };

  const getDotStyle = (status: TimelineEvent["status"]) => {
    switch (status) {
      case "upcoming":
        return "bg-emerald-500 ring-4 ring-emerald-500/20";
      case "scheduled":
        return "bg-[#E50914] ring-4 ring-red-500/20";
      case "active":
        return "bg-amber-400 ring-4 ring-amber-400/20";
      default:
        return "bg-gray-600 ring-4 ring-[#121212]";
    }
  };

  return (
    <div className="bg-[#121212] text-white selection:bg-red-500 selection:text-white min-h-screen font-sans relative overflow-hidden">
      {/* Gradiente de fundo */}
      <div className="absolute top-0 left-0 w-full h-[600px] bg-gradient-to-b from-red-900/15 via-[#121212] to-[#121212] pointer-events-none z-0" />

      <div className="max-w-4xl mx-auto px-6 py-12 md:py-20 relative z-10 space-y-20">
        {/* SEÇÃO 1: AVISO PRINCIPAL DE BOAS FESTAS E PRESENTES */}
        <section className="bg-[#1a1a1a] border border-white/10 rounded-3xl p-8 md:p-12 shadow-2xl space-y-8 relative overflow-hidden">
          <div className="absolute -top-24 -right-24 w-64 h-64 bg-[#E50914]/10 blur-3xl rounded-full pointer-events-none" />

          {/* Cabeçalho do Aviso */}
          <div className="space-y-4 text-center md:text-left">
            <div className="inline-flex items-center gap-2 bg-amber-500/10 border border-amber-500/25 px-4 py-1.5 rounded-full text-amber-400 text-xs md:text-sm font-bold tracking-wide uppercase">
              <Sparkles size={16} />
              <span>Boas Festas & Comunicado Oficial</span>
            </div>

            <h1 className="text-3xl md:text-5xl font-black tracking-tight leading-tight">
              🎄 Feliz Natal e um Próspero{" "}
              <span className="text-[#E50914]">Ano Novo!</span> 🎆
            </h1>

            <p className="text-gray-300 text-base md:text-lg leading-relaxed">
              Desejamos a todos os leitores e membros da comunidade um excelente
              fim de ano, repleto de paz, saúde e ótimas histórias. Antes da
              virada, preparamos{" "}
              <strong className="text-white">dois presentes especiais</strong>{" "}
              para vocês e uma atualização importante sobre o futuro do projeto:
            </p>
          </div>

          {/* Grid dos 2 Presentes */}
          <div className="grid md:grid-cols-2 gap-6">
            {/* Presente 1 */}
            <div className="bg-[#121212] border border-amber-500/25 rounded-2xl p-6 space-y-3 flex flex-col justify-between">
              <div className="space-y-3">
                <div className="w-12 h-12 rounded-xl bg-amber-500/15 text-amber-400 flex items-center justify-center">
                  <Crown size={24} />
                </div>
                <div className="inline-block text-xs font-bold uppercase tracking-wider text-amber-400">
                  Presente 1 • Já Disponível
                </div>
                <h2 className="text-xl font-bold text-white">
                  Usuário VIP Liberado para Todos!
                </h2>
                <p className="text-gray-400 text-sm leading-relaxed">
                  Durante todo este mês de dezembro, liberamos o acesso{" "}
                  <strong className="text-gray-200">VIP gratuitamente</strong>{" "}
                  para todos os usuários aproveitarem o aplicativo ao máximo.
                </p>
              </div>
              <div className="pt-3 border-t border-white/5 text-xs text-red-400 font-medium flex items-center gap-2">
                <Calendar size={14} />
                <span>
                  Este projeto será encerrado em{" "}
                  <strong>01/01/2027</strong>.
                </span>
              </div>
            </div>

            {/* Presente 2 */}
            <div className="bg-[#121212] border border-emerald-500/25 rounded-2xl p-6 space-y-3 flex flex-col justify-between">
              <div className="space-y-3">
                <div className="w-12 h-12 rounded-xl bg-emerald-500/15 text-emerald-400 flex items-center justify-center">
                  <Gift size={24} />
                </div>
                <div className="inline-block text-xs font-bold uppercase tracking-wider text-emerald-400">
                  Presente 2 • Abril de 2027
                </div>
                <h2 className="text-xl font-bold text-white">
                  Novo App de Leitura e Arquivos
                </h2>
                <p className="text-gray-400 text-sm leading-relaxed">
                  Estamos planejando um novo aplicativo dedicado ao{" "}
                  <strong className="text-gray-200">
                    gerenciamento de leitura de livros e arquivos em geral
                  </strong>
                  , com foco inicial em{" "}
                  <strong className="text-gray-200">PDF e EPUB</strong>.
                </p>
              </div>
              <div className="pt-3 border-t border-white/5 text-xs text-emerald-400 font-medium flex items-center gap-2">
                <BookOpen size={14} />
                <span>
                  Lançamento previsto: <strong>02/04/2027</strong> (para não
                  parecer pegadinha de 1º de abril 😄).
                </span>
              </div>
            </div>
          </div>

          {/* Rodapé do Card com CTA para o Telegram */}
          <div className="bg-black/40 border border-white/5 rounded-2xl p-5 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-sm text-gray-300 text-center sm:text-left">
              Quer acompanhar as novidades ou falar diretamente com a equipe?
              Mande uma mensagem no nosso{" "}
              <strong className="text-white">Bot no Telegram</strong>!
            </p>
            <a
              href="https://t.me/BookFlixOficialBot"
              target="_blank"
              rel="noopener noreferrer"
              className="shrink-0 inline-flex items-center gap-2 bg-[#29abe0] hover:bg-[#2295c4] text-white font-bold text-sm px-6 py-3 rounded-xl transition-all shadow-lg shadow-[#29abe0]/20"
            >
              <Send size={16} />
              Abrir Telegram
            </a>
          </div>
        </section>

        {/* SEÇÃO 2: LINHA DO TEMPO / CHANGELOG */}
        <section className="space-y-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-white/10 pb-6">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 text-[#E50914] text-xs font-bold uppercase tracking-widest">
                <History size={16} />
                <span>Histórico & Roadmap</span>
              </div>
              <h2 className="text-2xl md:text-4xl font-black tracking-tight">
                Linha do Tempo do Projeto
              </h2>
            </div>
            <p className="text-gray-400 text-sm">
              Principais marcos, versões lançadas e próximos passos.
            </p>
          </div>

          {/* Timeline Vertical */}
          <div className="relative pl-6 md:pl-8 border-l-2 border-white/10 space-y-8">
            {timelineEvents.map((item, index) => (
              <div key={index} className="relative group">
                {/* Marcador circular na linha */}
                <span
                  className={`absolute -left-[31px] md:-left-[39px] top-1.5 w-3.5 h-3.5 rounded-full transition-transform duration-300 group-hover:scale-125 ${getDotStyle(
                    item.status
                  )}`}
                />

                <div className="bg-[#1a1a1a]/80 hover:bg-[#1a1a1a] border border-white/5 hover:border-white/15 rounded-2xl p-6 transition-all space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <span className="text-xs font-semibold text-gray-400">
                        {item.date}
                      </span>
                      {item.version && (
                        <span className="px-2.5 py-0.5 text-xs font-mono font-bold rounded-md bg-white/10 text-white">
                          {item.version}
                        </span>
                      )}
                    </div>
                    {getStatusBadge(item.status)}
                  </div>

                  <h3 className="text-lg md:text-xl font-bold text-white">
                    {item.title}
                  </h3>

                  <p className="text-gray-400 text-sm leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* RODAPÉ SIMPLES */}
        <footer className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-500">
          <span>BookFlix Oficial • 2026 – 2027</span>
          <a
            href="https://bookflixoficial.github.io/"
            className="hover:text-gray-300 transition-colors"
          >
            bookflixoficial.github.io
          </a>
        </footer>
      </div>
    </div>
  );
}
