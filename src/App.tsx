import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Link, useNavigate, useLocation } from "react-router-dom";
import { 
  Wrench, 
  MapPin, 
  Phone, 
  Star, 
  CheckCircle2, 
  Cpu, 
  ShieldCheck, 
  Clock, 
  ChevronRight, 
  Menu, 
  X, 
  MessageSquare,
  HelpCircle,
  ExternalLink,
  ChevronDown
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

// Link de Conversão do WhatsApp
const WHATSAPP_URL = "https://wa.me/5511995495987?text=Ol%C3%A1%2C+gostaria+de+agendar+um+diagn%C3%B3stico+automotivo+na+Monteiro+Centro+Automotivo.";

// Imagens Reais do Nicho com Query Específica
const IMAGES = {
  hero: "/images/img_1.jpg",
  diagnostico: "/images/img_2.jpg",
  freios: "/images/img_3.png",
  motor: "/images/img_4.jpg",
  suspensao: "/images/img_5.jpg",
  revisao: "/images/img_6.jpg"
};

// Componente de Botão Estilo shadcn/ui
interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  children: React.ReactNode;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className = '', variant = 'primary', size = 'md', children, ...props }, ref) => {
    const baseStyles = "inline-flex items-center justify-center font-display font-medium rounded-full transition-all duration-300 active:scale-95 disabled:opacity-50 disabled:pointer-events-none";
    
    const variants = {
      primary: "bg-carmine text-white hover:bg-carmine-hover hover:shadow-[0_0_20px_rgba(230,57,70,0.4)] border border-transparent",
      secondary: "bg-[#1E202B] text-white hover:bg-[#2A2D3D] border border-white/5",
      outline: "bg-transparent text-white border border-white/20 hover:bg-white/5 hover:border-white/40",
      ghost: "bg-transparent text-chrome hover:text-white hover:bg-white/5"
    };

    const sizes = {
      sm: "px-4 py-2 text-xs",
      md: "px-6 py-3 text-sm",
      lg: "px-8 py-4 text-base"
    };

    return (
      <button
        ref={ref}
        className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
        {...props}
      >
        {children}
      </button>
    );
  }
);
Button.displayName = "Button";

