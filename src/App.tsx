/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  CheckCircle2, 
  Globe, 
  CreditCard, 
  Truck, 
  TrendingUp, 
  Users, 
  ChevronDown, 
  Play,
  ArrowRight,
  Package,
  ShieldCheck,
  Zap,
  Star,
  AlertCircle,
  XCircle,
  Clock,
  Smartphone,
  Award,
  Cpu,
  Brain,
  Rocket,
  Check,
  X,
  MessageSquare,
  Quote,
  Layout,
  ShoppingCart,
  DollarSign,
  Facebook,
  Instagram,
  Mail
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// --- Components ---

const TopBar = () => (
  <div className="bg-[#00FF88] text-black py-2 px-4 text-center text-sm font-bold tracking-tight">
    Última oportunidade: Inscreva-se agora e aproveite a oferta exclusiva de encerramento!
  </div>
);

const Navbar = () => (
  <nav className="sticky top-0 w-full z-50 bg-black/80 backdrop-blur-md border-b border-white/10">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
      <motion.div 
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        className="flex items-center gap-2"
      >
        <div className="w-10 h-10 bg-[#00FF88] rounded-lg flex items-center justify-center">
          <Package className="w-6 h-6 text-black" />
        </div>
        <div className="flex flex-col leading-none">
          <span className="font-black text-xl tracking-tighter text-white uppercase">Importação</span>
          <span className="font-black text-xl tracking-tighter text-[#00FF88] uppercase">do Zero</span>
        </div>
      </motion.div>
      <div className="hidden md:flex items-center gap-8 text-xs font-bold uppercase tracking-widest text-white/60">
        <a href="#aprendizado" className="hover:text-[#00FF88] transition-colors">O que vais aprender</a>
        <a href="#formato" className="hover:text-[#00FF88] transition-colors">Formato</a>
        <a href="#publico" className="hover:text-[#00FF88] transition-colors">Para quem é</a>
      </div>
      <motion.a 
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        href="#preço" 
        className="bg-[#00FF88] text-black px-6 py-2.5 rounded-full font-black text-xs hover:bg-[#00CC66] transition-all shadow-lg shadow-[#00FF88]/20"
      >
        GARANTE A TUA VAGA
      </motion.a>
    </div>
  </nav>
);

