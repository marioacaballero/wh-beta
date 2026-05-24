// WeHunterLanding.jsx
// Para usar en Claude / React / Vite.
// Requiere: npm install framer-motion lucide-react
// Tailwind debe estar configurado.
// Demo URL integrada: https://wehunterats.netlify.app/

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight, BarChart3, BrainCircuit, BriefcaseBusiness, Building2,
  CheckCircle2, Layers, Mail, Menu, MessageCircle, PhoneCall, ShieldCheck,
  Sparkles, Star, UserRoundSearch, Users, Workflow, X, Zap
} from "lucide-react";

const LINKS = {
  demo: "https://wehunterats.netlify.app/",
  agenda: "#agenda-ficticia",
  login: "#login-ficticio",
  empresa: "#registro-empresa-ficticio",
  recruiter: "#registro-recruiter-ficticio",
  candidato: "#registro-candidato-ficticio",
  email: "mailto:hola@we-hunter.com",
};

const ASSETS = {
  logo: "/assets/wehunter-logo.jpg",
  ecosystemCompany: "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=1200&q=85",
  ecosystemRecruiter: "https://images.unsplash.com/photo-1551836022-4c4c79ecde51?auto=format&fit=crop&w=1200&q=85",
  ecosystemTalent: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1200&q=85",
  cardCompany: "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1200&q=85",
  cardRecruiter: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=1200&q=85",
  cardTalent: "https://images.unsplash.com/photo-1543269865-cbf427effbad?auto=format&fit=crop&w=1200&q=85",
};

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

const previewScreens = [
  {
    kicker: "Hiring Workspace",
    title: "Búsqueda: Data Analyst Sr.",
    badge: "IA activa",
    note: "Talent Matcher IA sugiere priorizar perfiles con evidencia concreta en reporting ejecutivo, SQL avanzado y experiencia con equipos comerciales.",
    candidates: [
      { name: "Camila R.", skills: "SQL · Power BI · Inglés B2", score: 92 },
      { name: "Marcos L.", skills: "Python · ETL · Looker", score: 85 },
      { name: "Sofía T.", skills: "Analytics · Producto · SQL", score: 78 },
      { name: "Diego P.", skills: "BI · Stakeholders · Tableau", score: 71 },
      { name: "Laura M.", skills: "Looker Studio · CRM · SQL", score: 68 },
    ],
  },
  {
    kicker: "Pipeline inteligente",
    title: "Proceso: Customer Success Lead",
    badge: "4 etapas",
    note: "El workspace muestra avance por etapa, próximos pasos y alertas para no perder candidatos activos.",
    candidates: [
      { name: "Nuevo", skills: "18 perfiles cargados", score: 88 },
      { name: "Screening", skills: "9 perfiles en revisión", score: 74 },
      { name: "Entrevista", skills: "5 candidatos agendados", score: 63 },
      { name: "Shortlist", skills: "3 finalistas para cliente", score: 48 },
    ],
  },
  {
    kicker: "Shortlist explicada",
    title: "Reporte para empresa",
    badge: "Lista final",
    note: "Cada recomendación llega con fortalezas, riesgos y preguntas sugeridas para entrevista.",
    candidates: [
      { name: "Top match", skills: "Mayor ajuste técnico y disponibilidad", score: 94 },
      { name: "Perfil alternativo", skills: "Buen potencial, gap salarial", score: 83 },
      { name: "Perfil emergente", skills: "Menos seniority, alta proyección", score: 76 },
      { name: "Backup", skills: "Disponible inmediato", score: 69 },
    ],
  },
];

const Button = ({ children, href = "#", variant = "primary", className = "" }) => {
  const styles = {
    primary: "bg-[#5B22B6] text-white hover:bg-[#471793] shadow-[0_0_36px_rgba(91,34,182,0.22)]",
    secondary: "border border-white/15 bg-white/8 text-white hover:bg-white/14",
    light: "border border-slate-200 bg-white text-slate-950 hover:bg-slate-50",
  };

  return (
    <a href={href} target={href.startsWith("http") ? "_blank" : undefined} rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
      className={`inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-all duration-300 ${styles[variant] || styles.primary} ${className}`}>
      {children} <ArrowRight className="h-4 w-4" />
    </a>
  );
};

const BrandLogo = () => (
  <div className="flex items-center gap-3">
    <img src={ASSETS.logo} alt="WeHunter" className="h-10 w-auto rounded-md bg-white object-contain" />
  </div>
);

const Pill = ({ children }) => (
  <span className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-200 shadow-sm backdrop-blur">
    {children}
  </span>
);