// Componente Navbar
function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const handleNavClick = (anchor: string) => {
    setIsOpen(false);
    if (location.pathname !== "/") {
      navigate("/");
      setTimeout(() => {
        const element = document.getElementById(anchor);
        if (element) element.scrollIntoView({ behavior: "smooth" });
      }, 300);
    } else {
      const element = document.getElementById(anchor);
      if (element) element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <nav className="fixed top-0 left-0 w-full z-50 glassmorphism border-b border-white/[0.04]">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-xl bg-carmine flex items-center justify-center shadow-[0_0_15px_rgba(230,57,70,0.3)] transition-transform duration-500 group-hover:rotate-12">
            <Wrench className="w-5 h-5 text-white" />
          </div>
          <div>
            <span className="font-display font-bold text-lg tracking-wider text-white block leading-none">MONTEIRO</span>
            <span className="text-[10px] text-carmine font-semibold tracking-widest block mt-1 uppercase">Centro Automotivo</span>
          </div>
        </Link>

        {/* Links Desktop */}
        <div className="hidden md:flex items-center gap-8">
          <button onClick={() => handleNavClick("home")} className="text-sm font-medium text-chrome hover:text-white transition-colors">Início</button>
          <button onClick={() => handleNavClick("diferenciais")} className="text-sm font-medium text-chrome hover:text-white transition-colors">Diferenciais</button>
          <button onClick={() => handleNavClick("servicos")} className="text-sm font-medium text-chrome hover:text-white transition-colors">Serviços</button>
          <button onClick={() => handleNavClick("sobre")} className="text-sm font-medium text-chrome hover:text-white transition-colors">Sobre</button>
          <button onClick={() => handleNavClick("faq")} className="text-sm font-medium text-chrome hover:text-white transition-colors">FAQ</button>
        </div>

        {/* Botão de Contato Desktop */}
        <div className="hidden md:flex items-center gap-4">
          <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
            <Button variant="primary" size="md" className="gap-2">
              <Phone className="w-4 h-4" />
              <span>Agendar via WhatsApp</span>
            </Button>
          </a>
        </div>

        {/* Toggle Mobile */}
        <button 
          onClick={() => setIsOpen(!isOpen)} 
          className="md:hidden p-2 text-chrome hover:text-white focus:outline-none"
          aria-label="Toggle Menu"
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Menu Mobile */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-obsidian border-b border-white/[0.08]"
          >
            <div className="px-6 py-6 flex flex-col gap-5">
              <button onClick={() => handleNavClick("home")} className="text-left text-base font-medium text-chrome py-1">Início</button>
              <button onClick={() => handleNavClick("diferenciais")} className="text-left text-base font-medium text-chrome py-1">Diferenciais</button>
              <button onClick={() => handleNavClick("servicos")} className="text-left text-base font-medium text-chrome py-1">Serviços</button>
              <button onClick={() => handleNavClick("sobre")} className="text-left text-base font-medium text-chrome py-1">Sobre</button>
              <button onClick={() => handleNavClick("faq")} className="text-left text-base font-medium text-chrome py-1">FAQ</button>
              
              <hr className="border-white/10" />

              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="w-full">
                <Button variant="primary" size="lg" className="w-full gap-2">
                  <Phone className="w-4 h-4" />
                  <span>Agendar via WhatsApp</span>
                </Button>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

// Card de Avaliação Glassmorphic
function ReviewGlassCard() {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 30, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ delay: 0.6, duration: 0.8, cubicBezier: [0.16, 1, 0.3, 1] }}
      className="absolute -bottom-6 -left-6 md:-left-10 z-20 glass-card p-5 rounded-2xl max-w-sm"
    >
      <div className="flex items-center gap-4">
        <div className="w-12 h-12 rounded-xl bg-yellow-500/10 border border-yellow-500/20 flex items-center justify-center shrink-0">
          <Star className="w-6 h-6 text-yellow-500 fill-yellow-500" />
        </div>
        <div>
          <div className="flex items-center gap-1">
            <span className="text-white font-display font-bold text-lg">4.9</span>
            <div className="flex text-yellow-500">
              <Star className="w-3.5 h-3.5 fill-current" />
              <Star className="w-3.5 h-3.5 fill-current" />
              <Star className="w-3.5 h-3.5 fill-current" />
              <Star className="w-3.5 h-3.5 fill-current" />
              <Star className="w-3.5 h-3.5 fill-current" />
            </div>
          </div>
          <p className="text-xs text-chrome-dark font-medium mt-1">
            Baseado em <span className="text-white font-semibold">107 avaliações</span> no Google
          </p>
        </div>
      </div>
      <div className="mt-3 pt-3 border-t border-white/[0.06] flex items-center justify-between">
        <span className="text-[10px] text-emerald-400 font-semibold tracking-wider uppercase flex items-center gap-1">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
          Destaque Local Santo André
        </span>
        <span className="text-[10px] text-chrome-dark">Google Maps</span>
      </div>
    </motion.div>
  );
}