const FAQItem = ({ question, answer }: { question: string, answer: string }) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="border-b border-white/10 py-6">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex justify-between items-center text-left focus:outline-none group"
      >
        <span className="text-xl font-bold text-white group-hover:text-[#00FF88] transition-colors">{question}</span>
        <motion.div 
          animate={{ rotate: isOpen ? 180 : 0 }}
          className={`w-8 h-8 rounded-full bg-white/5 flex items-center justify-center transition-all ${isOpen ? 'bg-[#00FF88] text-black' : 'text-white/40'}`}
        >
          <ChevronDown className="w-5 h-5" />
        </motion.div>
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <p className="mt-4 text-white/60 text-lg leading-relaxed">{answer}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const SocialFooter = () => (
  <footer className="py-20 bg-black border-t border-white/5">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-12 items-center mb-16">
        <div className="flex items-center gap-2 justify-center md:justify-start">
          <div className="w-10 h-10 bg-[#00FF88] rounded-lg flex items-center justify-center">
            <Package className="w-6 h-6 text-black" />
          </div>
          <div className="flex flex-col leading-none">
            <span className="font-black text-xl tracking-tighter text-white uppercase">Importação</span>
            <span className="font-black text-xl tracking-tighter text-[#00FF88] uppercase">do Zero</span>
          </div>
        </div>

        <div className="flex justify-center gap-6">
          <a href="https://www.facebook.com/estevesmuanza360" target="_blank" className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center hover:bg-[#00FF88] hover:text-black transition-all">
            <Facebook className="w-6 h-6" />
          </a>
          <a href="https://www.instagram.com/estevesmuanza360" target="_blank" className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center hover:bg-[#00FF88] hover:text-black transition-all">
            <Instagram className="w-6 h-6" />
          </a>
          <a href="https://wa.me/244930471214" target="_blank" className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center hover:bg-[#00FF88] hover:text-black transition-all">
            <MessageSquare className="w-6 h-6" />
          </a>
          <a href="mailto:estevesaugustomuanza@gmail.com" className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center hover:bg-[#00FF88] hover:text-black transition-all">
            <Mail className="w-6 h-6" />
          </a>
        </div>

        <div className="text-center md:text-right">
          <p className="text-white/40 text-xs font-bold uppercase tracking-widest mb-2">Contacto Direto</p>
          <p className="text-white font-black">+244 930 471 214</p>
          <p className="text-white/40 text-[10px] mt-1">estevesaugustomuanza@gmail.com</p>
        </div>
      </div>

      <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-white/5 gap-6">
        <div className="flex gap-8 text-[10px] font-bold uppercase tracking-widest text-white/20">
          <a href="#" className="hover:text-[#00FF88] transition-colors">Termos de Uso</a>
          <a href="#" className="hover:text-[#00FF88] transition-colors">Privacidade</a>
        </div>
        <p className="text-white/20 text-[10px] font-bold uppercase tracking-widest text-center">
          © 2026 Importação do Zero ao Profissional • Todos os Direitos Reservados
        </p>
      </div>
    </div>
  </footer>
);

// --- Main App ---

export default function App() {
  const [view, setView] = useState<'landing' | 'payment'>('landing');

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.5, ease: "easeOut" }
    }
  };

  if (view === 'payment') {
    return (
      <div className="min-h-screen bg-[#0A0A0A] font-sans text-white selection:bg-[#00FF88]/30 selection:text-[#00FF88] overflow-x-hidden">
        <TopBar />
        <nav className="sticky top-0 w-full z-50 bg-black/80 backdrop-blur-md border-b border-white/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
            <div className="flex items-center gap-2 cursor-pointer" onClick={() => setView('landing')}>
              <div className="w-10 h-10 bg-[#00FF88] rounded-lg flex items-center justify-center">
                <Package className="w-6 h-6 text-black" />
              </div>
              <div className="flex flex-col leading-none">
                <span className="font-black text-xl tracking-tighter text-white uppercase">Importação</span>
                <span className="font-black text-xl tracking-tighter text-[#00FF88] uppercase">do Zero</span>
              </div>
            </div>
            <button 
              onClick={() => setView('landing')}
              className="text-white/60 hover:text-[#00FF88] font-bold text-xs uppercase tracking-widest transition-colors flex items-center gap-2"
            >
              <ArrowRight className="w-4 h-4 rotate-180" /> Voltar
            </button>
          </div>
        </nav>

        <section className="py-20 px-4">
          <div className="max-w-3xl mx-auto">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center mb-16"
            >
              <h1 className="text-4xl lg:text-6xl font-black tracking-tighter mb-6 uppercase">
                MÉTODOS DE <span className="text-[#00FF88]">PAGAMENTO</span>
              </h1>
              <p className="text-white/60 text-lg">
                Escolha a forma mais conveniente para si e garanta o seu acesso imediato.
              </p>
            </motion.div>

            <div className="grid gap-6">
              {[
                { bank: "BANCO BAI", iban: "0040 0000 5544 3322 1100 1", titular: "ESTEVES MUANZA" },
                { bank: "BANCO BFA", iban: "0006 0000 9988 7766 5544 3", titular: "ESTEVES MUANZA" },
                { bank: "MULTICAIXA EXPRESS", iban: "930 471 214", titular: "ESTEVES MUANZA" }
              ].map((item, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="bg-white/5 p-8 rounded-3xl border border-white/10 hover:border-[#00FF88]/30 transition-all group"
                >
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                    <div>
                      <h3 className="text-[#00FF88] font-black text-xl mb-2 tracking-widest uppercase">{item.bank}</h3>
                      <p className="text-white/40 text-xs font-bold uppercase tracking-widest mb-4">Titular: {item.titular}</p>
                      <div className="bg-black/40 p-4 rounded-xl border border-white/5 font-mono text-lg tracking-wider text-white select-all">
                        {item.iban}
                      </div>
                    </div>
                    <button 
                      onClick={() => {
                        navigator.clipboard.writeText(item.iban);
                        alert('Copiado para a área de transferência!');
                      }}
                      className="bg-white/5 hover:bg-[#00FF88] hover:text-black p-4 rounded-xl transition-all flex items-center justify-center gap-2 font-bold text-xs uppercase tracking-widest"
                    >
                      Copiar
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="mt-16 p-10 bg-[#00FF88]/5 border border-[#00FF88]/20 rounded-[3rem] text-center"
            >
              <MessageSquare className="w-12 h-12 text-[#00FF88] mx-auto mb-6" />
              <h3 className="text-2xl font-black mb-4 uppercase tracking-tighter">ENVIO DE COMPROVATIVO</h3>
              <p className="text-white/60 mb-8 leading-relaxed">
                Após efetuar o pagamento, envie o comprovativo para o nosso WhatsApp para receber o acesso imediato ao curso.
              </p>
              <motion.a 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href="https://wa.me/244930471214?text=Olá,%20envio%20o%20comprovativo%20de%20pagamento%20do%20curso%20Importação%20do%20Zero." 
                target="_blank"
                className="inline-flex items-center gap-3 px-10 py-6 bg-[#00FF88] text-black rounded-2xl font-black text-xl shadow-2xl shadow-[#00FF88]/20"
              >
                ENVIAR NO WHATSAPP
              </motion.a>
              <p className="mt-6 text-white/40 font-bold text-sm tracking-widest">+244 930 471 214</p>
            </motion.div>
          </div>
        </section>

        <SocialFooter />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0A0A0A] font-sans text-white selection:bg-[#00FF88]/30 selection:text-[#00FF88] overflow-x-hidden">
      <TopBar />
      <nav className="sticky top-0 w-full z-50 bg-black/80 backdrop-blur-md border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-2"
          >
            <div className="w-10 h-10 bg-[#00FF88] rounded-lg flex items-center justify-center">
              <Package className="w-6 h-6 text-black" />
            </div>
            <div className="flex flex-col leading-none">
              <span className="font-black text-xl tracking-tighter text-white uppercase">Importação</span>
              <span className="font-black text-xl tracking-tighter text-[#00FF88] uppercase">do Zero</span>
            </div>
          </motion.div>
          <div className="hidden md:flex items-center gap-8 text-xs font-bold uppercase tracking-widest text-white/60">
            <a href="#aprendizado" className="hover:text-[#00FF88] transition-colors">O que vais aprender</a>
            <a href="#formato" className="hover:text-[#00FF88] transition-colors">Formato</a>
            <a href="#publico" className="hover:text-[#00FF88] transition-colors">Para quem é</a>
          </div>
          <motion.button 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setView('payment')}
            className="bg-[#00FF88] text-black px-6 py-2.5 rounded-full font-black text-xs hover:bg-[#00CC66] transition-all shadow-lg shadow-[#00FF88]/20"
          >
            GARANTE A TUA VAGA
          </motion.button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-20 pb-32 lg:pt-32 lg:pb-48 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div 
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="text-left"
            >
              <motion.div variants={itemVariants} className="flex items-center gap-2 mb-6">
                <div className="w-8 h-1 bg-[#00FF88]" />
                <span className="text-[#00FF88] font-black uppercase tracking-[0.2em] text-sm">Formador: Esteves Muanza</span>
              </motion.div>

              <motion.h1 
                variants={itemVariants}
                className="text-5xl lg:text-7xl font-black tracking-tighter text-white mb-8 leading-[0.95]"
              >
                CURSO EM VÍDEO – IMPORTAÇÃO DO <span className="text-[#00FF88]">ZERO AO PROFISSIONAL</span>
              </motion.h1>
              
              <motion.p 
                variants={itemVariants}
                className="text-xl text-white/60 mb-10 leading-relaxed font-medium max-w-xl"
              >
                A minha vida mudou no dia em que comecei a importar. Hoje, graças à importação, consigo gerar entre 80.000 Kz a 100.000 Kz por mês, trabalhando com estratégia e conhecimento. Não foi sorte, foi aprendizagem. E é isso que eu ensino.
              </motion.p>

              <div className="space-y-4 mb-10">
                <motion.div variants={itemVariants} className="flex items-center gap-3 text-white/80 font-bold">
                  <Check className="text-[#00FF88] w-5 h-5" /> Mais de 4 anos de experiência no mercado
                </motion.div>
                <motion.div variants={itemVariants} className="flex items-center gap-3 text-white/80 font-bold">
                  <Check className="text-[#00FF88] w-5 h-5" /> Importador ativo e vendedor
                </motion.div>
                <motion.div variants={itemVariants} className="flex items-center gap-3 text-white/80 font-bold">
                  <Check className="text-[#00FF88] w-5 h-5" /> Ensino prático, direto e sem complicações
                </motion.div>
              </div>

              <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-6 items-start">
                <motion.button 
                  whileHover={{ scale: 1.05, boxShadow: "0 20px 40px rgba(0, 255, 136, 0.2)" }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setView('payment')}
                  className="group px-8 py-5 bg-[#00FF88] text-black rounded-lg font-black text-lg transition-all flex items-center justify-center gap-3"
                >
                  ENTRA EM CONTACTO AGORA
                </motion.button>
              </motion.div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, ease: "easeOut" }}
              className="relative"
            >
              <div className="relative z-10 rounded-3xl overflow-hidden border border-white/10 shadow-2xl shadow-[#00FF88]/10">
                <img 
                  src="https://i.postimg.cc/PpmSytF7/Se-precisar-de-m.jpg" 
                  alt="Esteves Muanza" 
                  className="w-full h-auto object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute -top-10 -right-10 w-40 h-40 bg-[#00FF88]/20 rounded-full blur-[80px] -z-0" />
              <div className="absolute -bottom-10 -left-10 w-60 h-60 bg-blue-500/10 rounded-full blur-[100px] -z-0" />
            </motion.div>
          </div>
        </div>
        
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20 pointer-events-none" />
      </section>

      {/* Intro Section */}
      <section className="py-24 bg-[#0F0F0F] border-y border-white/5">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-16"
          >
            <h2 className="text-3xl lg:text-5xl font-black tracking-tighter mb-6">
              Queres começar a importar e vender produtos de fora <span className="text-[#00FF88]">sem cair em golpes?</span>
            </h2>
            <p className="text-lg text-white/60 max-w-3xl mx-auto leading-relaxed">
              Este curso em vídeo foi criado para iniciantes e empreendedores que querem aprender a importar com segurança, economizar dinheiro e transformar isso numa fonte de rendimento. Aqui não tem teoria chata — é passo a passo real, do jeito que eu faço.
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative aspect-video rounded-3xl overflow-hidden border border-white/10 group cursor-pointer shadow-2xl"
          >
            <img 
              src="https://picsum.photos/seed/video/1280/720" 
              alt="Video Thumbnail" 
              className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-black/40 flex items-center justify-center group-hover:bg-black/20 transition-all">
              <div className="w-20 h-20 bg-[#00FF88] rounded-full flex items-center justify-center shadow-2xl shadow-[#00FF88]/40 group-hover:scale-110 transition-transform">
                <Play className="w-8 h-8 text-black fill-current" />
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="mt-12"
          >
            <p className="text-2xl font-black text-white italic">
              “Quem aprende a importar, nunca mais depende só do salário.”
            </p>
          </motion.div>
        </div>
      </section>

      {/* Learning Section */}
      <section id="aprendizado" className="py-32 bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="relative rounded-3xl overflow-hidden border border-white/10">
                <img 
                  src="https://picsum.photos/seed/stress/800/800" 
                  alt="Importacao" 
                  className="w-full h-auto grayscale"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl lg:text-5xl font-black tracking-tighter mb-8 leading-tight">
                O QUE VAIS APRENDER
              </h2>
              
              <div className="mb-10">
                <h3 className="text-[#00FF88] font-black text-xl mb-4 uppercase tracking-widest">Plataformas de Compra</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex items-center gap-3 text-white/80 font-medium">
                    <Check className="text-[#00FF88] w-4 h-4" /> Como comprar no AliExpress
                  </div>
                  <div className="flex items-center gap-3 text-white/80 font-medium">
                    <Check className="text-[#00FF88] w-4 h-4" /> Negociar e importar no Alibaba
                  </div>
                  <div className="flex items-center gap-3 text-white/80 font-medium">
                    <Check className="text-[#00FF88] w-4 h-4" /> Como comprar no eBay
                  </div>
                  <div className="flex items-center gap-3 text-white/80 font-medium">
                    <Check className="text-[#00FF88] w-4 h-4" /> Como importar da Shein
                  </div>
                </div>
              </div>

              <div className="mb-12">
                <h3 className="text-[#00FF88] font-black text-xl mb-4 uppercase tracking-widest">Conteúdos do Curso</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-3 gap-x-6">
                  {[
                    "Como criar contas nas plataformas",
                    "Como escolher fornecedores confiáveis",
                    "Como identificar produtos lucrativos",
                    "Como pagar com segurança",
                    "Como evitar burlas",
                    "Como calcular custo real do produto",
                    "Como funciona o envio para Angola",
                    "Noções de desalfandegamento",
                    "Como revender e ter lucro",
                    "Erros comuns de iniciantes",
                    "Estratégias para crescer no negócio"
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-3 text-white/70 text-sm font-medium">
                      <Check className="text-[#00FF88] w-4 h-4 flex-shrink-0" /> {item}
                    </div>
                  ))}
                </div>
              </div>

              <motion.button 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setView('payment')}
                className="inline-block px-8 py-5 bg-[#00FF88] text-black rounded-lg font-black text-lg transition-all shadow-xl shadow-[#00FF88]/20"
              >
                GARANTE A TUA VAGA
              </motion.button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Bonus & Format Section */}
      <section id="formato" className="py-32 bg-[#0A0A0A] relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12">
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-white/5 p-12 rounded-[3rem] border border-white/10"
            >
              <div className="flex items-center gap-4 mb-8">
                <div className="w-14 h-14 bg-[#00FF88]/10 rounded-2xl flex items-center justify-center">
                  <CreditCard className="w-8 h-8 text-[#00FF88]" />
                </div>
                <h3 className="text-3xl font-black uppercase tracking-tighter">BÓNUS EXCLUSIVO</h3>
              </div>
              <h4 className="text-2xl font-black text-white mb-4">Conta Visa Digital</h4>
              <p className="text-white/60 text-lg leading-relaxed mb-6">
                Para poderes pagar nas plataformas internacionais sem depender de terceiros.
              </p>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="bg-white/5 p-12 rounded-[3rem] border border-white/10"
            >
              <div className="flex items-center gap-4 mb-8">
                <div className="w-14 h-14 bg-[#00FF88]/10 rounded-2xl flex items-center justify-center">
                  <Layout className="w-8 h-8 text-[#00FF88]" />
                </div>
                <h3 className="text-3xl font-black uppercase tracking-tighter">FORMATO DO CURSO</h3>
              </div>
              <div className="space-y-4">
                <div className="flex items-center gap-4 text-white/80 font-bold">
                  <Check className="text-[#00FF88] w-5 h-5" /> 100% em vídeo
                </div>
                <div className="flex items-center gap-4 text-white/80 font-bold">
                  <Check className="text-[#00FF88] w-5 h-5" /> Assiste no telemóvel ou computador
                </div>
                <div className="flex items-center gap-4 text-white/80 font-bold">
                  <Check className="text-[#00FF88] w-5 h-5" /> Acesso imediato após pagamento
                </div>
                <div className="flex items-center gap-4 text-white/80 font-bold">
                  <Check className="text-[#00FF88] w-5 h-5" /> Podes rever quantas vezes quiseres
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Target Audience Section */}
      <section id="publico" className="py-32 bg-black border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-20"
          >
            <h2 className="text-4xl lg:text-5xl font-black tracking-tighter mb-6 uppercase">
              PARA QUEM É ESTE CURSO?
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              "Quem quer começar a importar",
              "Quem quer abrir negócio",
              "Quem quer vender online",
              "Quem quer aprender sem depender de ninguém",
              "Jovens empreendedores",
              "Pessoas que querem uma renda extra"
            ].map((item, i) => (
              <motion.div 
                key={i} 
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className="bg-white/5 p-8 rounded-2xl border border-white/10 flex items-center justify-center text-center font-bold text-lg"
              >
                {item}
              </motion.div>
            ))}
          </div>

          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-24 p-10 bg-red-500/5 border border-red-500/20 rounded-3xl max-w-3xl mx-auto"
          >
            <div className="flex items-center justify-center gap-3 mb-4 text-red-500 font-black uppercase tracking-widest">
              <AlertCircle className="w-6 h-6" /> ATENÇÃO
            </div>
            <p className="text-white/70 text-lg leading-relaxed">
              Este curso não promete dinheiro fácil. Promete conhecimento real, prática e orientação para quem quer trabalhar sério.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Price Section */}
      <section id="preço" className="py-32 bg-[#0A0A0A] relative overflow-hidden">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white/5 p-16 rounded-[4rem] border border-white/10 shadow-2xl relative overflow-hidden"
          >
            <div className="absolute top-0 left-0 w-full h-1 bg-[#00FF88]" />
            
            <h2 className="text-3xl font-black uppercase tracking-widest mb-12 text-white/40">INVESTIMENTO</h2>
            
            <div className="mb-12">
              <p className="text-[#00FF88] text-sm font-black uppercase tracking-[0.3em] mb-4">Apenas</p>
              <div className="flex items-center justify-center gap-4">
                <span className="text-7xl lg:text-9xl font-black tracking-tighter text-white">20.000</span>
                <span className="text-3xl font-black text-[#00FF88]">Kz</span>
              </div>
              <p className="text-white/40 font-bold mt-4 uppercase tracking-widest">(Valor único – sem mensalidades)</p>
            </div>

            <div className="space-y-6 mb-12 max-w-md mx-auto">
              <div className="flex items-center gap-4 text-white/70 font-medium text-left">
                <Check className="text-[#00FF88] w-6 h-6 flex-shrink-0" /> Menos que uma encomenda errada…
              </div>
              <div className="flex items-center gap-4 text-white/70 font-medium text-left">
                <Check className="text-[#00FF88] w-6 h-6 flex-shrink-0" /> Pode mudar a tua forma de ganhar dinheiro
              </div>
            </div>

            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setView('payment')}
              className="inline-block w-full py-6 bg-[#00FF88] text-black rounded-xl font-black text-2xl transition-all shadow-2xl shadow-[#00FF88]/20"
            >
              GARANTE A TUA VAGA
            </motion.button>

            <div className="mt-12 flex flex-col gap-4">
              <p className="text-white/40 text-xs font-bold uppercase tracking-widest">COMO COMPRAR:</p>
              <div className="flex flex-wrap justify-center gap-6 text-sm font-black text-[#00FF88]">
                <span>Entra em contacto agora</span>
                <span>Garante a tua vaga</span>
                <span>Recebe acesso imediato</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <SocialFooter />
    </div>
  );
}