const ImageFrame = ({ src, alt, className = "" }) => (
  <div className={`relative overflow-hidden rounded-[2rem] border border-white/12 bg-slate-900 shadow-2xl ${className}`}>
    <img src={src} alt={alt} className="h-full w-full object-cover" />
    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/16 via-transparent to-white/5" />
  </div>
);

const SectionHeader = ({ eyebrow, title, text, dark = true, align = "center" }) => (
  <div className={`mx-auto mb-12 max-w-3xl ${align === "center" ? "text-center" : "text-left"}`}>
    <p className={`mb-3 text-sm font-semibold uppercase tracking-[0.24em] ${dark ? "text-cyan-300" : "text-[#08B7C7]"}`}>{eyebrow}</p>
    <h2 className={`text-3xl font-semibold tracking-tight md:text-5xl ${dark ? "text-white" : "text-[#07111F]"}`}>{title}</h2>
    {text && <p className={`mt-5 text-lg leading-8 ${dark ? "text-slate-300" : "text-slate-600"}`}>{text}</p>}
  </div>
);

const EcosystemVisual = () => (
  <div className="relative min-h-[560px] overflow-hidden rounded-[2.6rem] border border-cyan-300/15 bg-[radial-gradient(circle_at_50%_20%,rgba(91,231,243,0.22),transparent_28%),linear-gradient(135deg,#07111F_0%,#0B2033_100%)] p-6 shadow-2xl shadow-slate-950/30">
    <svg className="pointer-events-none absolute inset-0 z-10 h-full w-full opacity-90" viewBox="0 0 900 560" fill="none">
      <path d="M185 315 C260 120 570 115 710 305" stroke="#5BE7F3" strokeWidth="4" strokeLinecap="round" strokeDasharray="14 14" />
      <path d="M185 365 C315 500 585 500 720 365" stroke="#5BE7F3" strokeWidth="4" strokeLinecap="round" />
    </svg>
    <motion.div animate={{ y: [0, -10, 0] }} transition={{ duration: 5.6, repeat: Infinity, ease: "easeInOut" }} className="absolute left-1/2 top-12 z-30 w-[44%] -translate-x-1/2">
      <div className="relative rounded-full bg-white p-2 shadow-2xl shadow-cyan-950/40">
        <ImageFrame src={ASSETS.ecosystemRecruiter} alt="Recruiters" className="aspect-square rounded-full border-0 shadow-none" />
        <div className="absolute -bottom-3 left-1/2 flex h-12 min-w-12 -translate-x-1/2 items-center justify-center rounded-full border border-cyan-300/30 bg-slate-950/90 px-4 py-3 text-cyan-200 shadow-xl backdrop-blur"><UserRoundSearch className="h-5 w-5" /></div>
      </div>
    </motion.div>
    <motion.div animate={{ y: [0, 8, 0] }} transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }} className="absolute bottom-20 left-7 z-20 w-[39%]">
      <div className="relative rounded-full bg-white p-2 shadow-2xl shadow-cyan-950/30">
        <ImageFrame src={ASSETS.ecosystemCompany} alt="Empresas" className="aspect-square rounded-full border-0 shadow-none" />
        <div className="absolute -bottom-2 left-1/2 flex h-12 min-w-12 -translate-x-1/2 items-center justify-center rounded-full border border-cyan-300/30 bg-slate-950/90 px-4 py-3 text-cyan-200 shadow-xl backdrop-blur"><Building2 className="h-5 w-5" /></div>
      </div>
    </motion.div>
    <motion.div animate={{ y: [0, 9, 0] }} transition={{ duration: 5.3, repeat: Infinity, ease: "easeInOut" }} className="absolute bottom-20 right-7 z-20 w-[39%]">
      <div className="relative rounded-full bg-white p-2 shadow-2xl shadow-cyan-950/30">
        <ImageFrame src={ASSETS.ecosystemTalent} alt="Candidatos" className="aspect-square rounded-full border-0 shadow-none" />
        <div className="absolute -bottom-2 left-1/2 flex h-12 min-w-12 -translate-x-1/2 items-center justify-center rounded-full border border-cyan-300/30 bg-slate-950/90 px-4 py-3 text-cyan-200 shadow-xl backdrop-blur"><Users className="h-5 w-5" /></div>
      </div>
    </motion.div>
  </div>
);

