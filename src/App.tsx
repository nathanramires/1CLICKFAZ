/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  MessageCircle, 
  X, 
  Clock, 
  Bot, 
  TrendingUp, 
  Shield, 
  Star, 
  AlertTriangle,
  Lock,
  CheckCircle2,
  ArrowRight,
  Copy
} from 'lucide-react';

const FadeIn = ({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-50px" }}
    transition={{ duration: 0.6, delay }}
  >
    {children}
  </motion.div>
);

const PulseButton = ({ 
  text, 
  subtext, 
  className = "", 
  onClick 
}: { 
  text: string; 
  subtext?: string; 
  className?: string;
  onClick?: () => void;
}) => (
  <motion.button
    onClick={onClick}
    className={`group relative flex flex-col items-center justify-center w-full max-w-md mx-auto px-6 py-4 bg-[#25D366] hover:bg-[#20bd5a] text-white rounded-xl shadow-[0_0_20px_rgba(37,211,102,0.5)] transition-all duration-300 cursor-pointer ${className}`}
    whileHover={{ scale: 1.02 }}
    whileTap={{ scale: 0.98 }}
    animate={{
      boxShadow: [
        "0 0 0 0 rgba(37, 211, 102, 0.7)",
        "0 0 0 10px rgba(37, 211, 102, 0)",
      ],
    }}
    transition={{
      boxShadow: {
        duration: 2,
        repeat: Infinity,
        repeatType: "loop",
      },
    }}
  >
    <div className="flex items-center gap-2 font-bold text-lg md:text-xl text-center uppercase tracking-wide">
      <MessageCircle className="w-6 h-6 fill-current" />
      <span>{text}</span>
    </div>
    {subtext && (
      <span className="text-xs md:text-sm font-medium text-white/90 mt-1">
        {subtext}
      </span>
    )}
  </motion.button>
);

const LandingPage = ({ onNavigate }: { onNavigate: () => void }) => (
  <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-[#00FFFF] selection:text-slate-900 overflow-x-hidden">
    {/* 1. Hero Section */}
    <section className="relative pt-12 pb-20 px-4 md:pt-20 md:pb-32 overflow-hidden">
      {/* Background Effects */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-3xl h-[500px] bg-[#00FFFF]/10 blur-[100px] rounded-full pointer-events-none" />
      
      <div className="max-w-4xl mx-auto text-center relative z-10">
        <FadeIn>
          <div className="inline-block mb-6 px-4 py-1.5 bg-red-500/20 border border-red-500/30 rounded-full backdrop-blur-sm">
            <p className="text-xs md:text-sm font-bold text-red-400 uppercase tracking-wider">
              ⚠️ Atenção: Apenas para quem deseja parar de quebrar a banca e buscar consistência real.
            </p>
          </div>
        </FadeIn>

        <FadeIn delay={0.1}>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-black leading-tight mb-6 tracking-tight">
            Multiplique seus Resultados no Mercado Financeiro com a <span className="text-[#00FFFF]">Inteligência Artificial</span> que Analisa e Opera por Você.
          </h1>
        </FadeIn>

        <FadeIn delay={0.2}>
          <p className="text-lg md:text-xl text-slate-400 mb-10 max-w-2xl mx-auto leading-relaxed">
            Chegou o <span className="font-bold text-white">IOSS-TRADING-IA 3.0</span>. A evolução da inteligência artificial programada para ler o mercado, eliminar o fator emocional e entregar as melhores oportunidades com alta taxa de assertividade.
          </p>
        </FadeIn>

        <FadeIn delay={0.3}>
          <PulseButton 
            text="👉 📲 QUERO VER COMO FUNCIONA NO WHATSAPP" 
            onClick={onNavigate}
          />
          <p className="mt-4 text-sm text-slate-500 flex items-center justify-center gap-1.5">
            <Shield className="w-3 h-3" />
            🔒 Atendimento 100% humano, sem robôs de chat. Fale diretamente comigo.
          </p>
        </FadeIn>
      </div>
    </section>

    {/* 2. Seção de Problemas (Dor) */}
    <section className="py-16 px-4 bg-slate-900/50 border-y border-slate-800">
      <div className="max-w-5xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <FadeIn>
            <h2 className="text-3xl md:text-4xl font-bold mb-6 leading-tight">
              Por que você ainda não tem os <span className="text-red-500">resultados</span> que deseja?
            </h2>
            <p className="text-slate-400 text-lg mb-8">
              Se você opera no mercado, provavelmente já passou por isso:
            </p>
            
            <ul className="space-y-4">
              {[
                "Perdeu noites de sono analisando gráficos...",
                "Quebrou a banca por ansiedade ou 'ganância' (fator emocional)...",
                "Comprou cursos caros que só ensinam o básico e não dão lucro...",
                "Entrou em operações atrasadas e tomou loss..."
              ].map((item, index) => (
                <li key={index} className="flex items-start gap-3">
                  <div className="mt-1 min-w-6 min-h-6 flex items-center justify-center bg-red-500/10 rounded-full">
                    <X className="w-4 h-4 text-red-500" />
                  </div>
                  <span className="text-slate-300">{item}</span>
                </li>
              ))}
            </ul>
          </FadeIn>

          <FadeIn delay={0.2}>
            <div className="bg-slate-950 p-8 rounded-2xl border border-slate-800 shadow-xl relative overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-br from-[#00FFFF]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="relative z-10">
                <h3 className="text-xl font-bold text-white mb-4">A Verdade Crua</h3>
                <p className="text-slate-400 leading-relaxed mb-6">
                  O mercado financeiro é uma guerra entre máquinas e humanos. Tentar vencer algoritmos de alta frequência com "feeling" ou análise manual é como ir para a guerra com uma faca.
                </p>
                <div className="p-4 bg-slate-900 rounded-lg border-l-4 border-[#00FFFF]">
                  <p className="font-bold text-white">
                    "O erro não é seu. O ser humano cansa, a Inteligência Artificial NÃO."
                  </p>
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>

    {/* 3. Seção de Solução (Recursos) */}
    <section className="py-20 px-4 relative">
      <div className="max-w-6xl mx-auto">
        <FadeIn>
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-black mb-6">
              Apresentamos o <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00FFFF] to-blue-500">IOSS-TRADING-IA 3.0</span> 🤖📈
            </h2>
            <p className="text-lg text-slate-400 max-w-3xl mx-auto">
              Nossa IA foi treinada com milhares de padrões gráficos e históricos. Na versão 3.0, o algoritmo está mais rápido, mais letal e com um gerenciamento de risco impecável.
            </p>
          </div>
        </FadeIn>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {[
            {
              icon: Clock,
              title: "Análise 24/7",
              desc: "Ele vigia o mercado quando você está dormindo ou trabalhando."
            },
            {
              icon: Bot,
              title: "Zero Emoção",
              desc: "A IA não sente medo nem hesita. Vê a oportunidade, executa."
            },
            {
              icon: TrendingUp,
              title: "Alta Assertividade",
              desc: "Algoritmo de precisão atualizado para o cenário atual."
            },
            {
              icon: Shield,
              title: "Gestão de Risco",
              desc: "Proteção do seu capital em primeiro lugar."
            }
          ].map((card, index) => (
            <FadeIn key={index} delay={index * 0.1}>
              <div className="h-full p-6 bg-slate-900/80 border border-slate-800 hover:border-[#00FFFF]/50 rounded-2xl transition-all duration-300 hover:shadow-[0_0_30px_rgba(0,255,255,0.1)] group">
                <div className="w-12 h-12 bg-slate-800 rounded-lg flex items-center justify-center mb-4 group-hover:bg-[#00FFFF]/10 transition-colors">
                  <card.icon className="w-6 h-6 text-[#00FFFF]" />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">{card.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{card.desc}</p>
              </div>
            </FadeIn>
          ))}
        </div>

        <FadeIn>
          <PulseButton 
            text="👉 📲 QUERO SABER O VALOR NO WHATSAPP" 
            onClick={onNavigate}
          />
        </FadeIn>
      </div>
    </section>

    {/* 4. Seção de Prova Social */}
    <section className="py-20 px-4 bg-slate-900/30">
      <div className="max-w-6xl mx-auto">
        <FadeIn>
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
            Resultados de quem já usa a tecnologia ao seu favor:
          </h2>
        </FadeIn>

        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              img: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=1000&auto=format&fit=crop",
              name: "Carlos M.",
              profit: "1.450,00",
              role: "Trader Iniciante"
            },
            {
              img: "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=1000&auto=format&fit=crop",
              name: "Fernanda S.",
              profit: "2.890,00",
              role: "Empresária"
            },
            {
              img: "https://images.unsplash.com/photo-1599566150163-29194dcaad36?q=80&w=1000&auto=format&fit=crop",
              name: "Ricardo L.",
              profit: "5.200,00",
              role: "Trader Profissional"
            }
          ].map((person, index) => (
            <FadeIn key={index} delay={index * 0.1}>
              <div className="flex flex-col items-center">
                <div className="w-full aspect-[9/16] max-w-[280px] bg-slate-800 rounded-3xl border-4 border-slate-700 shadow-2xl mb-6 relative overflow-hidden group">
                  {/* Person Image */}
                  <img 
                    src={person.img} 
                    alt={`Resultado de ${person.name}`}
                    className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:opacity-40 transition-opacity duration-500"
                    referrerPolicy="no-referrer"
                  />
                  
                  {/* Overlay Gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/60 to-transparent" />

                  {/* Content Overlay */}
                  <div className="absolute bottom-0 left-0 right-0 p-6 text-center">
                    <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-[#25D366]/20 backdrop-blur-sm mb-3 border border-[#25D366]/30">
                      <TrendingUp className="w-6 h-6 text-[#25D366]" />
                    </div>
                    
                    <div className="bg-slate-900/80 backdrop-blur-md rounded-xl p-4 border border-slate-700/50">
                      <p className="text-white font-bold text-lg">{person.name}</p>
                      <p className="text-slate-400 text-xs uppercase tracking-wider mb-2">{person.role}</p>
                      <div className="h-px w-full bg-slate-700/50 my-2" />
                      <p className="text-slate-400 text-xs">LUCRO DO DIA</p>
                      <p className="text-[#25D366] font-black text-2xl mt-1 drop-shadow-[0_0_10px_rgba(37,211,102,0.3)]">
                        + R$ {person.profit}
                      </p>
                    </div>
                  </div>

                  {/* Shine effect */}
                  <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                </div>
                
                <div className="flex gap-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star key={star} className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                  ))}
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>

    {/* 4.5. Seção de Taxa Simbólica (Filtro) */}
    <section className="py-20 px-4 bg-slate-900/40 border-y border-slate-800/50 relative overflow-hidden">
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <FadeIn>
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#25D366]/10 border border-[#25D366]/20 rounded-full mb-8">
              <Shield className="w-4 h-4 text-[#25D366]" />
              <span className="text-[#25D366] font-bold text-sm uppercase">Filtro de Comprometimento</span>
            </div>
            
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Por que cobramos uma taxa simbólica de <span className="text-[#25D366]">R$ 8,90</span>?
            </h2>
          </FadeIn>

          <FadeIn delay={0.1}>
            <div className="bg-slate-950 p-8 rounded-2xl border border-slate-800 shadow-xl max-w-3xl mx-auto relative overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-b from-[#25D366]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <div className="relative z-10">
                <p className="text-slate-300 text-lg leading-relaxed mb-6">
                  O <strong>IOSS-TRADING-IA 3.0</strong> não é um produto de massa. Oferecemos uma configuração personalizada e suporte VIP via WhatsApp.
                </p>
                <p className="text-slate-300 text-lg leading-relaxed mb-8">
                  Para garantir que nossa equipe consiga dar atenção total a quem realmente quer ter resultados, implementamos essa taxa simbólica. Ela serve exclusivamente para <strong>filtrar curiosos</strong> e cobrir custos básicos de servidor.
                </p>
                
                <div className="flex flex-col md:flex-row items-center justify-center gap-6 p-6 bg-slate-900 rounded-xl border border-slate-800">
                  <div className="text-center md:text-left">
                    <p className="text-slate-500 text-xs uppercase tracking-wider mb-1">Valor de Ativação</p>
                    <div className="flex items-baseline justify-center md:justify-start gap-1">
                      <span className="text-sm text-[#25D366] font-bold">R$</span>
                      <span className="text-4xl font-black text-white">8,90</span>
                      <span className="text-xs text-slate-500 font-normal ml-1">/ único</span>
                    </div>
                  </div>
                  <div className="hidden md:block w-px h-12 bg-slate-800"></div>
                  <div className="flex items-center gap-3 text-left">
                    <div className="w-10 h-10 rounded-full bg-[#25D366]/10 flex items-center justify-center shrink-0">
                      <CheckCircle2 className="w-5 h-5 text-[#25D366]" />
                    </div>
                    <span className="text-slate-300 text-sm font-medium">Acesso Vitalício ao Software<br/>+ Suporte VIP no WhatsApp</span>
                  </div>
                </div>
              </div>
            </div>
          </FadeIn>

          <FadeIn delay={0.2}>
            <div className="mt-10">
              <PulseButton 
                text="👉 GARANTIR MINHA VAGA AGORA" 
                subtext="Clique para liberar seu acesso imediato"
                onClick={onNavigate}
                className="max-w-xl"
              />
            </div>
          </FadeIn>
        </div>
      </section>

    {/* 5. Seção de Escassez e Fechamento */}
    <section className="py-20 px-4 relative overflow-hidden">
      {/* Background Accent */}
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-[#25D366]/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-4xl mx-auto text-center relative z-10">
        <FadeIn>
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-yellow-500/10 border border-yellow-500/20 rounded-full mb-8">
            <Clock className="w-4 h-4 text-yellow-500" />
            <span className="text-yellow-500 font-bold text-sm uppercase">Vagas Limitadas</span>
          </div>
          
          <h2 className="text-3xl md:text-5xl font-bold mb-8">
            Por que as vagas são limitadas?
          </h2>
        </FadeIn>

        <FadeIn delay={0.1}>
          <p className="text-lg md:text-xl text-slate-300 mb-10 leading-relaxed max-w-3xl mx-auto">
            Como o meu atendimento e configuração é feito de forma individual (no X1), eu não consigo atender centenas de pessoas por dia. Estou liberando apenas algumas licenças do <span className="text-[#00FFFF] font-bold">IOSS-TRADING-IA 3.0</span> hoje, para que eu possa dar suporte VIP pelo WhatsApp.
          </p>
        </FadeIn>

        <FadeIn delay={0.2}>
          <h3 className="text-2xl font-bold text-white mb-8">
            Você está a um clique de mudar o seu jogo no mercado.
          </h3>
          
          <PulseButton 
            text="👉 📲 FALAR COM UM ESPECIALISTA NO WHATSAPP AGORA" 
            className="py-6 text-xl md:text-2xl max-w-2xl"
            onClick={onNavigate}
          />
        </FadeIn>
      </div>
    </section>

    {/* 6. Rodapé (Footer) */}
    <footer className="bg-black py-12 px-4 border-t border-slate-900">
      <div className="max-w-6xl mx-auto text-center">
        <p className="text-slate-600 text-xs md:text-sm mb-4">
          Política de Privacidade | Termos de Uso
        </p>
        <p className="text-slate-700 text-[10px] md:text-xs max-w-3xl mx-auto leading-relaxed">
          AVISO LEGAL: Todas as estratégias e investimentos envolvem risco de perda. Nenhuma informação contida neste produto deve ser interpretada como uma garantia de resultados. Resultados passados não garantem resultados futuros.
        </p>
        <p className="text-slate-800 text-[10px] mt-8">
          © {new Date().getFullYear()} IOSS-TRADING-IA 3.0. Todos os direitos reservados.
        </p>
      </div>
    </footer>
  </div>
);

const ActivationPage = ({ onNavigate }: { onNavigate: () => void }) => (
  <div className="min-h-screen bg-slate-950 text-slate-100 font-sans flex items-center justify-center p-4">
    <div className="max-w-2xl w-full">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-slate-900 border border-slate-800 rounded-3xl p-8 md:p-12 shadow-2xl relative overflow-hidden"
      >
        {/* Warning Background */}
        <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-yellow-500 via-red-500 to-yellow-500" />
        
        <div className="flex flex-col items-center text-center mb-8">
          <motion.div 
            animate={{ 
              scale: [1, 1.1, 1],
              rotate: [0, 5, -5, 0]
            }}
            transition={{ 
              duration: 2,
              repeat: Infinity,
              repeatType: "loop"
            }}
            className="w-20 h-20 bg-yellow-500/10 rounded-full flex items-center justify-center mb-6"
          >
            <AlertTriangle className="w-10 h-10 text-yellow-500" />
          </motion.div>
          
          <h1 className="text-3xl md:text-4xl font-black text-white mb-4">
            VAGAS QUASE ESGOTADAS
          </h1>
          <p className="text-slate-400 text-lg">
            Comunicado importante sobre o seu acesso.
          </p>
        </div>

        <div className="space-y-4 text-slate-300 leading-relaxed mb-8">
          {[
            {
              icon: X,
              color: "text-red-500",
              bg: "bg-red-500/10",
              border: "border-red-500/20",
              title: "O Problema:",
              text: "Infelizmente, muitas pessoas estavam solicitando a ativação do software, mas acabavam não utilizando. Isso gerou um custo operacional altíssimo de servidores."
            },
            {
              icon: AlertTriangle,
              color: "text-yellow-500",
              bg: "bg-slate-800/50",
              border: "border-transparent",
              title: "A Consequência:",
              text: <>Devido a esse alto volume de usuários inativos ("curiosos"), <strong>nosso chip de processamento acabou caindo</strong> e tivemos prejuízo.</>
            },
            {
              icon: CheckCircle2,
              color: "text-[#25D366]",
              bg: "bg-[#25D366]/10",
              border: "border-[#25D366]/20",
              title: "A Solução (Filtro):",
              text: <>Para filtrar quem realmente quer lucrar, implementamos uma <strong>Taxa Simbólica</strong>. Ao confirmar, você libera acesso imediato ao Suporte, WhatsApp e Software.</>
            }
          ].map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 + (index * 0.15) }}
              className={`p-4 ${item.bg} border ${item.border} rounded-xl flex gap-4 items-start`}
            >
              <item.icon className={`w-6 h-6 ${item.color} shrink-0 mt-1`} />
              <p>
                <strong className={`${item.color.replace('text-', 'text-opacity-80 text-')} block mb-1`}>{item.title}</strong>
                {item.text}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Price Section with Animation */}
        <motion.div 
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.8, type: "spring" }}
          className="bg-slate-950/50 p-6 rounded-2xl border border-slate-800 text-center mb-8 relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-[#25D366]/5 animate-pulse" />
          <p className="text-slate-400 text-sm uppercase tracking-wider mb-2 relative z-10">Taxa Única de Ativação</p>
          <div className="flex items-center justify-center gap-2 text-[#25D366] relative z-10">
            <span className="text-2xl font-bold mt-2">R$</span>
            <span className="text-6xl font-black tracking-tighter drop-shadow-[0_0_25px_rgba(37,211,102,0.4)]">8,90</span>
          </div>
          <p className="text-slate-500 text-xs mt-2 relative z-10">Valor simbólico apenas para cobrir custos de servidor</p>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 }}
          className="space-y-4"
        >
          <PulseButton 
            text="PAGAR TAXA E LIBERAR ACESSO" 
            subtext="Acesso imediato ao WhatsApp e Suporte VIP"
            className="w-full text-xl py-5"
            onClick={onNavigate}
          />
          
          <div className="flex items-center justify-center gap-2 text-xs text-slate-500">
            <Lock className="w-3 h-3" />
            <span>Pagamento 100% Seguro e Processado Imediatamente</span>
          </div>
        </motion.div>
      </motion.div>
    </div>
  </div>
);