// Seção Hero (Compacta & 100% Viewport)
function HeroSection() {
  return (
    <section id="home" className="h-screen w-full relative flex items-center pt-20 overflow-hidden">
      {/* Background glow effects */}
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-carmine/10 blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 w-[400px] h-[400px] rounded-full bg-carmine/5 blur-[150px] pointer-events-none"></div>
      
      <div className="max-w-7xl mx-auto px-6 w-full h-full flex flex-col md:grid md:grid-cols-12 md:gap-12 items-center justify-center py-4 md:py-0">
        
        {/* Conteúdo Texto */}
        <div className="col-span-12 md:col-span-7 flex flex-col justify-center text-left z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#1E202B] border border-white/5 w-fit mb-5"
          >
            <MapPin className="w-3.5 h-3.5 text-carmine" />
            <span className="text-xs text-white/90 font-medium tracking-wide">Vila Homero Thon, Santo André</span>
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl md:text-5xl font-bold tracking-tight text-white leading-[1.1] mb-5 font-display"
          >
            A Única Oficina Mecânica da <span className="text-carmine">Vila Homero Thon</span> que entrega Padrão Europeu em <span className="text-white relative inline-block">Santo André<span className="absolute bottom-1 left-0 w-full h-1 bg-carmine/35 rounded"></span></span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-sm md:text-base text-chrome-dark max-w-xl mb-7 leading-relaxed font-light"
          >
            Diagnóstico computadorizado de precisão, suspensão especial, freios de alta performance e injeção eletrônica. Tenha o máximo de rendimento e segurança no seu veículo com uma equipe de engenheiros práticos certificados.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto">
              <Button variant="primary" size="lg" className="w-full sm:w-auto gap-2">
                <MessageSquare className="w-5 h-5" />
                <span>Agendar Diagnóstico VIP</span>
              </Button>
            </a>
            <a href="#servicos" className="w-full sm:w-auto">
              <Button variant="outline" size="lg" className="w-full sm:w-auto">
                Ver Nossos Serviços
              </Button>
            </a>
          </motion.div>
        </div>

        {/* Conteúdo Imagem (Direita) */}
        <div className="hidden md:col-span-5 md:flex relative h-[75%] max-h-[500px] w-full items-center justify-center">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="relative w-full h-full rounded-2xl overflow-hidden border border-white/10 group shadow-[0_20px_50px_rgba(0,0,0,0.8)]"
          >
            {/* Overlay sutil */}
            <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-transparent to-transparent opacity-60 z-10"></div>
            <div className="absolute inset-0 bg-carmine/10 mix-blend-overlay group-hover:bg-transparent transition-all duration-700"></div>
            
            <img 
              src={IMAGES.hero} 
              alt="Mecânica Premium Monteiro" 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            
            <ReviewGlassCard />
          </motion.div>
        </div>

      </div>
    </section>
  );
}