const AnimatedHiringPreview = () => {
  const [active, setActive] = useState(0);
  const screen = previewScreens[active];

  useEffect(() => {
    const timer = setInterval(() => setActive((current) => (current + 1) % previewScreens.length), 3600);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative">
      <div className="rounded-[2.4rem] border border-white/10 bg-white/[0.06] p-4 shadow-2xl shadow-black/40 backdrop-blur-xl">
        <div className="rounded-[1.8rem] bg-slate-950 p-5">
          <div className="mb-5 flex items-center justify-between gap-4">
            <div><p className="text-sm text-slate-400">{screen.kicker}</p><h3 className="text-xl font-semibold text-white md:text-2xl">{screen.title}</h3></div>
            <div className="rounded-full bg-cyan-300 px-3 py-1 text-xs font-bold text-slate-950">{screen.badge}</div>
          </div>
          <div className="mb-4 flex justify-center gap-2">
            {previewScreens.map((_, index) => (
              <button key={index} onClick={() => setActive(index)} className={`h-2 rounded-full transition-all ${index === active ? "w-8 bg-cyan-300" : "w-2 bg-white/20"}`} />
            ))}
          </div>
          <div className="max-h-[25rem] space-y-3 overflow-y-auto pr-1">
            {screen.candidates.map((item) => (
              <div key={item.name} className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
                <div className="flex items-center justify-between gap-4">
                  <div><p className="font-semibold text-white">{item.name}</p><p className="mt-1 text-sm text-slate-400">{item.skills}</p></div>
                  <div className="text-right"><p className="text-lg font-semibold text-cyan-300">{item.score}%</p><p className="text-xs text-slate-500">match</p></div>
                </div>
                <div className="mt-4 h-2 overflow-hidden rounded-full bg-white/10"><div className="h-full rounded-full bg-cyan-300" style={{ width: `${item.score}%` }} /></div>
              </div>
            ))}
          </div>
          <div className="mt-5 rounded-2xl border border-cyan-300/20 bg-cyan-300/10 p-4">
            <div className="flex gap-3"><Sparkles className="h-5 w-5 shrink-0 text-cyan-300" /><p className="text-sm leading-6 text-slate-200">{screen.note}</p></div>
          </div>
        </div>
      </div>
    </div>
  );
};

const FeatureCard = ({ icon: Icon, title, text }) => (
  <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-6 shadow-xl backdrop-blur">
    <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-cyan-300/15 text-[#08B7C7] ring-1 ring-cyan-300/20"><Icon className="h-6 w-6" /></div>
    <h3 className="mb-3 text-xl font-semibold text-white">{title}</h3>
    <p className="leading-7 text-slate-300">{text}</p>
  </div>
);

const AudienceCard = ({ icon: Icon, title, headline, text, cta, href, image, bullets }) => (
  <div className="group flex h-full flex-col overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-xl shadow-slate-200/60 transition hover:-translate-y-1 hover:shadow-2xl">
    <div className="relative h-56 overflow-hidden bg-slate-100">
      <img src={image} alt={title} className="h-full w-full object-cover" />
      <div className="absolute left-4 top-4 flex h-11 w-11 items-center justify-center rounded-2xl bg-white/90 text-[#08B7C7] shadow-lg backdrop-blur"><Icon className="h-6 w-6" /></div>
    </div>
    <div className="flex flex-1 flex-col p-7">
      <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[#08B7C7]">{title}</p>
      <h3 className="mt-3 text-2xl font-semibold leading-tight text-slate-950">{headline}</h3>
      <p className="mt-4 leading-7 text-slate-600">{text}</p>
      <div className="mt-6 space-y-3">
        {bullets.map((item) => <div key={item} className="flex gap-3 text-sm text-slate-700"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#08B7C7]" /><span>{item}</span></div>)}
      </div>
      <Button href={href} className="mt-8 self-start">{cta}</Button>
    </div>
  </div>
);

export default function WeHunterLanding() {
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems = [
    ["Ecosistema", "#ecosistema"], ["Problema", "#problema"], ["Solución", "#solucion"],
    ["Contratá talento", "#talento"], ["ATS + IA", "#ats"], ["Cómo funciona", "#modelo"],
  ];

  const solutionCards = [
    { icon: BriefcaseBusiness, title: "Marketplace de recruiters", text: "Empresas y recruiters independientes se encuentran en un entorno profesional, con perfiles, especialidades, reputación y oportunidades reales." },
    { icon: Workflow, title: "Hiring Workspace", text: "Un ATS liviano para ordenar búsquedas, candidatos, etapas, feedback, agenda, shortlists y reportes." },
    { icon: BrainCircuit, title: "Talent Matcher IA", text: "La IA analiza CVs, extrae skills, compara perfiles y ayuda a priorizar candidatos con explicaciones claras." },
    { icon: ShieldCheck, title: "Confianza y trazabilidad", text: "La IA recomienda, pero el criterio humano decide. El proceso queda más visible, medible y profesional." },
  ];

  const audiences = [
    { icon: Building2, title: "Para empresas", headline: "Contratá talento con más claridad y menos fricción.", text: "Accedé a recruiters validados, seguí tus búsquedas desde un solo lugar y recibí shortlists mejor organizadas.", cta: "Agendá una llamada", href: LINKS.agenda, image: ASSETS.cardCompany, bullets: ["Recruiters especializados", "Seguimiento del proceso", "Shortlists comparables"] },
    { icon: UserRoundSearch, title: "Para recruiters", headline: "Convertí tu experiencia en una propuesta profesional visible.", text: "Mostrá tu perfil, conectá con empresas, gestioná búsquedas y usá tecnología para trabajar mejor.", cta: "Quiero sumarme", href: LINKS.recruiter, image: ASSETS.cardRecruiter, bullets: ["Perfil profesional", "Oportunidades reales", "IA para tareas operativas"] },
    { icon: Users, title: "Para candidatos", headline: "Hacete visible para recruiters que están buscando hoy.", text: "Creá tu perfil, postulate a oportunidades reales y conectá con procesos activos.", cta: "Crear mi perfil", href: LINKS.candidato, image: ASSETS.cardTalent, bullets: ["Perfil único", "Procesos activos", "Más conexión con recruiters"] },
  ];

  return (
    <main className="min-h-screen overflow-hidden bg-slate-950 text-white">
      <button className="fixed bottom-5 right-5 z-50 flex items-center gap-3 rounded-full bg-[#25D366] px-4 py-3 text-sm font-semibold text-white shadow-2xl">WhatsApp</button>

      <header className="sticky top-0 z-40 border-b border-white/10 bg-slate-950/85 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">
          <BrandLogo />
          <nav className="hidden items-center gap-6 text-sm text-slate-300 lg:flex">
            {navItems.map(([label, href]) => <a key={label} href={href} className="transition hover:text-cyan-300">{label}</a>)}
          </nav>
          <div className="hidden items-center gap-3 lg:flex">
            <Button href={LINKS.login} variant="secondary">Ingresar</Button>
            <Button href={LINKS.demo}>Te mostramos la demo</Button>
          </div>
          <button className="rounded-full border border-white/10 p-2 lg:hidden" onClick={() => setMenuOpen((v) => !v)}>{menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}</button>
        </div>
        <AnimatePresence>
          {menuOpen && (
            <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden border-t border-white/10 bg-slate-950 lg:hidden">
              <div className="space-y-2 px-5 py-5">
                {navItems.map(([label, href]) => <a key={label} href={href} onClick={() => setMenuOpen(false)} className="block rounded-2xl px-4 py-3 text-slate-200 hover:bg-white/5">{label}</a>)}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <section className="relative z-10 overflow-hidden bg-[radial-gradient(circle_at_top_left,rgba(91,231,243,0.22),transparent_32%),linear-gradient(135deg,#07111F_0%,#0A1424_40%,#35106F_100%)]">
        <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 pb-20 pt-14 lg:grid-cols-[1.05fr_0.95fr] lg:px-8 lg:pb-28 lg:pt-20">
          <div>
            <div className="mb-7 flex flex-wrap gap-3"><Pill>Marketplace de recruiters</Pill><Pill>ATS colaborativo</Pill><Pill>Matching con IA</Pill></div>
            <h1 className="max-w-5xl text-5xl font-semibold tracking-tight text-white md:text-7xl">El recruiting 100% en un solo lugar.</h1>
            <p className="mt-7 max-w-2xl text-xl leading-9 text-slate-300">WeHunter conecta empresas, recruiters independientes, candidatos y herramientas con IA para gestionar procesos de selección reales, simples y profesionales.</p>
            <div className="mt-10 flex flex-col gap-4 sm:flex-row"><Button href={LINKS.demo}>Te mostramos la demo</Button><Button href={LINKS.agenda} variant="secondary">Agendá una llamada</Button></div>
          </div>
          <AnimatedHiringPreview />
        </div>
      </section>

      <section id="ecosistema" className="relative z-10 bg-[#F7F8FB] px-5 py-20 text-slate-950 lg:px-8 lg:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[0.88fr_1.12fr]">
          <div>
            <SectionHeader dark={false} align="left" eyebrow="Ecosistema WeHunter" title="Empresa, recruiters y candidatos conectados en un mismo flujo." text="Una plataforma que humaniza y ordena el proceso de selección, sin perder velocidad." />
            <div className="space-y-4">
              {["Empresas que necesitan contratar mejor.", "Recruiters independientes con más visibilidad y herramientas.", "Candidatos conectados con oportunidades reales."].map((item) => <div key={item} className="flex gap-3 rounded-2xl bg-white p-4 shadow-sm"><CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#08B7C7]" /><p className="text-slate-700">{item}</p></div>)}
            </div>
            <Button href={LINKS.demo} className="mt-8">Ver cómo conectamos el proceso</Button>
          </div>
          <EcosystemVisual />
        </div>
      </section>

      <section id="problema" className="relative z-10 border-y border-white/10 bg-slate-950 px-5 py-20 lg:px-8">
        <SectionHeader eyebrow="El problema" title="Contratar talento no debería ser una caja negra." text="Hoy muchas búsquedas se gestionan entre mails, planillas, chats y procesos poco visibles." />
        <div className="mx-auto grid max-w-6xl gap-4 md:grid-cols-3">
          {["Empresas con procesos lentos y costos altos", "Recruiters con trabajo disperso y poca visibilidad", "Candidatos que postulan y no saben qué pasa"].map((item) => <div key={item} className="rounded-3xl border border-white/10 bg-white/[0.04] p-6 text-center text-lg font-medium text-slate-200">{item}</div>)}
        </div>
      </section>

      <section id="solucion" className="relative z-10 overflow-hidden bg-[radial-gradient(circle_at_50%_0%,rgba(91,231,243,0.16),transparent_34%),linear-gradient(180deg,#07111F_0%,#0A1424_100%)] px-5 py-24 text-white lg:px-8">
        <SectionHeader eyebrow="La solución" title="Comunidad, tecnología e inteligencia artificial para contratar mejor." text="WeHunter no es solo un ATS. Es una plataforma que conecta oferta, demanda y operación de recruiting." />
        <div className="mx-auto grid max-w-7xl gap-5 md:grid-cols-2 lg:grid-cols-4">{solutionCards.map((card) => <FeatureCard key={card.title} {...card} />)}</div>
        <div className="mt-10 text-center"><Button href={LINKS.demo}>Conocé cómo funciona</Button></div>
      </section>

      <section id="talento" className="relative z-10 overflow-hidden bg-[radial-gradient(circle_at_50%_0%,rgba(91,231,243,0.14),transparent_36%),linear-gradient(180deg,#0A1424_0%,#07111F_100%)] px-5 py-24 text-white lg:px-8">
        <SectionHeader eyebrow="Contratá talento" title="Tres caminos conectados en una sola plataforma." text="Empresas, recruiters y candidatos trabajan en un mismo ecosistema." />
        <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-3">{audiences.map((card) => <AudienceCard key={card.title} {...card} />)}</div>
      </section>

      <section id="ats" className="relative z-10 bg-slate-950 px-5 py-24 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-10 rounded-[2.5rem] border border-white/10 bg-white/[0.04] p-6 md:p-12 lg:grid-cols-2">
          <div>
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.24em] text-cyan-300">ATS + Talent Matcher IA</p>
            <h2 className="text-3xl font-semibold tracking-tight text-white md:text-5xl">Un workspace para gestionar búsquedas y un motor de matching para decidir mejor.</h2>
            <p className="mt-6 text-lg leading-8 text-slate-300">El Hiring Workspace centraliza búsquedas, candidatos, etapas, feedback y shortlists.</p>
            <Button href={LINKS.demo} className="mt-8">Conocé más del producto</Button>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <FeatureCard icon={Layers} title="ATS liviano" text="Lo necesario para operar búsquedas sin complejidad innecesaria." />
            <FeatureCard icon={BrainCircuit} title="Matching IA" text="Análisis de CV, skills, gaps y ranking explicable." />
            <FeatureCard icon={BarChart3} title="Métricas" text="Seguimiento de estados, tiempos, fuentes y avance." />
            <FeatureCard icon={Zap} title="Automatización" text="Menos tareas manuales y más foco en conversaciones." />
          </div>
        </div>
      </section>

      <section id="modelo" className="relative z-10 bg-white px-5 py-24 text-slate-950 lg:px-8">
        <SectionHeader dark={false} eyebrow="Cómo funciona" title="Del pedido de búsqueda a la shortlist, con trazabilidad." text="Un flujo simple para que empresas y recruiters colaboren sin perder información." />
      </section>

      <section className="relative z-10 bg-slate-950 px-5 py-24 lg:px-8">
        <SectionHeader eyebrow="Diferencial" title="No es una agencia. No es solo un ATS. No es un job board." text="WeHunter combina lo mejor de cada modelo y elimina sus principales fricciones." />
        <div className="mt-10 text-center"><Button href={LINKS.demo}>Te mostramos la demo</Button></div>
      </section>
    </main>
  );
}