const PaymentPage = () => {
  const pixKey = "nathanramires01@gmail.com";
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(pixKey);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleWhatsApp = () => {
    window.open("https://wa.me/5551993701506?text=Ol%C3%A1%2C%20fiz%20o%20pagamento%20da%20taxa%20de%20ativa%C3%A7%C3%A3o%20do%20IOSS-TRADING-IA%203.0%2C%20segue%20o%20comprovante.", '_blank');
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans flex items-center justify-center p-4">
      <div className="max-w-md w-full">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-slate-900 border border-slate-800 rounded-3xl p-8 shadow-2xl relative overflow-hidden"
        >
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-[#25D366]/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle2 className="w-8 h-8 text-[#25D366]" />
            </div>
            <h1 className="text-2xl font-bold text-white mb-2">Quase lá!</h1>
            <p className="text-slate-400">Faça o pagamento via PIX para liberar seu acesso imediatamente.</p>
          </div>

          <div className="bg-slate-950 rounded-xl p-6 border border-slate-800 mb-8 space-y-4">
            <div>
              <p className="text-xs text-slate-500 uppercase tracking-wider mb-1">Chave PIX (Email)</p>
              <div className="flex items-center gap-2 bg-slate-900 p-3 rounded-lg border border-slate-800 group hover:border-[#25D366]/50 transition-colors">
                <code className="text-[#25D366] font-mono text-sm flex-1 truncate">{pixKey}</code>
                <button 
                  onClick={handleCopy}
                  className="p-2 hover:bg-slate-800 rounded-md transition-colors relative"
                >
                  {copied ? (
                    <CheckCircle2 className="w-4 h-4 text-[#25D366]" />
                  ) : (
                    <Copy className="w-4 h-4 text-slate-400 group-hover:text-white" />
                  )}
                  {copied && (
                    <span className="absolute -top-8 right-0 bg-[#25D366] text-slate-900 text-xs font-bold px-2 py-1 rounded shadow-lg">
                      Copiado!
                    </span>
                  )}
                </button>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-xs text-slate-500 uppercase tracking-wider mb-1">Nome</p>
                <p className="text-white font-medium">NATHAN RAMIRES</p>
              </div>
              <div>
                <p className="text-xs text-slate-500 uppercase tracking-wider mb-1">Banco</p>
                <p className="text-white font-medium">NUBANK</p>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-800">
              <div className="flex justify-between items-center">
                <span className="text-slate-400">Valor a pagar:</span>
                <span className="text-xl font-bold text-[#25D366]">R$ 8,90</span>
              </div>
            </div>
          </div>

          <PulseButton 
            text="ENVIAR COMPROVANTE SUPORTE" 
            subtext="Clique aqui após realizar o pagamento"
            onClick={handleWhatsApp}
            className="w-full"
          />
          
          <p className="text-center text-xs text-slate-500 mt-4">
            Chame e já envie o COMPROVANTE para facilitar o PROCESSO
          </p>
        </motion.div>
      </div>
    </div>
  );
};

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<'landing' | 'activation' | 'payment'>('landing');

  return (
    <AnimatePresence mode="wait">
      {currentScreen === 'landing' ? (
        <motion.div
          key="landing"
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.3 }}
        >
          <LandingPage onNavigate={() => setCurrentScreen('activation')} />
        </motion.div>
      ) : currentScreen === 'activation' ? (
        <motion.div
          key="activation"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.3 }}
        >
          <ActivationPage onNavigate={() => setCurrentScreen('payment')} />
        </motion.div>
      ) : (
        <motion.div
          key="payment"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3 }}
        >
          <PaymentPage />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
