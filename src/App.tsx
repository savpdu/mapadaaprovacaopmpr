import React, { useEffect, useState } from 'react';
import {
  AlertTriangle,
  ArrowDown,
  ArrowRight,
  Award,
  BookOpen,
  Calendar,
  Check,
  CheckCircle2,
  Clock,
  FileText,
  Highlighter,
  Lock,
  Printer,
  ShieldCheck,
  Smartphone,
  Target,
  XCircle,
} from 'lucide-react';
import {
  BONUS_LISTA,
  DETALHES_MATERIAIS,
  MAPAS_AMOSTRA,
  SITE_CONFIG,
} from './config/siteConfig';
import {
  buildCheckoutUrl,
  initMetaPixel,
  scrollToSection,
  trackInitiateCheckout,
} from './utils/tracking';
import {
  BonusMockup,
  CompleteBundleMockup,
  EbookPrincipalMockup,
} from './components/Mockups';
import { MapCarousel } from './components/MapCarousel';
import { DetailCarousel } from './components/DetailCarousel';
import { LightboxModal, LightboxSlide } from './components/LightboxModal';
import { FaqAccordion, LegalInfoModal, LegalModalType } from './components/FaqAndModals';
import { ReviewsOrGallerySection } from './components/ReviewsOrGallerySection';
import { BeforeAfterMapSlider } from './components/BeforeAfterMapSlider';

const MATERIAS_PROPOSTAS = [
  'Língua Portuguesa',
  'Matemática e raciocínio lógico',
  'Direito Constitucional',
  'Direitos Humanos',
  'Informática',
  'História',
  'Geografia',
  'Legislação específica',
  'Outros conteúdos pertinentes à preparação',
];

const PUBLICO_ALVO = [
  'Pretende prestar o concurso da Polícia Militar do Paraná.',
  'Deseja iniciar a preparação antes da publicação do edital.',
  'Tem dificuldade para entender conteúdos muito extensos.',
  'Trabalha durante o dia e possui pouco tempo para estudar.',
  'Prefere aprender com mapas, exemplos e explicações visuais.',
  'Precisa revisar conteúdos de maneira organizada.',
  'Está começando a preparação e não sabe por onde estudar.',
];

