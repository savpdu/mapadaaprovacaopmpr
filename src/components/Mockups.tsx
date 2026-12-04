import React, { useState } from 'react';
import { BookOpen, Shield, Target } from 'lucide-react';
import { BonusItem } from '../config/siteConfig';

function GenericEmblem({ className = '' }: { className?: string }) {
  return (
    <div className={`inline-flex items-center justify-center relative ${className}`}>
      <Shield className="w-10 h-10 text-[#D9B65D]" strokeWidth={1.75} />
      <BookOpen className="w-4 h-4 text-[#F5F0E5] absolute" strokeWidth={2.2} />
    </div>
  );
}

/**
 * 3D Hardcover Book shell reutilizável para o produto principal e bônus em formato e-book
 */
function HardcoverBook3D({
  bgClass,
  spineClass,
  accentColor = '#D9B65D',
  kicker,
  title,
  subtitle,
  illustration,
  size = 'md',
}: {
  bgClass: string;
  spineClass: string;
  accentColor?: string;
  kicker?: string;
  title: string;
  subtitle: string;
  illustration: React.ReactNode;
  size?: 'sm' | 'md' | 'lg';
}) {
  const dims =
    size === 'lg'
      ? 'w-[175px] sm:w-[210px] h-[248px] sm:h-[296px]'
      : size === 'sm'
        ? 'w-[122px] sm:w-[136px] h-[174px] sm:h-[192px]'
        : 'w-[148px] sm:w-[168px] h-[210px] sm:h-[238px]';

  return (
    <div className={`relative select-none ${dims}`} style={{ perspective: '1100px' }}>
      {/* Sombra de contato */}
      <div
        className="absolute -bottom-3 left-3 right-1 h-5 rounded-full blur-md bg-black/28 pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="relative w-full h-full rounded-r-[10px] rounded-l-[3px] shadow-[12px_18px_30px_-10px_rgba(0,0,0,0.42)]"
        style={{
          transform: 'rotateY(-18deg) rotateX(3deg)',
          transformStyle: 'preserve-3d',
        }}
      >
        {/* Bloco de páginas laterais */}
        <div
          className="absolute top-[4px] bottom-[4px] -right-[11px] w-[12px] rounded-r-[3px] border-y border-r border-[#D6CFC0]"
          style={{
            background:
              'repeating-linear-gradient(90deg, #FBF8F1 0px, #FBF8F1 1.5px, #E6DFD0 1.5px, #E6DFD0 3px)',
            transform: 'rotateY(72deg)',
            transformOrigin: 'left center',
          }}
          aria-hidden="true"
        />

        {/* Capa frontal */}
        <div
          className={`relative w-full h-full rounded-r-[10px] rounded-l-[3px] overflow-hidden border border-white/15 flex flex-col justify-between p-3 sm:p-4 ${bgClass}`}
        >
          {/* Lombada esquerda com vinco realista */}
          <div
            className={`absolute inset-y-0 left-0 w-3.5 sm:w-4 ${spineClass} border-r border-black/25`}
            aria-hidden="true"
          >
            <div className="h-full w-full bg-gradient-to-r from-white/15 via-transparent to-black/25" />
          </div>

          {/* Linhas douradas de acabamento editorial */}
          <div
            className="absolute inset-2.5 left-5 sm:left-6 rounded-[6px] border pointer-events-none"
            style={{ borderColor: `${accentColor}55` }}
            aria-hidden="true"
          />

          <div className="relative z-10 pl-3 sm:pl-3.5 pt-1">
            {kicker && (
              <div
                className="text-[8px] sm:text-[9px] font-semibold tracking-[0.14em] uppercase mb-1.5"
                style={{ color: accentColor }}
              >
                {kicker}
              </div>
            )}
            <div className="font-display font-extrabold text-white leading-[0.98] tracking-tight text-sm sm:text-base uppercase">
              {title}
            </div>
            <div
              className="mt-1 inline-block text-[9px] sm:text-[10px] font-bold tracking-wider uppercase px-1.5 py-0.5 rounded-[4px]"
              style={{
                backgroundColor: `${accentColor}22`,
                color: accentColor,
                border: `1px solid ${accentColor}66`,
              }}
            >
              {subtitle}
            </div>
          </div>

          <div className="relative z-10 pl-3 sm:pl-3.5 flex items-center justify-center my-auto">
            {illustration}
          </div>

          <div className="relative z-10 pl-3 sm:pl-3.5 pb-1">
            <div
              className="h-[1.5px] w-full mb-1.5 opacity-60"
              style={{ backgroundColor: accentColor }}
            />
            <div className="text-[7px] sm:text-[8px] text-white/75 tracking-wider uppercase font-medium">
              Preparação Visual Pré-Edital
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * 1. Mockup Principal do Hero:
 * Capa 3D + Tablet com página real + Celular com outro mapa real + 5 folhas reais distribuídas ao redor
 */
export function HeroProductMockup({
  onPreviewMap,
}: {
  onPreviewMap?: (index: number) => void;
}) {
  return (
    <div className="relative w-full max-w-[780px] mx-auto pt-4 pb-6 px-2 sm:px-4 select-none">
      {/* Glow neutro sutil atrás do conjunto (fundo transparente) */}
      <div
        className="absolute inset-x-10 top-8 bottom-6 rounded-full bg-radial from-[#D9B65D]/18 via-[#897653]/8 to-transparent blur-2xl pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative flex items-center justify-center min-h-[300px] sm:min-h-[390px]">
        {/* Folha 5 - Fundo extremo esquerdo */}
        <button
          type="button"
          onClick={() => onPreviewMap?.(4)}
          title="Ampliar Mapa 005 — Porcentagem"
          className="hidden sm:block absolute left-2 md:left-4 top-6 w-[108px] md:w-[126px] aspect-[1819/2572] rounded-md overflow-hidden bg-white border border-[#302B23]/15 shadow-lg -rotate-12 hover:scale-105 transition-transform cursor-pointer z-0"
        >
          <img
            src="/previews/v1/mapas/mapa-005.webp" width={1819} height={2572}
            alt="Folha do Mapa 005 — Porcentagem"
            className="w-full h-full object-cover"
            loading="eager"
            decoding="sync"
          />
        </button>

        {/* Folha 2 - Fundo esquerdo médio */}
        <button
          type="button"
          onClick={() => onPreviewMap?.(1)}
          title="Ampliar Mapa 002 — Concordância Verbal"
          className="absolute left-1 sm:left-16 md:left-24 top-2 sm:top-3 w-[84px] sm:w-[116px] aspect-[1819/2572] rounded-md overflow-hidden bg-white border border-[#302B23]/15 shadow-lg -rotate-6 hover:scale-105 transition-transform cursor-pointer z-10"
        >
          <img
            src="/previews/v1/mapas/mapa-002.webp" width={1819} height={2572}
            alt="Folha do Mapa 002 — Concordância Verbal"
            className="w-full h-full object-cover"
            loading="eager"
            decoding="sync"
          />
        </button>

        {/* Folha 3 - Fundo direito médio */}
        <button
          type="button"
          onClick={() => onPreviewMap?.(2)}
          title="Ampliar Mapa 003 — Direitos e Garantias Fundamentais"
          className="absolute right-1 sm:right-16 md:right-24 top-3 sm:top-4 w-[84px] sm:w-[116px] aspect-[1819/2572] rounded-md overflow-hidden bg-white border border-[#302B23]/15 shadow-lg rotate-6 hover:scale-105 transition-transform cursor-pointer z-10"
        >
          <img
            src="/previews/v1/mapas/mapa-003.webp" width={1819} height={2572}
            alt="Folha do Mapa 003 — Direitos e Garantias Fundamentais"
            className="w-full h-full object-cover"
            loading="eager"
            decoding="sync"
          />
        </button>

        {/* Folha 4 - Fundo extremo direito */}
        <button
          type="button"
          onClick={() => onPreviewMap?.(3)}
          title="Ampliar Mapa 004 — Segurança Pública Art. 144"
          className="hidden sm:block absolute right-2 md:right-4 top-8 w-[108px] md:w-[126px] aspect-[1819/2572] rounded-md overflow-hidden bg-white border border-[#302B23]/15 shadow-lg rotate-12 hover:scale-105 transition-transform cursor-pointer z-0"
        >
          <img
            src="/previews/v1/mapas/mapa-004.webp" width={1819} height={2572}
            alt="Folha do Mapa 004 — Segurança Pública Art. 144"
            className="w-full h-full object-cover"
            loading="eager"
            decoding="sync"
          />
        </button>

        {/* Folha 1 - Base esquerda em primeiro plano inclinado */}
        <button
          type="button"
          onClick={() => onPreviewMap?.(0)}
          title="Ampliar Mapa 001 — Emprego do Acento Indicativo de Crase"
          className="hidden md:block absolute left-10 bottom-3 w-[112px] aspect-[1819/2572] rounded-md overflow-hidden bg-white border border-[#302B23]/20 shadow-xl -rotate-[14deg] hover:scale-105 transition-transform cursor-pointer z-20"
        >
          <img
            src="/previews/v1/mapas/mapa-001.webp" width={1819} height={2572}
            alt="Folha do Mapa 001 — Crase"
            className="w-full h-full object-cover"
            loading="eager"
            decoding="sync"
          />
        </button>

        {/* Tablet mostrando Mapa 004 real (esquerda / atrás do livro) */}
        <button
          type="button"
          onClick={() => onPreviewMap?.(3)}
          title="Ampliar visualização do Tablet (Mapa 004)"
          className="relative -mr-8 sm:-mr-10 mt-8 sm:mt-10 z-20 group cursor-pointer"
          style={{ perspective: '1000px' }}
        >
          <div
            className="w-[148px] sm:w-[205px] md:w-[228px] rounded-[14px] sm:rounded-[18px] bg-[#1E1C19] p-2 sm:p-2.5 border border-[#897653]/50 shadow-[0_20px_35px_-12px_rgba(0,0,0,0.45)] transition-transform duration-200 group-hover:scale-[1.03]"
            style={{ transform: 'rotateY(14deg) rotateX(3deg)' }}
          >
            <div className="w-6 h-1 rounded-full bg-white/15 mx-auto mb-1.5" />
            <div className="aspect-[1819/2572] w-full rounded-[6px] overflow-hidden bg-white">
              <img
                src="/previews/v1/mapas/mapa-004.webp" width={1819} height={2572}
                alt="Tablet exibindo Mapa 004 — Segurança Pública Art. 144"
                className="w-full h-full object-cover"
                loading="eager"
                decoding="sync"
              />
            </div>
          </div>
        </button>

        {/* Livro 3D Central Principal */}
        <div className="relative z-30 mx-1 sm:mx-2">
          <HardcoverBook3D
            bgClass="bg-gradient-to-br from-[#3A342B] via-[#302B23] to-[#211D17]"
            spineClass="bg-[#231F19]"
            accentColor="#D9B65D"
            kicker="Coleção Pré-Edital"
            title="MAPA VISUAL DE APROVAÇÃO"
            subtitle="PMPR 2027"
            size="lg"
            illustration={
              <div className="flex flex-col items-center gap-2 py-2">
                <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-xl bg-[#897653]/20 border border-[#D9B65D]/45 flex items-center justify-center shadow-inner">
                  <GenericEmblem />
                </div>
                <div className="flex items-center gap-1.5 text-[8px] sm:text-[9px] text-[#F5F0E5]/85 font-medium">
                  <span>Mapas</span>
                  <span aria-hidden="true">·</span>
                  <span>Regras</span>
                  <span aria-hidden="true">·</span>
                  <span>Exercícios</span>
                </div>
              </div>
            }
          />
        </div>

        {/* Celular mostrando Mapa 001 real (direita / primeiro plano) */}
        <button
          type="button"
          onClick={() => onPreviewMap?.(0)}
          title="Ampliar visualização do Celular (Mapa 001)"
          className="relative -ml-8 sm:-ml-10 mt-16 sm:mt-20 z-40 group cursor-pointer"
          style={{ perspective: '1000px' }}
        >
          <div
            className="w-[84px] sm:w-[108px] md:w-[118px] rounded-[16px] sm:rounded-[20px] bg-[#181614] p-1.5 sm:p-2 border-2 border-[#D9B65D]/45 shadow-[0_18px_32px_-8px_rgba(0,0,0,0.5)] transition-transform duration-200 group-hover:scale-[1.04]"
            style={{ transform: 'rotateY(-12deg) rotateX(2deg)' }}
          >
            <div className="w-7 h-1 rounded-full bg-white/20 mx-auto mb-1" />
            <div className="aspect-[1819/2572] w-full rounded-[8px] overflow-hidden bg-white">
              <img
                src="/previews/v1/mapas/mapa-001.webp" width={1819} height={2572}
                alt="Celular exibindo Mapa 001 — Crase"
                className="w-full h-full object-cover"
                loading="eager"
                decoding="sync"
              />
            </div>
          </div>
        </button>
      </div>
    </div>
  );
}

/**
 * Mockup isolado do E-book Principal com fundo transparente real
 * (Plano Básico / Tudo o que vai receber / Composição completa)
 */
export function EbookPrincipalMockup({ compact = false }: { compact?: boolean }) {
  return (
    <div
      className={`relative mx-auto select-none ${
        compact ? 'w-[220px] sm:w-[245px]' : 'w-[280px] sm:w-[335px]'
      }`}
    >
      <img
        src="/previews/v1/mockup-principal.webp"
        alt="Mockup 3D do e-book Mapa Visual de Aprovação PMPR 2027 com folhas de mapas visuais"
        className="w-full h-auto block object-contain drop-shadow-[0_14px_24px_rgba(48,43,35,0.18)]"
        loading="lazy"
        decoding="async"
        referrerPolicy="no-referrer"
      />
    </div>
  );
}

const BONUS_IMAGE_MAP: Record<
  BonusItem['id'],
  { src: string; alt: string; label: string }
> = {
  taf: {
    src: '/images/bonus/taf.webp',
    alt: 'Capa 3D ilustrada do Bônus 01 — Guia de Preparação para o TAF PMPR 2027',
    label: 'Bônus 01 — Guia de Preparação para o TAF',
  },
  redacao: {
    src: '/images/bonus/redacao.webp',
    alt: 'Capa 3D ilustrada do Bônus 02 — Redação Descomplicada PMPR 2027',
    label: 'Bônus 02 — Redação Descomplicada',
  },
  simulados: {
    src: '/images/bonus/simulados.webp',
    alt: 'Capa 3D ilustrada do Bônus 03 — Simulados Comentados PMPR 2027',
    label: 'Bônus 03 — Simulados Comentados PMPR',
  },
};

/**
 * Mockups 3D individuais dos 3 Bônus Exclusivos com fundo transparente real
 */
export function BonusMockup({
  id,
  size = 'md',
}: {
  id: BonusItem['id'];
  size?: 'sm' | 'md';
}) {
  const [failed, setFailed] = useState(false);
  const info = BONUS_IMAGE_MAP[id];

  const widthClass =
    size === 'sm' ? 'w-[116px] sm:w-[148px]' : 'w-[235px] sm:w-[265px]';

  if (failed) {
    return (
      <div
        className={`${widthClass} aspect-[3/4] mx-auto rounded-[14px] border border-[#897653]/30 bg-gradient-to-br from-[#10213A] to-[#1D3557] text-white p-4 flex flex-col items-center justify-center text-center shadow-md`}
      >
        <BookOpen className="w-8 h-8 text-[#F4C84A] mb-2" aria-hidden="true" />
        <span className="font-display font-bold text-sm uppercase text-[#F4C84A]">
          {info.label}
        </span>
      </div>
    );
  }

  return (
    <div className={`relative mx-auto select-none ${widthClass}`}>
      <img
        src={info.src.replace('/images/', '/previews/v1/')}
        alt={info.alt}
        onError={() => setFailed(true)}
        className="w-full h-auto block object-contain drop-shadow-[0_12px_20px_rgba(48,43,35,0.16)]"
        loading="lazy"
        decoding="async"
        referrerPolicy="no-referrer"
      />
    </div>
  );
}

/**
 * 8. Mockup Geral Completo: E-book principal + os 3 bônus reunidos em composição de coleção
 */
export function CompleteBundleMockup({ compact = false }: { compact?: boolean }) {
  return (
    <div className="relative w-full max-w-[720px] mx-auto py-3 px-2 select-none">
      <div className="relative flex flex-col items-center">
        {/* Linha traseira com os 3 bônus organizados em leque */}
        <div
          className={`flex items-end justify-center ${
            compact ? 'gap-2 sm:gap-3 -mb-5' : 'gap-3 sm:gap-5 -mb-6'
          }`}
        >
          <div className="-rotate-6 translate-y-2">
            <BonusMockup id="taf" size="sm" />
          </div>
          <div className="z-10">
            <BonusMockup id="redacao" size="sm" />
          </div>
          <div className="rotate-6 translate-y-2">
            <BonusMockup id="simulados" size="sm" />
          </div>
        </div>

        {/* Produto principal em destaque à frente */}
        <div className={`relative z-30 ${compact ? 'scale-95' : 'scale-100'}`}>
          <EbookPrincipalMockup compact={compact} />
        </div>

        <div className="mt-3 inline-flex items-center gap-2 text-xs font-medium text-[#897653]">
          <Target className="w-3.5 h-3.5 text-[#D9B65D]" />
          <span>Coleção Completa: E-book Principal + 3 Bônus Exclusivos</span>
        </div>
      </div>
    </div>
  );
}