// Seção Bento Box (Google Maps & Dominância Local)
function BentoSection() {
  return (
    <section id="diferenciais" className="py-24 bg-obsidian-light relative">
      <div className="max-w-7xl mx-auto px-6">
        
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs text-carmine font-semibold uppercase tracking-widest font-display">Tecnologia & Confiança</span>
          <h2 className="text-3xl md:text-4xl font-bold mt-2 font-display text-white">Dominância Local na Vila Homero Thon</h2>
          <p className="text-chrome-dark text-sm mt-3 font-light">
            Entenda por que a Monteiro Centro Automotivo é a referência número um de quem valoriza o próprio carro em Santo André.
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* Card Principal - O Mapa (Esquerda) */}
          <div className="col-span-1 lg:col-span-7 rounded-3xl overflow-hidden border border-white/5 shadow-2xl relative min-h-[350px] lg:min-h-[450px]">
            <iframe 
              className="absolute inset-0 w-full h-full border-0 grayscale opacity-80 hover:grayscale-0 hover:opacity-100 transition-all duration-700" 
              loading="lazy" 
              src="https://maps.google.com/maps?q=-23.673082,-46.500423&z=15&output=embed"
              title="Monteiro Centro Automotivo Localização"
            ></iframe>
            {/* Floating location card */}
            <div className="absolute bottom-4 left-4 right-4 glassmorphism p-4 rounded-xl flex items-center justify-between z-10">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-carmine/10 flex items-center justify-center shrink-0">
                  <MapPin className="w-4 h-4 text-carmine" />
                </div>
                <div>
                  <h4 className="text-xs text-white font-bold leading-none font-display">Av. Valentim Magalhães, 356</h4>
                  <span className="text-[10px] text-chrome-dark font-medium mt-1 block">Vila Homero Thon, Santo André - SP</span>
                </div>
              </div>
              <a 
                href="https://maps.google.com/?q=Av.+Valentim+Magalhães,+356+-+Vila+Homero+Thon,+Santo+André+-+SP" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="text-[10px] text-carmine font-semibold hover:underline flex items-center gap-1"
              >
                <span>Rotas</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>

          {/* Card Venda Agressiva (Direita) */}
          <div className="col-span-1 lg:col-span-5 rounded-3xl border border-white/5 bg-obsidian-card p-8 lg:p-10 flex flex-col justify-between relative overflow-hidden group">
            {/* Background pattern */}
            <div className="absolute -right-20 -bottom-20 w-60 h-60 rounded-full bg-carmine/5 blur-[80px] pointer-events-none group-hover:bg-carmine/10 transition-all duration-500"></div>
            
            <div>
              <div className="flex text-yellow-500 mb-6">
                <Star className="w-5 h-5 fill-current" />
                <Star className="w-5 h-5 fill-current" />
                <Star className="w-5 h-5 fill-current" />
                <Star className="w-5 h-5 fill-current" />
                <Star className="w-5 h-5 fill-current" />
              </div>
              <h3 className="text-2xl font-bold font-display leading-tight text-white mb-4">
                Por que a Monteiro Centro Automotivo domina o mercado em Santo André
              </h3>
              <p className="text-sm text-chrome-dark leading-relaxed font-light mb-6">
                Combinamos tecnologia de diagnóstico alemã de última geração com o atendimento familiar tradicional. Nossos clientes desfrutam de total transparência: enviamos relatórios fotográficos e em vídeo diretamente no seu WhatsApp para cada detalhe do orçamento. Sem taxas surpresas, sem substituição de peças desnecessárias.
              </p>
            </div>

            <div className="space-y-3.5">
              <div className="flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 text-carmine shrink-0" />
                <span className="text-xs font-semibold text-white">Mecânicos Altamente Treinados & Certificados</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 text-carmine shrink-0" />
                <span className="text-xs font-semibold text-white">Scanners Diagnósticos Alemães & Italianos</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 text-carmine shrink-0" />
                <span className="text-xs font-semibold text-white">Garantia Estendida de Serviços e Peças</span>
              </div>
            </div>
          </div>

        </div>

        {/* Pequenos Cards Adicionais do Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
          
          <div className="glass-card p-6 rounded-2xl flex items-start gap-4">
            <div className="w-10 h-10 rounded-xl bg-carmine/10 flex items-center justify-center shrink-0 border border-carmine/20">
              <Cpu className="w-5 h-5 text-carmine" />
            </div>
            <div>
              <h4 className="text-sm font-bold font-display text-white">Diagnóstico Computadorizado</h4>
              <p className="text-xs text-chrome-dark font-light mt-1.5 leading-relaxed">
                Leitura eletrônica de módulos de injeção e sensores com relatórios gráficos imediatos.
              </p>
            </div>
          </div>

          <div className="glass-card p-6 rounded-2xl flex items-start gap-4">
            <div className="w-10 h-10 rounded-xl bg-carmine/10 flex items-center justify-center shrink-0 border border-carmine/20">
              <ShieldCheck className="w-5 h-5 text-carmine" />
            </div>
            <div>
              <h4 className="text-sm font-bold font-display text-white">Transparência Digital</h4>
              <p className="text-xs text-chrome-dark font-light mt-1.5 leading-relaxed">
                Orçamentos justos com fotos e vídeos explicativos do estado real das peças direto no WhatsApp.
              </p>
            </div>
          </div>

          <div className="glass-card p-6 rounded-2xl flex items-start gap-4">
            <div className="w-10 h-10 rounded-xl bg-carmine/10 flex items-center justify-center shrink-0 border border-carmine/20">
              <Clock className="w-5 h-5 text-carmine" />
            </div>
            <div>
              <h4 className="text-sm font-bold font-display text-white">Atendimento Agendado</h4>
              <p className="text-xs text-chrome-dark font-light mt-1.5 leading-relaxed">
                Agendamento de horário personalizado para evitar esperas e otimizar o seu dia.
              </p>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}

// Seção de Serviços Premium
function ServicesSection() {
  const services = [
    {
      title: "Diagnóstico Avançado OBD-II",
      description: "Varredura completa de injeção eletrônica, câmbio automático, ABS e sistemas de segurança passiva com equipamentos de alta tecnologia.",
      image: IMAGES.diagnostico
    },
    {
      title: "Sistemas de Freios Premium",
      description: "Manutenção completa de discos, pastilhas, fluido de freio de alta temperatura e sangria computadorizada para frenagens seguras.",
      image: IMAGES.freios
    },
    {
      title: "Mecânica de Alta Performance",
      description: "Ajustes de motor, retífica de cabeçote, troca de correias e manutenção geral para garantir máxima cavalaria e durabilidade.",
      image: IMAGES.motor
    },
    {
      title: "Suspensão Especializada",
      description: "Troca de amortecedores, molas, bandejas e buchas de poliuretano ou originais para estabilidade absoluta e conforto.",
      image: IMAGES.suspensao
    },
    {
      title: "Revisão Preventiva Premium",
      description: "Checklist de 50 itens incluindo fluidos, filtros, velas e ignição para viagens sem surpresas desagradáveis.",
      image: IMAGES.revisao
    }
  ];

  return (
    <section id="servicos" className="py-24 bg-obsidian relative">
      <div className="max-w-7xl mx-auto px-6">
        
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
          <div>
            <span className="text-xs text-carmine font-semibold uppercase tracking-widest font-display">Alta Mecânica</span>
            <h2 className="text-3xl md:text-4xl font-bold mt-2 font-display text-white">Nossos Serviços Mecânicos</h2>
          </div>
          <p className="text-chrome-dark text-sm font-light max-w-md mt-4 md:mt-0">
            Oferecemos uma gama completa de soluções mecânicas focadas na precisão diagnóstica e peças originais.
          </p>
        </div>

        {/* Grid de Serviços */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((svc, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="glass-card p-4 rounded-3xl flex flex-col justify-between group glass-card-hover"
            >
              <div>
                {/* Imagem do Serviço */}
                <div className="w-full h-48 rounded-2xl overflow-hidden border border-white/5 relative mb-5">
                  <img 
                    src={svc.image} 
                    alt={svc.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-obsidian-card via-transparent to-transparent opacity-80"></div>
                </div>

                <h3 className="text-lg font-bold font-display text-white mb-2 group-hover:text-carmine transition-colors">
                  {svc.title}
                </h3>
                <p className="text-xs text-chrome-dark leading-relaxed font-light">
                  {svc.description}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-white/[0.04] flex items-center justify-between">
                <span className="text-[10px] text-chrome-dark font-medium">Categoria Premium</span>
                <a 
                  href={WHATSAPP_URL} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs text-carmine font-semibold group-hover:translate-x-1 transition-transform"
                >
                  <span>Orçamento</span>
                  <ChevronRight className="w-4 h-4" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}

// Seção Sobre / Prova Social Avançada
function AboutSection() {
  return (
    <section id="sobre" className="py-24 bg-obsidian-light relative">
      <div className="max-w-7xl mx-auto px-6">
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          {/* Coluna Texto */}
          <div>
            <span className="text-xs text-carmine font-semibold uppercase tracking-widest font-display">Nossa História</span>
            <h2 className="text-3xl md:text-4xl font-bold mt-2 font-display text-white mb-6">
              Compromisso Monteiro Centro Automotivo
            </h2>
            <p className="text-sm text-chrome-dark leading-relaxed font-light mb-6">
              Nascemos em Santo André com um objetivo claro: resgatar a confiança na prestação de serviços mecânicos. Sabemos o quão estressante pode ser o momento de levar o carro à oficina. É por isso que eliminamos todas as dúvidas do processo.
            </p>
            <p className="text-sm text-chrome-dark leading-relaxed font-light mb-8">
              Na Monteiro, cada automóvel é tratado com protocolos rigorosos de engenharia, maquinário atualizado anualmente e peças com garantia de fábrica. Localizados estrategicamente na Av. Valentim Magalhães, somos a escolha número um dos motoristas mais exigentes do ABC Paulista.
            </p>

            {/* Grid Métricas */}
            <div className="grid grid-cols-2 gap-6 pt-6 border-t border-white/5">
              <div>
                <span className="block text-3xl font-bold font-display text-white leading-none">4.9<span className="text-carmine">/5</span></span>
                <span className="block text-xs text-chrome-dark font-medium mt-1">Nota no Google Maps</span>
              </div>
              <div>
                <span className="block text-3xl font-bold font-display text-white leading-none">107+</span>
                <span className="block text-xs text-chrome-dark font-medium mt-1">Clientes Satisfeitos</span>
              </div>
            </div>
          </div>

          {/* Coluna Depoimentos Reais */}
          <div className="space-y-6">
            
            <div className="glass-card p-6 rounded-2xl border border-white/5 relative">
              <div className="flex items-center gap-1 text-yellow-500 mb-3.5">
                <Star className="w-4 h-4 fill-current" />
                <Star className="w-4 h-4 fill-current" />
                <Star className="w-4 h-4 fill-current" />
                <Star className="w-4 h-4 fill-current" />
                <Star className="w-4 h-4 fill-current" />
              </div>
              <p className="text-xs text-chrome font-light italic leading-relaxed mb-4">
                "Excelente atendimento! Fizeram um diagnóstico preciso que duas outras oficinas da região não conseguiram identificar. Preço justo e envio de vídeos mostrando o defeito."
              </p>
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-white font-display">Marcos S. Santos</span>
                <span className="text-[10px] text-chrome-dark">Cliente Fiat Pulse</span>
              </div>
            </div>

            <div className="glass-card p-6 rounded-2xl border border-white/5 relative">
              <div className="flex items-center gap-1 text-yellow-500 mb-3.5">
                <Star className="w-4 h-4 fill-current" />
                <Star className="w-4 h-4 fill-current" />
                <Star className="w-4 h-4 fill-current" />
                <Star className="w-4 h-4 fill-current" />
                <Star className="w-4 h-4 fill-current" />
              </div>
              <p className="text-xs text-chrome font-light italic leading-relaxed mb-4">
                "Fui super bem recebida. Explicaram detalhadamente os serviços e enviaram o orçamento pelo WhatsApp com total clareza. Recomendo muito!"
              </p>
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-white font-display">Juliana Albuquerque</span>
                <span className="text-[10px] text-chrome-dark">Cliente Honda Civic</span>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}

// Item FAQ com Accordion
interface FAQItemProps {
  question: string;
  answer: string;
}

function FAQItem({ question, answer }: FAQItemProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border-b border-white/5 py-4">
      <button 
        onClick={() => setIsOpen(!isOpen)} 
        className="w-full flex items-center justify-between text-left font-display font-medium text-white hover:text-carmine transition-colors py-2"
      >
        <span className="text-sm md:text-base">{question}</span>
        <ChevronDown className={`w-4 h-4 text-chrome shrink-0 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
      </button>
      
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <p className="text-xs md:text-sm text-chrome-dark leading-relaxed font-light pt-2 pb-4">
              {answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// Seção FAQ
function FAQSection() {
  const faqs = [
    {
      question: "Como funciona a aprovação de orçamentos?",
      answer: "Após o diagnóstico detalhado, geramos um orçamento digital e enviamos fotos ou vídeos via WhatsApp explicando quais itens necessitam de atenção imediata ou preventiva. Só executamos os serviços após sua total autorização por escrito."
    },
    {
      question: "Qual a garantia dos serviços e peças na Monteiro?",
      answer: "Trabalhamos com garantia legal e estendida. Todos os serviços mecânicos possuem 3 meses de garantia de mão de obra. As peças originais ou homologadas possuem garantia de fábrica que pode variar de 6 meses a 1 ano."
    },
    {
      question: "Vocês atendem carros importados ou premium?",
      answer: "Sim. Nosso centro automotivo possui scanners avançados compatíveis com veículos importados nacionais e importados de marcas premium como BMW, Mercedes, Audi, Volvo, Land Rover, além de toda linha nacional."
    },
    {
      question: "Preciso agendar antes de ir ou posso levar direto?",
      answer: "Recomendamos fortemente o agendamento prévio via WhatsApp para garantir o seu horário de atendimento e evitar esperas desnecessárias, mas também atendemos urgências em horário comercial."
    }
  ];

  return (
    <section id="faq" className="py-24 bg-obsidian relative">
      <div className="max-w-4xl mx-auto px-6">
        
        <div className="text-center mb-16">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-carmine/10 border border-carmine/20 mb-4">
            <HelpCircle className="w-6 h-6 text-carmine" />
          </div>
          <h2 className="text-3xl font-bold font-display text-white">Dúvidas Frequentes</h2>
          <p className="text-chrome-dark text-sm mt-3 font-light">
            Encontre respostas rápidas para as principais dúvidas sobre o nosso atendimento mecânico.
          </p>
        </div>

        <div className="glass-card p-6 md:p-8 rounded-3xl border border-white/5">
          {faqs.map((faq, i) => (
            <FAQItem key={i} question={faq.question} answer={faq.answer} />
          ))}
        </div>

      </div>
    </section>
  );
}

// Seção CTA de Fechamento (Alta Conversão)
function ClosingCTA() {
  return (
    <section className="py-20 bg-gradient-to-b from-obsidian to-obsidian-light relative overflow-hidden border-t border-white/5">
      {/* Glow effects */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[300px] rounded-full bg-carmine/10 blur-[130px] pointer-events-none"></div>

      <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
        <span className="text-xs text-carmine font-semibold uppercase tracking-widest font-display block mb-3">Atendimento VIP</span>
        <h2 className="text-3xl md:text-5xl font-bold font-display text-white leading-tight mb-5">
          Pronto para dar o cuidado que o seu veículo merece?
        </h2>
        <p className="text-sm md:text-base text-chrome-dark max-w-xl mx-auto mb-8 font-light leading-relaxed">
          Agende seu diagnóstico hoje mesmo na Monteiro Centro Automotivo e sinta a diferença de um serviço com padrão europeu em Santo André.
        </p>

        <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="inline-block w-full sm:w-auto">
          <Button variant="primary" size="lg" className="w-full sm:w-auto gap-3 text-base shadow-[0_10px_30px_rgba(230,57,70,0.3)]">
            <Phone className="w-5 h-5" />
            <span>Falar com Especialista no WhatsApp</span>
          </Button>
        </a>

        <div className="flex flex-col sm:flex-row justify-center items-center gap-6 mt-10 text-xs text-chrome-dark font-medium">
          <span className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            Orçamento Rápido sem Compromisso
          </span>
          <span className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            Suporte imediato via WhatsApp
          </span>
        </div>
      </div>
    </section>
  );
}

// Componente Footer
function Footer() {
  return (
    <footer className="bg-obsidian-card border-t border-white/[0.04] pt-16 pb-8 relative">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-12 gap-10 mb-12">
        
        {/* Info da Oficina */}
        <div className="md:col-span-4 flex flex-col gap-4">
          <Link to="/" className="flex items-center gap-3 w-fit">
            <div className="w-10 h-10 rounded-xl bg-carmine flex items-center justify-center">
              <Wrench className="w-5 h-5 text-white" />
            </div>
            <div>
              <span className="font-display font-bold text-lg tracking-wider text-white block leading-none">MONTEIRO</span>
              <span className="text-[10px] text-carmine font-semibold tracking-widest block mt-1 uppercase">Centro Automotivo</span>
            </div>
          </Link>
          <p className="text-xs text-chrome-dark leading-relaxed font-light mt-2 max-w-sm">
            Especialistas em injeção eletrônica, diagnóstico computadorizado avançado, freios e suspensão na Vila Homero Thon, Santo André - SP.
          </p>
        </div>

        {/* Endereço & Maps */}
        <div className="md:col-span-5 flex flex-col gap-4">
          <h4 className="text-xs font-bold text-white uppercase tracking-widest font-display">Localização & Contato</h4>
          <div className="space-y-3.5 mt-2">
            <div className="flex items-start gap-3">
              <MapPin className="w-4.5 h-4.5 text-carmine shrink-0 mt-0.5" />
              <div>
                <p className="text-xs text-chrome font-medium">Av. Valentim Magalhães, 356</p>
                <p className="text-[10px] text-chrome-dark mt-0.5">Vila Homero Thon, Santo André - SP, 09120-000</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Phone className="w-4.5 h-4.5 text-carmine shrink-0" />
              <div>
                <a href="tel:+5511995495987" className="text-xs text-chrome hover:text-carmine transition-colors font-medium">11 99549-5987</a>
              </div>
            </div>
          </div>
        </div>

        {/* Links Rápidos */}
        <div className="md:col-span-3 flex flex-col gap-4">
          <h4 className="text-xs font-bold text-white uppercase tracking-widest font-display">Links Úteis</h4>
          <ul className="space-y-3.5 mt-2 text-xs font-medium text-chrome-dark">
            <li><Link to="/politica-de-privacidade" className="hover:text-carmine transition-colors">Política de Privacidade</Link></li>
            <li><a href="https://maps.google.com/?q=Av.+Valentim+Magalhães,+356+-+Vila+Homero+Thon,+Santo+André+-+SP" target="_blank" rel="noopener noreferrer" className="hover:text-carmine transition-colors flex items-center gap-1">Ver no Google Maps <ExternalLink className="w-3 h-3" /></a></li>
            <li><a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="hover:text-carmine transition-colors">Fale Conosco</a></li>
          </ul>
        </div>

      </div>

      <div className="max-w-7xl mx-auto px-6 pt-8 border-t border-white/[0.04] flex flex-col sm:flex-row justify-between items-center gap-4 text-center sm:text-left">
        <p className="text-[10px] text-chrome-dark font-light">
          &copy; {new Date().getFullYear()} Monteiro Centro Automotivo. Todos os direitos reservados.
        </p>
        <p className="text-[10px] text-chrome-dark font-light">
          Desenvolvido com padrão premium em 2026.
        </p>
      </div>
    </footer>
  );
}

// Componente da Página Inicial Completa
function LandingPage() {
  return (
    <>
      <Navbar />
      <HeroSection />
      <BentoSection />
      <ServicesSection />
      <AboutSection />
      <FAQSection />
      <ClosingCTA />
      <Footer />
    </>
  );
}

// Componente de Política de Privacidade
function PrivacyPolicyPage() {
  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="bg-obsidian min-h-screen text-chrome">
      <Navbar />
      <div className="max-w-4xl mx-auto px-6 py-32">
        <h1 className="text-3xl md:text-4xl font-bold font-display text-white mb-8">Política de Privacidade</h1>
        <div className="space-y-6 text-sm text-chrome-dark leading-relaxed font-light">
          <p>
            A sua privacidade é de extrema importância para nós. No <strong>Monteiro Centro Automotivo</strong>, respeitamos a sua privacidade em relação a qualquer informação que possamos coletar em nosso site.
          </p>
          <h2 className="text-xl font-bold font-display text-white mt-8">1. Coleta de Informações</h2>
          <p>
            Solicitamos informações pessoais (como nome, telefone e WhatsApp) apenas quando realmente precisamos delas para lhe fornecer um atendimento personalizado ou agendar diagnósticos mecânicos. Fazemo-lo por meios justos e legais, com o seu conhecimento e consentimento.
          </p>
          <h2 className="text-xl font-bold font-display text-white mt-8">2. Uso das Informações</h2>
          <p>
            As informações coletadas são utilizadas exclusivamente para viabilizar o agendamento de serviços, comunicação de orçamentos e esclarecimento de dúvidas sobre os atendimentos. Não compartilhamos informações de identificação pessoal publicamente ou com terceiros, exceto quando exigido por lei.
          </p>
          <h2 className="text-xl font-bold font-display text-white mt-8">3. Segurança</h2>
          <p>
            Protegemos os dados armazenados dentro de meios comercialmente aceitáveis para evitar perdas e roubos, bem como acesso, divulgação, cópia, uso ou modificação não autorizados.
          </p>
          <h2 className="text-xl font-bold font-display text-white mt-8">4. Links Externos</h2>
          <p>
            O nosso site pode ter links para sites externos, como o Google Maps ou o próprio WhatsApp API, que não são operados por nós. Fique ciente de que não temos controle sobre o conteúdo e práticas desses sites e não podemos aceitar responsabilidade por suas respectivas políticas de privacidade.
          </p>
          <p className="mt-12 text-xs text-chrome-dark">
            Esta política é atualizada e válida a partir de Junho de 2026.
          </p>
          <div className="pt-6">
            <Link to="/">
              <Button variant="outline">Voltar para a Página Inicial</Button>
            </Link>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}

// Componente Principal com Roteador
export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/politica-de-privacidade" element={<PrivacyPolicyPage />} />
      </Routes>
    </Router>
  );
}