export default function App() {
  const [lightboxState, setLightboxState] = useState<{
    slides: LightboxSlide[];
    index: number;
  } | null>(null);
  const [legalModal, setLegalModal] = useState<LegalModalType>(null);
  const [showMobileStickyCta, setShowMobileStickyCta] = useState(false);

  useEffect(() => {
    initMetaPixel(true);
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      const ofertasEl = document.getElementById('ofertas');
      let nearOffers = false;
      if (ofertasEl) {
        const rect = ofertasEl.getBoundingClientRect();
        nearOffers = rect.top < window.innerHeight * 0.85 && rect.bottom > 80;
      }
      setShowMobileStickyCta(y > 520 && !nearOffers);
    };
    onScroll();
    let frame = 0;
    const scheduleScroll = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => { frame = 0; onScroll(); });
    };
    window.addEventListener('scroll', scheduleScroll, { passive: true });
    return () => { window.removeEventListener('scroll', scheduleScroll); cancelAnimationFrame(frame); };
  }, []);

  const openMapLightbox = (index: number) => {
    const slides: LightboxSlide[] = MAPAS_AMOSTRA.map((m) => ({
      title: `${m.numero} — ${m.titulo}`,
      subtitle: m.materia,
      imageSrc: m.imageSrc,
      caption: m.resumo,
    }));
    setLightboxState({ slides, index });
  };

  const openDetailLightbox = (index: number) => {
    const slides: LightboxSlide[] = DETALHES_MATERIAIS.map((d) => ({
      title: `${d.etiqueta} — ${d.titulo}`,
      subtitle: d.origem,
      imageSrc: d.imageSrc,
      caption: d.descricao,
    }));
    setLightboxState({ slides, index });
  };

  const upgradeDialog = React.useRef<HTMLDialogElement>(null);

  const handleCheckoutClick = (
    plan: 'Plano Básico' | 'Plano Completo',
    baseUrl: string,
    price: number
  ) => {
    if (plan === 'Plano Básico' && !upgradeDialog.current?.open) {
      const dialog = upgradeDialog.current;
      if (!dialog) return;
      dialog.querySelectorAll<HTMLImageElement>('img[data-upgrade-image]').forEach(img => {
        if (!img.getAttribute('src')) img.src = '/previews/v1/bonus/' + img.dataset.upgradeImage + '.webp';
      });
      dialog.showModal();
      return;
    }
    upgradeDialog.current?.close();
    trackInitiateCheckout(plan, price);
    const finalUrl = buildCheckoutUrl(baseUrl);
    window.setTimeout(() => {
      window.location.href = finalUrl;
    }, 150);
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#222222] pb-20 md:pb-0">
      {/* 3. FAIXA SUPERIOR */}
      <div className="bg-[#302B23] text-white border-b-2 border-[#D9B65D]">
        <div className="max-w-6xl mx-auto px-4 py-2.5 flex items-center justify-center gap-2 text-center">
          <Calendar className="w-4 h-4 text-[#D9B65D] shrink-0" aria-hidden="true" />
          <p className="text-[11px] sm:text-xs font-semibold tracking-[0.08em] uppercase text-[#F5F0E5]">
            PREPARAÇÃO ANTECIPADA PARA O CONCURSO PMPR 2027
          </p>
        </div>
      </div>

      <main className="flex-1">
        {/* 4. HERO — PRIMEIRA DOBRA */}
        <section className="bg-gradient-to-b from-[#FAF7F0] via-[#FBF9F4] to-white pt-7 pb-12 sm:pt-10 sm:pb-16 px-4 border-b border-[#897653]/15">
          <div className="max-w-5xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-[8px] bg-[#302B23] text-[#D9B65D] text-[11px] font-bold tracking-[0.12em] uppercase">
              <Target className="w-3.5 h-3.5" aria-hidden="true" />
              <span>MATERIAL VISUAL PRÉ-EDITAL</span>
            </div>

            <h1 className="mt-4 font-display font-extrabold text-[40px] sm:text-[54px] lg:text-[62px] leading-[1.02] tracking-tight text-[#302B23] text-balance max-w-4xl mx-auto">
              Mapa Visual de Aprovação{' '}
              <span className="text-[#897653] underline decoration-[#D9B65D] decoration-4 underline-offset-4">
                PMPR 2027
              </span>
            </h1>

            <p className="mt-4 text-base sm:text-xl font-semibold text-[#302B23] max-w-3xl mx-auto leading-snug text-balance">
              Encontre o assunto, entenda a explicação e veja como aplicar nos exemplos para a prova.
            </p>

            {/* Capa / Mockup principal enviado para a Hero */}
            <div className="mt-6 max-w-3xl mx-auto">
              <div className="rounded-[18px] overflow-hidden border border-[#897653]/25 bg-[#0C1C36] shadow-[0_18px_40px_-14px_rgba(48,43,35,0.35)]">
                <img
                  src="/assets/aistudio/hero-960.webp"
                  srcSet="/assets/aistudio/hero-640.webp 640w, /assets/aistudio/hero-960.webp 960w, /assets/aistudio/hero-1280.webp 1280w"
                  sizes="(min-width: 800px) 768px, calc(100vw - 32px)"
                  width={1376}
                  height={768}
                  alt="Mapa Visual de Aprovação PMPR 2027 — Capa do e-book, celular e folhas de mapas visuais"
                  className="w-full h-auto block object-contain"
                  loading="eager"
                  fetchPriority="high"
                  decoding="async"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>

            <p className="mt-6 text-sm sm:text-base text-[#4A443B] max-w-2xl mx-auto leading-relaxed">
              Estude os principais conteúdos da preparação para a Polícia Militar do Paraná com{' '}
              <strong className="text-[#302B23]">mapas visuais</strong>,{' '}
              <strong className="text-[#302B23]">explicações simplificadas</strong>,{' '}
              <strong className="text-[#302B23]">exemplos práticos</strong> e{' '}
              <strong className="text-[#302B23]">exercícios de fixação</strong>, sem se perder em apostilas extensas e conteúdos desorganizados.
            </p>

            {/* Lista de destaques com ícones verdes */}
            <ul className="mt-4 max-w-xl mx-auto grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5 text-left text-sm sm:text-[15px] text-[#222222] bg-white/90 border border-[#897653]/20 rounded-[14px] p-4 sm:p-5 shadow-xs">
              {[
                'Mapas visuais organizados por matéria.',
                'Conteúdo direto ao ponto.',
                'Regras, conceitos e exemplos explicados.',
                'Alertas e exercícios de fixação.',
                'Material digital para estudar e imprimir.',
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5 sm:last:col-span-2">
                  <CheckCircle2
                    className="w-5 h-5 text-[#16803C] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span className="font-medium text-[#302B23]">{item}</span>
                </li>
              ))}
            </ul>

            {/* CTA Principal do Hero */}
            <div className="mt-6 max-w-md mx-auto">
              <button
                type="button"
                onClick={() => scrollToSection('ofertas')}
                className="w-full py-4 px-6 rounded-[14px] bg-[#16803C] hover:bg-[#126A31] active:scale-[0.99] text-white font-display font-bold text-xl sm:text-2xl tracking-wide uppercase shadow-[0_10px_24px_-6px_rgba(22,128,60,0.45)] transition-all flex items-center justify-center gap-2.5 cursor-pointer min-h-[56px]"
              >
                <span>QUERO COMEÇAR A ESTUDAR</span>
                <ArrowDown className="w-5 h-5" aria-hidden="true" />
              </button>

              <p className="mt-3 text-xs sm:text-sm font-medium text-[#897653] flex items-center justify-center gap-2 flex-wrap">
                <span>Compra segura</span>
                <span aria-hidden="true">|</span>
                <span>Material digital</span>
                <span aria-hidden="true">|</span>
                <span>Garantia de 7 dias</span>
              </p>
            </div>
          </div>
        </section>

        {/* 5. BLOCO DE OPORTUNIDADE DO CONCURSO */}
        <section data-deferred-section="" className="bg-[#302B23] text-white py-11 sm:py-14 px-4 border-y-2 border-[#D9B65D]/40">
          <div className="max-w-5xl mx-auto">
            <div className="text-center max-w-2xl mx-auto">
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-white tracking-tight text-balance">
                A preparação começa antes do edital
              </h2>
            </div>

            <div className="mt-7 grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="rounded-[14px] bg-[#3B352B] border border-[#D9B65D]/45 p-5 text-center shadow-sm">
                <div className="font-display font-extrabold text-3xl sm:text-4xl text-[#D9B65D] tabular-nums">
                  1.000 vagas previstas
                </div>
                <div className="mt-1 text-xs text-[#F5F0E5]/80">Expectativa preliminar</div>
              </div>

              <div className="rounded-[14px] bg-[#3B352B] border border-[#D9B65D]/45 p-5 text-center shadow-sm">
                <div className="font-display font-extrabold text-3xl sm:text-4xl text-[#D9B65D]">
                  Banca FGV
                </div>
                <div className="mt-1 text-xs text-[#F5F0E5]/80">Referência de preparação</div>
              </div>

              <div className="rounded-[14px] bg-[#3B352B] border border-[#D9B65D]/45 p-5 text-center shadow-sm">
                <div className="font-display font-extrabold text-3xl sm:text-4xl text-[#D9B65D] tabular-nums">
                  Edital previsto para 2027
                </div>
                <div className="mt-1 text-xs text-[#F5F0E5]/80">Janela para base sólida</div>
              </div>
            </div>

            <div className="mt-6 max-w-3xl mx-auto text-center space-y-2">
              <p className="text-sm sm:text-base text-[#F5F0E5] leading-relaxed">
                Começar a preparação antecipadamente permite <strong className="text-white">organizar os estudos</strong>, construir uma <strong className="text-white">base de conhecimento</strong> e chegar à publicação do edital com mais familiaridade com os conteúdos.
              </p>
              <p className="text-xs text-[#F5F0E5]/70">
                Essas informações são previsões preliminares e devem ser conferidas com a publicação oficial do edital do concurso.
              </p>
            </div>
          </div>
        </section>

        {/* 6. PRIMEIRO CARROSSEL — VEJA O MATERIAL POR DENTRO */}
        <section data-deferred-section="" className="py-12 sm:py-16 px-4 bg-white" aria-labelledby="carrossel-mapas-titulo">
          <div className="max-w-6xl mx-auto">
            <div className="text-center max-w-3xl mx-auto mb-8">
              <p className="text-xs font-bold tracking-[0.12em] uppercase text-[#897653]">
                Veja o material por dentro
              </p>
              <h2
                id="carrossel-mapas-titulo"
                className="mt-1.5 font-display font-bold text-3xl sm:text-4xl text-[#302B23] tracking-tight text-balance"
              >
                Veja como estudar fica mais simples quando o conteúdo é organizado visualmente
              </h2>
              <p className="mt-2.5 text-sm sm:text-base text-[#4A443B]">
                Cada mapa foi desenvolvido para apresentar o assunto de maneira clara, organizada e fácil de consultar.
              </p>
            </div>

            <MapCarousel
              onSelectMap={openMapLightbox}
              isLightboxOpen={lightboxState !== null}
            />

            <div className="mt-6 text-center space-y-4">
              <p className="text-sm font-medium text-[#897653]">
                Arraste para o lado e conheça alguns dos mapas visuais. Toque em qualquer folha para ampliar.
              </p>
              <div className="max-w-md mx-auto">
                <button
                  type="button"
                  onClick={() => scrollToSection('ofertas')}
                  className="w-full py-4 px-6 rounded-[14px] bg-[#16803C] hover:bg-[#126A31] text-white font-display font-bold text-xl tracking-wide uppercase shadow-md transition-colors cursor-pointer min-h-[52px]"
                >
                  QUERO TER ACESSO AO MATERIAL
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* 7. BLOCO — O MAPA VISUAL POSSUI */}
        <section data-deferred-section="" className="py-12 sm:py-16 px-4 bg-[#FAF7F0] border-y border-[#897653]/15">
          <div className="max-w-5xl mx-auto">
            <div className="text-center max-w-2xl mx-auto mb-9">
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#302B23] tracking-tight text-balance">
                Tudo organizado para você entender, memorizar e revisar
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
              {/* CARD 01 */}
              <article className="rounded-[16px] bg-white border border-[#897653]/25 shadow-xs overflow-hidden flex flex-col">
                <div className="h-[220px] sm:h-[240px] bg-[#F5F0E5] p-4 flex items-center justify-center relative overflow-hidden border-b border-[#897653]/15">
                  <div className="relative flex items-center justify-center w-full h-full">
                    <img
                      src="/previews/v1/mapas/mapa-004.webp" width={1819} height={2572}
                      alt="Folha real do Mapa 004"
                      className="h-[185px] w-auto rounded-md shadow-md border border-[#302B23]/15 -rotate-6 -translate-x-5"
                      loading="lazy"
                    />
                    <img
                      src="/previews/v1/mapas/mapa-001.webp" width={1819} height={2572}
                      alt="Folha real do Mapa 001"
                      className="h-[192px] w-auto rounded-md shadow-lg border border-[#302B23]/20 rotate-4 translate-x-5 relative z-10"
                      loading="lazy"
                    />
                  </div>
                </div>
                <div className="p-5 sm:p-6">
                  <div className="text-xs font-bold uppercase tracking-wider text-[#897653]">
                    01 · Estrutura Visual
                  </div>
                  <h3 className="mt-1 font-display font-bold text-2xl text-[#302B23]">
                    Mapas visuais prontos
                  </h3>
                  <p className="mt-2 text-sm sm:text-[15px] text-[#4A443B] leading-relaxed">
                    Não perca tempo criando resumos do zero. Encontre os assuntos <strong className="text-[#302B23]">organizados visualmente</strong> para facilitar a leitura e a revisão.
                  </p>
                </div>
              </article>

              {/* CARD 02 */}
              <article className="rounded-[16px] bg-white border border-[#897653]/25 shadow-xs overflow-hidden flex flex-col">
                <div className="h-[220px] sm:h-[240px] bg-[#F5F0E5] p-4 flex items-center justify-center border-b border-[#897653]/15">
                  <img
                    src="/previews/v1/crops/conceito-chave.webp"
                    alt="Recorte real de explicação simplificada do Mapa 001"
                    className="max-h-full max-w-full object-contain rounded-lg shadow-sm"
                    loading="lazy"
                  />
                </div>
                <div className="p-5 sm:p-6">
                  <div className="text-xs font-bold uppercase tracking-wider text-[#897653]">
                    02 · Clareza na Leitura
                  </div>
                  <h3 className="mt-1 font-display font-bold text-2xl text-[#302B23]">
                    Explicações simplificadas
                  </h3>
                  <p className="mt-2 text-sm sm:text-[15px] text-[#4A443B] leading-relaxed">
                    Entenda conceitos, regras e exceções com uma <strong className="text-[#302B23]">linguagem direta</strong>, exemplos práticos e destaques visuais.
                  </p>
                </div>
              </article>

              {/* CARD 03 */}
              <article className="rounded-[16px] bg-white border border-[#897653]/25 shadow-xs overflow-hidden flex flex-col">
                <div className="h-[220px] sm:h-[240px] bg-[#F5F0E5] p-4 flex items-center justify-center border-b border-[#897653]/15">
                  <img
                    src="/previews/v1/crops/alerta-prova.webp"
                    alt="Recorte real do quadro Alerta de Prova"
                    className="max-h-full max-w-full object-contain rounded-lg shadow-sm"
                    loading="lazy"
                  />
                </div>
                <div className="p-5 sm:p-6">
                  <div className="text-xs font-bold uppercase tracking-wider text-[#B91C1C]">
                    03 · Atenção às Pegadinhas
                  </div>
                  <h3 className="mt-1 font-display font-bold text-2xl text-[#302B23]">
                    Alertas de prova
                  </h3>
                  <p className="mt-2 text-sm sm:text-[15px] text-[#4A443B] leading-relaxed">
                    Revise detalhes importantes, <strong className="text-[#302B23]">erros comuns</strong> e diferenças entre conceitos que podem gerar confusão.
                  </p>
                </div>
              </article>

              {/* CARD 04 */}
              <article className="rounded-[16px] bg-white border border-[#897653]/25 shadow-xs overflow-hidden flex flex-col">
                <div className="h-[220px] sm:h-[240px] bg-[#F5F0E5] p-4 flex items-center justify-center border-b border-[#897653]/15">
                  <img
                    src="/previews/v1/crops/exercicios-gabarito-01.webp"
                    alt="Recorte real da seção Exercícios de Fixação e Gabarito"
                    className="max-h-full max-w-full object-contain rounded-lg shadow-sm"
                    loading="lazy"
                  />
                </div>
                <div className="p-5 sm:p-6">
                  <div className="text-xs font-bold uppercase tracking-wider text-[#16803C]">
                    04 · Prática Imediata
                  </div>
                  <h3 className="mt-1 font-display font-bold text-2xl text-[#302B23]">
                    Exercícios de fixação
                  </h3>
                  <p className="mt-2 text-sm sm:text-[15px] text-[#4A443B] leading-relaxed">
                    Coloque o conhecimento em prática com <strong className="text-[#302B23]">questões rápidas</strong> e gabaritos comentados.
                  </p>
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* 8. BLOCO — MÉTODO DE ESTUDO VISUAL */}
        <section data-deferred-section="" className="py-12 sm:py-16 px-4 bg-[#F5F0E5]">
          <div className="max-w-5xl mx-auto">
            <div className="text-center max-w-2xl mx-auto mb-9">
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#302B23] tracking-tight text-balance">
                Um método simples de estudar em 3 passos
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-3 items-stretch">
              {/* PASSO 01 */}
              <div className="relative flex flex-col md:flex-row items-center gap-3">
                <div className="w-full h-full rounded-[16px] bg-white border border-[#897653]/25 p-5 shadow-xs flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-bold tracking-wider uppercase text-[#897653]">
                        PASSO 01 — ENCONTRE
                      </span>
                      <BookOpen className="w-5 h-5 text-[#302B23]" aria-hidden="true" />
                    </div>
                    <p className="mt-2.5 text-sm text-[#4A443B] leading-relaxed">
                      Localize rapidamente o assunto que precisa estudar ou revisar.
                    </p>
                  </div>
                  <div className="mt-4 rounded-lg bg-[#FAF7F0] p-2.5 border border-[#897653]/15 flex items-center gap-3">
                    <img
                      src="/previews/v1/mapas/mapa-004.webp" width={1819} height={2572}
                      alt="Página do mapa de Segurança Pública"
                      className="w-11 h-15 object-cover rounded border border-[#302B23]/15 shrink-0"
                      loading="lazy"
                    />
                    <div className="text-xs text-[#302B23] font-medium leading-snug">
                      Índice por disciplina e tema direto na folha.
                    </div>
                  </div>
                </div>
                <ArrowRight
                  className="hidden md:block w-6 h-6 text-[#897653] shrink-0"
                  aria-hidden="true"
                />
                <ArrowDown className="md:hidden w-5 h-5 text-[#897653]" aria-hidden="true" />
              </div>

              {/* PASSO 02 */}
              <div className="relative flex flex-col md:flex-row items-center gap-3">
                <div className="w-full h-full rounded-[16px] bg-white border border-[#897653]/25 p-5 shadow-xs flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-bold tracking-wider uppercase text-[#897653]">
                        PASSO 02 — ENTENDA
                      </span>
                      <Highlighter className="w-5 h-5 text-[#D9B65D]" aria-hidden="true" />
                    </div>
                    <p className="mt-2.5 text-sm text-[#4A443B] leading-relaxed">
                      Leia os conceitos, observe os destaques e compreenda as regras através dos exemplos.
                    </p>
                  </div>
                  <div className="mt-4 rounded-lg bg-[#FAF7F0] p-2.5 border border-[#897653]/15 flex items-center gap-3">
                    <img
                      src="/previews/v1/crops/conceito-chave.webp"
                      alt="Destaque amarelo em regra do mapa"
                      className="w-14 h-14 object-cover rounded border border-[#302B23]/15 shrink-0"
                      loading="lazy"
                    />
                    <div className="text-xs text-[#302B23] font-medium leading-snug">
                      Marca-texto visual e quadros de comparação.
                    </div>
                  </div>
                </div>
                <ArrowRight
                  className="hidden md:block w-6 h-6 text-[#897653] shrink-0"
                  aria-hidden="true"
                />
                <ArrowDown className="md:hidden w-5 h-5 text-[#897653]" aria-hidden="true" />
              </div>

              {/* PASSO 03 */}
              <div className="w-full h-full rounded-[16px] bg-white border border-[#897653]/25 p-5 shadow-xs flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold tracking-wider uppercase text-[#16803C]">
                      PASSO 03 — APLIQUE
                    </span>
                    <CheckCircle2 className="w-5 h-5 text-[#16803C]" aria-hidden="true" />
                  </div>
                  <p className="mt-2.5 text-sm text-[#4A443B] leading-relaxed">
                    Resolva os exercícios de fixação e confira o gabarito para identificar o que precisa revisar.
                  </p>
                </div>
                <div className="mt-4 rounded-lg bg-[#FAF7F0] p-2.5 border border-[#897653]/15 flex items-center gap-3">
                  <img
                    src="/previews/v1/crops/exercicios-05.webp"
                    alt="Checklist de exercícios do mapa"
                    className="w-14 h-14 object-cover rounded border border-[#302B23]/15 shrink-0"
                    loading="lazy"
                  />
                  <div className="text-xs text-[#302B23] font-medium leading-snug">
                    Checklist Certo/Errado + gabarito comentado.
                  </div>
                </div>
              </div>
            </div>

            <p className="mt-7 text-center font-display font-bold text-2xl sm:text-3xl text-[#302B23]">
              Menos tempo organizando materiais. Mais tempo estudando.
            </p>
          </div>
        </section>

        {/* 9. BLOCO — O QUE MUDA NA SUA PREPARAÇÃO */}
        <section data-deferred-section="" className="py-12 sm:py-16 px-4 bg-white">
          <div className="max-w-5xl mx-auto">
            <div className="text-center max-w-3xl mx-auto mb-9">
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#302B23] tracking-tight text-balance">
                Estudar mais não significa necessariamente estudar melhor
              </h2>
              <p className="mt-2.5 text-sm sm:text-base text-[#4A443B]">
                Organize sua preparação com um material visual que facilita a consulta e ajuda você a aproveitar melhor o tempo disponível.
              </p>
            </div>

            <div className="mb-9 sm:mb-11">
              <BeforeAfterMapSlider />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
              {/* CARD ESQUERDO */}
              <div className="rounded-[16px] bg-white border-2 border-[#DC2626]/30 p-5 sm:p-7 shadow-xs">
                <div className="flex items-center gap-2.5 pb-3.5 border-b border-[#DC2626]/15">
                  <AlertTriangle className="w-5 h-5 text-[#B91C1C]" aria-hidden="true" />
                  <h3 className="font-display font-bold text-2xl text-[#991B1B]">
                    Estudo desorganizado
                  </h3>
                </div>
                <ul className="mt-4 space-y-3 text-sm sm:text-[15px] text-[#3A342B]">
                  {[
                    'Conteúdos espalhados em diferentes lugares.',
                    'Apostilas extensas e difíceis de consultar.',
                    'Tempo perdido montando resumos.',
                    'Dificuldade para encontrar regras específicas.',
                    'Revisões sem uma sequência clara.',
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <XCircle className="w-5 h-5 text-[#B91C1C] shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* CARD DIREITO */}
              <div className="rounded-[16px] bg-[#F5F0E5] border-2 border-[#16803C]/45 p-5 sm:p-7 shadow-xs">
                <div className="flex items-center gap-2.5 pb-3.5 border-b border-[#16803C]/20">
                  <CheckCircle2 className="w-5 h-5 text-[#16803C]" aria-hidden="true" />
                  <h3 className="font-display font-bold text-2xl text-[#14532D]">
                    Estudo com o Mapa Visual
                  </h3>
                </div>
                <ul className="mt-4 space-y-3 text-sm sm:text-[15px] text-[#222222]">
                  {[
                    'Assuntos organizados por tema.',
                    'Explicações diretas.',
                    'Regras e exemplos em uma mesma folha.',
                    'Exercícios para conferir o entendimento.',
                    'Material pronto para consultar e revisar.',
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2.5 font-medium">
                      <CheckCircle2 className="w-5 h-5 text-[#16803C] shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* 10. SEGUNDO CARROSSEL — DEMONSTRAÇÃO DETALHADA */}
        <section data-deferred-section=""
          className="py-12 sm:py-16 px-4 bg-[#FAF7F0] border-y border-[#897653]/15"
          aria-labelledby="carrossel-detalhes-titulo"
        >
          <div className="max-w-6xl mx-auto">
            <div className="text-center max-w-3xl mx-auto mb-8">
              <p className="text-xs font-bold tracking-[0.12em] uppercase text-[#897653]">
                Anatomia de cada página
              </p>
              <h2
                id="carrossel-detalhes-titulo"
                className="mt-1.5 font-display font-bold text-3xl sm:text-4xl text-[#302B23] tracking-tight text-balance"
              >
                Conheça os detalhes que fazem a diferença
              </h2>
              <p className="mt-2.5 text-sm sm:text-base text-[#4A443B]">
                Veja em recortes reais como cada bloco da folha orienta sua leitura e acelera a revisão.
              </p>
            </div>

            <DetailCarousel
              onSelectDetail={openDetailLightbox}
              isLightboxOpen={lightboxState !== null}
            />
          </div>
        </section>

        {/* 11. BLOCO — PARA QUEM É O MATERIAL */}
        <section data-deferred-section="" className="py-12 sm:py-16 px-4 bg-white">
          <div className="max-w-4xl mx-auto">
            <div className="text-center max-w-2xl mx-auto mb-8">
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#302B23] tracking-tight text-balance">
                O Mapa Visual de Aprovação PMPR é ideal para quem:
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {PUBLICO_ALVO.map((item) => (
                <div
                  key={item}
                  className="rounded-[14px] bg-[#FAF7F0] border border-[#897653]/20 p-4 flex items-start gap-3"
                >
                  <CheckCircle2 className="w-5 h-5 text-[#16803C] shrink-0 mt-0.5" aria-hidden="true" />
                  <p className="text-sm sm:text-[15px] font-medium text-[#302B23] leading-snug">
                    {item}
                  </p>
                </div>
              ))}
            </div>

            <p className="mt-7 text-center text-base sm:text-lg font-semibold text-[#302B23] max-w-2xl mx-auto">
              Você não precisa começar estudando tudo de uma vez. Precisa começar com organização.
            </p>
          </div>
        </section>

        {/* 12. BLOCO — TUDO O QUE VOCÊ VAI RECEBER */}
        <section data-deferred-section="" className="py-12 sm:py-16 px-4 bg-white border-t border-[#897653]/15">
          <div className="max-w-5xl mx-auto">
            <div className="text-center max-w-3xl mx-auto mb-9">
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#302B23] tracking-tight text-balance">
                Seu material de preparação organizado em um só lugar
              </h2>
            </div>

            <div className="rounded-[18px] bg-[#FAF7F0] border border-[#D9B65D]/45 p-5 sm:p-8 shadow-xs">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-5 flex justify-center">
                  <EbookPrincipalMockup />
                </div>

                <div className="lg:col-span-7">
                  <h3 className="font-display font-bold text-2xl text-[#302B23]">
                    Grade de matérias proposta para a preparação pré-edital:
                  </h3>

                  <ul className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm font-medium text-[#302B23]">
                    {MATERIAS_PROPOSTAS.map((materia) => (
                      <li
                        key={materia}
                        className="flex items-center gap-2 bg-white rounded-lg px-3 py-2 border border-[#897653]/15"
                      >
                        <Check className="w-4 h-4 text-[#16803C] shrink-0" aria-hidden="true" />
                        <span>{materia}</span>
                      </li>
                    ))}
                  </ul>

                  <p className="mt-4 text-sm sm:text-[15px] text-[#4A443B] leading-relaxed">
                    Cada assunto é apresentado com <strong className="text-[#302B23]">explicações objetivas</strong>, quadros ilustrados, exemplos práticos, alertas e exercícios para ajudar na compreensão e na revisão.
                  </p>

                  <p className="mt-2 text-xs text-[#897653]">
                    A grade definitiva de disciplinas segue a revisão conforme a publicação do conteúdo programático oficial.
                  </p>
                </div>
              </div>

              {/* Quatro selos */}
              <div className="mt-7 pt-6 border-t border-[#897653]/20 grid grid-cols-2 md:grid-cols-4 gap-3">
                {[
                  { label: 'PDF DIGITAL', icon: FileText },
                  { label: 'ESTUDE NO CELULAR', icon: Smartphone },
                  { label: 'IMPRIMA', icon: Printer },
                  { label: 'CONSULTE QUANDO PRECISAR', icon: BookOpen },
                ].map(({ label, icon: Icon }) => (
                  <div
                    key={label}
                    className="rounded-xl bg-[#302B23] text-[#F5F0E5] px-3 py-3 flex items-center justify-center gap-2 text-center border border-[#D9B65D]/40"
                  >
                    <Icon className="w-4 h-4 text-[#D9B65D] shrink-0" aria-hidden="true" />
                    <span className="text-[11px] sm:text-xs font-bold tracking-wider uppercase">
                      {label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 13. BLOCO DE BÔNUS EXCLUSIVOS */}
        <section data-deferred-section="" aria-labelledby="bonus-titulo">
          <div className="bg-[#302B23] text-white py-8 px-4 border-y-2 border-[#D9B65D]">
            <div className="max-w-4xl mx-auto text-center">
              <p className="text-xs sm:text-sm font-bold tracking-[0.14em] uppercase text-[#D9B65D]">
                E A PREPARAÇÃO NÃO TERMINA AQUI...
              </p>
              <h2
                id="bonus-titulo"
                className="mt-2 font-display font-bold text-3xl sm:text-4xl text-white tracking-tight text-balance"
              >
                Leve também 3 bônus exclusivos no Plano Completo
              </h2>
            </div>
          </div>

          <div className="py-12 sm:py-16 px-4 bg-[#FAF7F0]">
            <div className="max-w-6xl mx-auto">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
                {BONUS_LISTA.map((bonus) => (
                  <article
                    key={bonus.id}
                    className="rounded-[16px] bg-white border border-[#897653]/25 shadow-xs overflow-hidden flex flex-col justify-between"
                  >
                    <div>
                      <div className="bg-[#F5F0E5]/75 pt-5 pb-3 px-4 flex flex-col items-center border-b border-[#897653]/15">
                        <span className="text-[11px] font-bold tracking-wider uppercase text-[#302B23] bg-[#D9B65D]/35 px-2.5 py-0.5 rounded mb-2">
                          INCLUSO NO PLANO COMPLETO
                        </span>
                        <BonusMockup id={bonus.id} size="md" />
                      </div>

                      <div className="p-5">
                        <div className="text-xs font-bold uppercase tracking-wider text-[#897653]">
                          {bonus.numero}
                        </div>
                        <h3 className="mt-1 font-display font-bold text-2xl text-[#302B23]">
                          {bonus.titulo}
                        </h3>
                        <p className="mt-2 text-sm text-[#4A443B] leading-relaxed">
                          {bonus.descricao}
                        </p>

                        <ul className="mt-4 space-y-1.5 text-sm text-[#302B23]">
                          {bonus.itens.map((it) => (
                            <li key={it} className="flex items-start gap-2">
                              <Check className="w-4 h-4 text-[#16803C] shrink-0 mt-0.5" aria-hidden="true" />
                              <span>{it}</span>
                            </li>
                          ))}
                        </ul>

                        {bonus.aviso && (
                          <p className="mt-3 p-2.5 rounded-lg bg-[#F5F0E5] text-[11px] text-[#4A443B] leading-snug border border-[#897653]/20">
                            {bonus.aviso}
                          </p>
                        )}
                      </div>
                    </div>
                  </article>
                ))}
              </div>

              {/* Mockup Geral com e-book principal + os 3 bônus juntos */}
              <div className="mt-12 rounded-[18px] bg-white border border-[#D9B65D]/50 p-5 sm:p-8 text-center shadow-sm">
                <h3 className="font-display font-bold text-2xl sm:text-3xl text-[#302B23]">
                  Todo o conjunto reunido no Plano Completo
                </h3>
                <p className="mt-1.5 text-sm text-[#4A443B] max-w-xl mx-auto">
                  O e-book principal Mapa Visual de Aprovação PMPR 2027 acompanhado dos 3 materiais complementares em PDF e atualização pós-edital com conteúdo atualizado para aprovação.
                </p>
                <div className="mt-4">
                  <CompleteBundleMockup />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 14. BLOCO DE OFERTAS */}
        <section data-deferred-section="" id="ofertas" className="py-12 sm:py-16 px-4 bg-[#F5F0E5] border-t border-[#897653]/20">
          <div className="max-w-5xl mx-auto">
            <div className="text-center max-w-2xl mx-auto mb-9">
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#302B23] tracking-tight text-balance">
                Escolha a melhor opção para sua preparação
              </h2>
              <p className="mt-2 text-base font-medium text-[#897653]">
                Pagamento único, sem mensalidades · Acesso imediato no e-mail.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
              {/* PLANO BÁSICO */}
              <div className="rounded-[18px] bg-white border border-neutral-300 shadow-sm flex flex-col justify-between overflow-hidden">
                <div>
                  <div className="px-6 py-4 bg-[#FAF7F0] border-b border-[#897653]/20 text-center">
                    <span className="text-xs font-bold tracking-[0.12em] uppercase text-[#897653]">
                      PLANO BÁSICO
                    </span>
                    <h3 className="mt-1 font-display font-bold text-2xl text-[#302B23]">
                      Acesso ao E-book Principal
                    </h3>
                  </div>

                  <div className="p-6">
                    <div className="flex justify-center mb-4">
                      <EbookPrincipalMockup compact />
                    </div>

                    <p className="text-xs font-bold uppercase tracking-wider text-[#897653] mb-3">
                      Você recebe:
                    </p>
                    <ul className="space-y-2.5 text-sm text-[#222222]">
                      {[
                        'Mapa Visual de Aprovação PMPR 2027.',
                        'Mapas visuais organizados por matéria.',
                        'Explicações e exemplos.',
                        'Alertas de prova.',
                        'Exercícios de fixação.',
                        'Arquivo PDF para estudar e imprimir.',
                        'Acesso imediato no e-mail.',
                      ].map((item) => (
                        <li key={item} className="flex items-start gap-2.5">
                          <Check className="w-4 h-4 text-[#16803C] shrink-0 mt-0.5" aria-hidden="true" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <p className="mt-4 text-xs text-[#6B655B] border-t border-neutral-100 pt-3">
                      Não inclui os três bônus exclusivos nem a atualização pós-edital.
                    </p>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-2 text-center">
                  <div className="font-display font-extrabold text-5xl text-[#302B23] tabular-nums">
                    R$17,00
                  </div>
                  <div className="text-xs font-medium text-[#897653] mt-1">
                    Pagamento único · Acesso imediato no e-mail.
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      handleCheckoutClick(
                        'Plano Básico',
                        SITE_CONFIG.checkoutLinks.CHECKOUT_BASICO,
                        SITE_CONFIG.prices.basico
                      )
                    }
                    className="mt-4 w-full py-3.5 px-5 rounded-[12px] bg-[#16803C] hover:bg-[#126A31] text-white font-display font-bold text-lg tracking-wide uppercase transition-colors cursor-pointer min-h-[48px]"
                  >
                    QUERO SOMENTE O BÁSICO
                  </button>
                </div>
              </div>

              {/* PLANO COMPLETO */}
              <div className="rounded-[18px] bg-white border-[3px] border-[#D9B65D] shadow-[0_16px_40px_-12px_rgba(48,43,35,0.22)] flex flex-col justify-between overflow-hidden">
                <div>
                  <div className="bg-[#D9B65D] text-[#302B23] text-center py-1.5 px-4 text-xs font-extrabold tracking-[0.14em] uppercase">
                    MELHOR CUSTO-BENEFÍCIO
                  </div>

                  <div className="px-6 py-4 bg-[#302B23] text-white text-center">
                    <span className="text-xs font-bold tracking-[0.12em] uppercase text-[#D9B65D]">
                      PLANO COMPLETO
                    </span>
                    <h3 className="mt-1 font-display font-bold text-3xl text-white">
                      Preparação Completa
                    </h3>
                  </div>

                  <div className="p-6">
                    <div className="flex justify-center mb-3">
                      <CompleteBundleMockup compact />
                    </div>

                    <p className="text-xs font-bold uppercase tracking-wider text-[#897653] mb-3">
                      Você recebe:
                    </p>
                    <ul className="space-y-2 text-sm text-[#222222]">
                      {[
                        'Tudo do Plano Básico.',
                        'Bônus 01 — Guia de Preparação para o TAF.',
                        'Bônus 02 — Redação Descomplicada.',
                        'Bônus 03 — Simulados Comentados PMPR.',
                        'Atualização pós-edital com conteúdo atualizado para aprovação.',
                        'Acesso imediato no e-mail.',
                      ].map((item, idx) => (
                        <li
                          key={item}
                          className={`flex items-start gap-2.5 ${idx === 0 || idx === 4 ? 'font-semibold text-[#302B23]' : ''}`}
                        >
                          <CheckCircle2 className="w-4 h-4 text-[#16803C] shrink-0 mt-0.5" aria-hidden="true" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-4 rounded-xl bg-[#F5F0E5] border border-[#D9B65D]/60 p-3 text-center text-xs sm:text-sm font-semibold text-[#302B23]">
                      Por apenas R$10 a mais, leve o material principal, os 3 bônus exclusivos e a atualização pós-edital com conteúdo atualizado para aprovação.
                    </div>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-2 text-center">
                  <div className="font-display font-extrabold text-5xl sm:text-[54px] text-[#302B23] tabular-nums">
                    R$27,00
                  </div>
                  <div className="text-xs font-medium text-[#897653] mt-1">
                    Pagamento único · Acesso imediato no e-mail.
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      handleCheckoutClick(
                        'Plano Completo',
                        SITE_CONFIG.checkoutLinks.CHECKOUT_COMPLETO,
                        SITE_CONFIG.prices.completo
                      )
                    }
                    className="mt-4 w-full py-4 px-6 rounded-[12px] bg-[#16803C] hover:bg-[#126A31] active:scale-[0.99] text-white font-display font-bold text-xl tracking-wide uppercase shadow-[0_10px_24px_-6px_rgba(22,128,60,0.45)] transition-all cursor-pointer min-h-[56px]"
                  >
                    QUERO MINHA PREPARAÇÃO COMPLETA
                  </button>
                </div>
              </div>
            </div>

            <div className="mt-6 text-center text-xs sm:text-sm font-medium text-[#302B23] flex items-center justify-center gap-2 flex-wrap">
              <Lock className="w-4 h-4 text-[#16803C]" aria-hidden="true" />
              <span>Compra segura</span>
              <span aria-hidden="true">•</span>
              <span>Acesso imediato no e-mail</span>
              <span aria-hidden="true">•</span>
              <span>Garantia de 7 dias</span>
              <span aria-hidden="true">•</span>
              <span>Produto digital</span>
            </div>
          </div>
        </section>

        {/* 15. BLOCO DE VALOR PERCEBIDO */}
        <section data-deferred-section="" className="py-12 sm:py-16 px-4 bg-white">
          <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            {/* Ilustração: várias folhas organizadas, calendário e relógio */}
            <div className="md:col-span-5 flex justify-center">
              <div className="relative w-full max-w-[320px] h-[250px] rounded-[16px] bg-[#FAF7F0] border border-[#897653]/25 p-5 flex items-center justify-center overflow-hidden">
                <img
                  src="/previews/v1/mapas/mapa-002.webp" width={1819} height={2572}
                  alt="Folha organizada de estudos"
                  className="w-28 aspect-[1819/2572] rounded border border-[#302B23]/15 shadow-md -rotate-8 -translate-x-8"
                  loading="lazy"
                />
                <img
                  src="/previews/v1/mapas/mapa-005.webp" width={1819} height={2572}
                  alt="Folha organizada de matemática"
                  className="w-28 aspect-[1819/2572] rounded border border-[#302B23]/15 shadow-lg rotate-6 translate-x-6 relative z-10"
                  loading="lazy"
                />
                <div className="absolute bottom-3 left-3 rounded-xl bg-[#302B23] text-white px-3 py-2 shadow-md flex items-center gap-2 z-20 border border-[#D9B65D]/40">
                  <Calendar className="w-4 h-4 text-[#D9B65D]" aria-hidden="true" />
                  <span className="text-[11px] font-semibold">Rotina organizada</span>
                </div>
                <div className="absolute top-3 right-3 rounded-xl bg-white text-[#302B23] px-3 py-2 shadow-md flex items-center gap-1.5 z-20 border border-[#897653]/25">
                  <Clock className="w-4 h-4 text-[#16803C]" aria-hidden="true" />
                  <span className="text-[11px] font-semibold">Ganho de tempo</span>
                </div>
              </div>
            </div>

            <div className="md:col-span-7 text-center md:text-left">
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#302B23] tracking-tight text-balance">
                Quanto tempo você ainda vai gastar tentando organizar todos os conteúdos sozinho?
              </h2>
              <p className="mt-3 text-sm sm:text-base text-[#4A443B] leading-relaxed">
                O Mapa Visual de Aprovação PMPR foi pensado para ajudar você a encontrar os assuntos, compreender as explicações e praticar sem precisar montar seus próprios resumos do zero.
              </p>
              <div className="mt-6 max-w-sm mx-auto md:mx-0">
                <button
                  type="button"
                  onClick={() => scrollToSection('ofertas')}
                  className="w-full py-3.5 px-6 rounded-[12px] bg-[#16803C] hover:bg-[#126A31] text-white font-display font-bold text-lg tracking-wide uppercase shadow-sm transition-colors cursor-pointer min-h-[48px]"
                >
                  QUERO COMEÇAR MINHA PREPARAÇÃO
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* 16. BLOCO DE AVALIAÇÕES (oculto enquanto vazio; substituído por demonstração adicional) */}
        <ReviewsOrGallerySection onSelectMap={openMapLightbox} />

        {/* 17. BLOCO DE GARANTIA */}
        <section data-deferred-section="" className="py-12 sm:py-14 px-4 bg-[#FAF7F0] border-y border-[#897653]/15">
          <div className="max-w-3xl mx-auto rounded-[18px] bg-white border border-[#D9B65D]/50 p-6 sm:p-8 shadow-xs flex flex-col sm:flex-row items-center gap-6 text-center sm:text-left">
            {/* Selo 3D dourado, marrom e branco */}
            <div className="shrink-0 relative w-32 h-32 rounded-full bg-gradient-to-br from-[#F3DC96] via-[#D9B65D] to-[#9E7D34] p-1.5 shadow-[0_12px_25px_-8px_rgba(158,125,52,0.55)] flex items-center justify-center">
              <div className="w-full h-full rounded-full bg-[#302B23] border-2 border-[#FFF8E7] flex flex-col items-center justify-center text-white p-2">
                <div className="flex items-center gap-1 text-[#D9B65D]">
                  <ShieldCheck className="w-5 h-5" aria-hidden="true" />
                  <Award className="w-4 h-4" aria-hidden="true" />
                </div>
                <span className="mt-1 font-display font-extrabold text-2xl leading-none text-[#D9B65D] tabular-nums">
                  7 DIAS
                </span>
                <span className="text-[10px] font-bold tracking-wider uppercase text-white mt-0.5">
                  DE GARANTIA
                </span>
              </div>
            </div>

            <div>
              <h2 className="font-display font-bold text-3xl text-[#302B23]">
                Conheça o material com tranquilidade
              </h2>
              <p className="mt-2 text-sm sm:text-[15px] text-[#4A443B] leading-relaxed">
                Você tem 7 dias após a compra para conhecer o material. Caso ele não atenda às suas expectativas, poderá solicitar o reembolso dentro desse prazo pelos canais informados na compra.
              </p>
            </div>
          </div>
        </section>

        {/* 18. BLOCO — COMO RECEBER O MATERIAL */}
        <section data-deferred-section="" className="py-12 sm:py-16 px-4 bg-white">
          <div className="max-w-5xl mx-auto">
            <div className="text-center max-w-2xl mx-auto mb-9">
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#302B23] tracking-tight">
                Comece a estudar em 4 passos
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                {
                  num: '01',
                  titulo: 'Escolha seu plano',
                  texto: 'Selecione o Plano Básico ou o Plano Completo.',
                },
                {
                  num: '02',
                  titulo: 'Realize o pagamento',
                  texto: 'Conclua sua compra através do checkout seguro.',
                },
                {
                  num: '03',
                  titulo: 'Receba seu acesso',
                  texto: 'Após a confirmação do pagamento, receba as instruções para acessar o material pelo canal configurado na plataforma de venda.',
                },
                {
                  num: '04',
                  titulo: 'Comece a estudar',
                  texto: 'Acesse os mapas pelo celular, tablet ou computador. Se preferir, imprima as folhas para estudar no papel.',
                },
              ].map((passo) => (
                <div
                  key={passo.num}
                  className="rounded-[16px] bg-[#FAF7F0] border border-[#897653]/25 p-5 flex flex-col"
                >
                  <span className="font-display font-extrabold text-3xl text-[#D9B65D] tabular-nums">
                    {passo.num}
                  </span>
                  <h3 className="mt-2 font-display font-bold text-xl text-[#302B23]">
                    {passo.titulo}
                  </h3>
                  <p className="mt-1.5 text-sm text-[#4A443B] leading-relaxed">{passo.texto}</p>
                </div>
              ))}
            </div>

            <div className="mt-8 max-w-md mx-auto">
              <button
                type="button"
                onClick={() => scrollToSection('ofertas')}
                className="w-full py-4 px-6 rounded-[14px] bg-[#16803C] hover:bg-[#126A31] text-white font-display font-bold text-xl tracking-wide uppercase shadow-md transition-colors cursor-pointer min-h-[52px]"
              >
                QUERO RECEBER MEU MATERIAL
              </button>
            </div>
          </div>
        </section>

        {/* 19. PERGUNTAS FREQUENTES */}
        <section data-deferred-section="" className="py-12 sm:py-16 px-4 bg-[#FAF7F0] border-t border-[#897653]/15">
          <div className="max-w-4xl mx-auto">
            <div className="text-center max-w-2xl mx-auto mb-8">
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#302B23] tracking-tight">
                Perguntas frequentes
              </h2>
            </div>
            <FaqAccordion />
          </div>
        </section>

        {/* 20. ÚLTIMA CHAMADA */}
        <section data-deferred-section="" className="py-12 sm:py-16 px-4 bg-[#302B23] text-white border-t-2 border-[#D9B65D]">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="font-display font-bold text-3xl sm:text-5xl text-white tracking-tight text-balance">
              O edital pode sair em breve. Sua preparação pode começar hoje.
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#F5F0E5] max-w-2xl mx-auto leading-relaxed">
              Tenha os conteúdos organizados visualmente para estudar, compreender e revisar no seu ritmo.
            </p>

            <div className="mt-6">
              <CompleteBundleMockup compact />
            </div>

            <div className="mt-6 max-w-md mx-auto">
              <button
                type="button"
                onClick={() => scrollToSection('ofertas')}
                className="w-full py-4 px-6 rounded-[14px] bg-[#16803C] hover:bg-[#126A31] text-white font-display font-bold text-xl tracking-wide uppercase shadow-[0_12px_28px_-6px_rgba(22,128,60,0.55)] transition-colors cursor-pointer min-h-[56px]"
              >
                QUERO COMEÇAR A ESTUDAR
              </button>
            </div>
          </div>
        </section>
      </main>

      {/* 21. RODAPÉ */}
      <footer className="bg-[#231F19] text-[#F5F0E5]/85 py-8 px-4 border-t border-white/10">
        <div className="max-w-5xl mx-auto text-center space-y-3">
          <div className="font-display font-bold text-xl text-[#D9B65D] tracking-wide">
            Mapa Visual de Aprovação PMPR 2027
          </div>

          <p className="text-xs text-[#F5F0E5]/75 max-w-2xl mx-auto leading-relaxed">
            Material educacional independente, sem vínculo oficial com a Polícia Militar do Paraná, Governo do Estado ou FGV.
          </p>
          <p className="text-xs text-[#F5F0E5]/70 max-w-2xl mx-auto leading-relaxed">
            Conteúdo pré-edital. As informações oficiais do concurso devem ser consultadas nos canais responsáveis.
          </p>

          <nav
            aria-label="Links legais e suporte"
            className="pt-3 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs font-medium text-[#F5F0E5]"
          >
            <button
              type="button"
              onClick={() => setLegalModal('privacidade')}
              className="hover:text-[#D9B65D] underline underline-offset-4 cursor-pointer"
            >
              Política de privacidade
            </button>
            <button
              type="button"
              onClick={() => setLegalModal('termos')}
              className="hover:text-[#D9B65D] underline underline-offset-4 cursor-pointer"
            >
              Termos de uso
            </button>
            <button
              type="button"
              onClick={() => setLegalModal('reembolso')}
              className="hover:text-[#D9B65D] underline underline-offset-4 cursor-pointer"
            >
              Política de reembolso
            </button>
            <button
              type="button"
              onClick={() => setLegalModal('suporte')}
              className="hover:text-[#D9B65D] underline underline-offset-4 cursor-pointer"
            >
              Contato e suporte
            </button>
          </nav>
        </div>
      </footer>

      {/* Botão fixo discreto no rodapé do celular (respeitando limite <= 15% da altura) */}
      {showMobileStickyCta && (
        <div className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-white/95 backdrop-blur-xs border-t border-[#897653]/25 px-3 py-2 shadow-[0_-6px_20px_rgba(0,0,0,0.12)]">
          <button
            type="button"
            onClick={() => scrollToSection('ofertas')}
            className="w-full py-3 px-4 rounded-xl bg-[#16803C] hover:bg-[#126A31] text-white font-display font-bold text-lg tracking-wide uppercase flex items-center justify-center gap-2 cursor-pointer min-h-[46px]"
          >
            <span>QUERO COMEÇAR A ESTUDAR</span>
            <ArrowDown className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      )}

      <dialog
        ref={upgradeDialog}
        aria-labelledby="upgrade-title"
        className="fixed inset-0 m-auto w-[calc(100%-28px)] max-w-[440px] max-h-[90dvh] overflow-y-auto rounded-2xl border-2 border-[#D9B65D] bg-white p-0 text-[#302B23] shadow-2xl backdrop:bg-black/70"
        onClick={(event) => { if (event.target === event.currentTarget) event.currentTarget.close(); }}
      >
        <div className="relative">
          <div className="bg-[#302B23] px-10 py-3 text-center text-[#D9B65D] font-bold text-xs tracking-widest uppercase">
            Oferta de upgrade
          </div>
          <button type="button" aria-label="Fechar oferta" onClick={() => upgradeDialog.current?.close()} className="absolute right-2 top-1.5 w-9 h-9 text-white text-2xl cursor-pointer">×</button>
          <div className="px-5 py-4 text-center">
            <h2 id="upgrade-title" className="font-display font-extrabold text-[30px] leading-none">Por apenas R$10 a mais, leve a versão completa!</h2>
            <p className="mt-2 text-sm">Receba o material principal e os 3 bônus exclusivos para reforçar sua preparação.</p>
            <div className="grid grid-cols-3 gap-2 mt-4 items-center">
              {[
                ['taf', 'Guia do TAF'],
                ['redacao', 'Redação Descomplicada'],
                ['simulados', 'Simulados Comentados']
              ].map(([id, label]) => (
                <div key={id} className="min-w-0">
                  {<img data-upgrade-image={id} alt={label} className="w-full h-[88px] object-contain" />}
                  <p className="text-[11px] leading-tight font-semibold mt-1">{label}</p>
                </div>
              ))}
            </div>
            <div className="mt-4 rounded-xl bg-[#F5F0E5] p-3 text-sm font-semibold">
              <span className="flex justify-center items-center gap-1.5"><CheckCircle2 className="w-4 h-4 text-[#16803C]" /> Inclui atualização pós-edital</span>
              <p className="mt-2 text-xs text-[#897653]">Plano completo · pagamento único</p>
              <p className="font-display font-extrabold text-5xl leading-none text-[#16803C]">R$27,00</p>
            </div>
            <button type="button" autoFocus onClick={() => handleCheckoutClick('Plano Completo', SITE_CONFIG.checkoutLinks.CHECKOUT_COMPLETO, SITE_CONFIG.prices.completo)} className="mt-4 w-full rounded-xl bg-[#16803C] hover:bg-[#126A31] text-white px-3 py-3.5 font-display font-bold text-xl leading-tight cursor-pointer">
              SIM! QUERO OS 3 BÔNUS POR +R$10
            </button>
            <button type="button" onClick={() => handleCheckoutClick('Plano Básico', SITE_CONFIG.checkoutLinks.CHECKOUT_BASICO, SITE_CONFIG.prices.basico)} className="mt-3 w-full py-2 text-sm underline underline-offset-2 text-[#6B655B] cursor-pointer">
              Não, continuar com o básico por R$17
            </button>
            <p className="mt-2 text-[11px] text-[#6B655B]">Compra segura · Garantia de 7 dias</p>
          </div>
        </div>
      </dialog>

      {/* Lightbox para ampliação das folhas e detalhes */}
      <LightboxModal
        slides={lightboxState?.slides ?? []}
        currentIndex={lightboxState?.index ?? null}
        onClose={() => setLightboxState(null)}
        onNavigate={(nextIndex) =>
          setLightboxState((prev) => (prev ? { ...prev, index: nextIndex } : null))
        }
      />

      {/* Modais legais e suporte */}
      <LegalInfoModal modalType={legalModal} onClose={() => setLegalModal(null)} />
    </div>
  );
}
