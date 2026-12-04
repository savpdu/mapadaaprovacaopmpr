import React, { useCallback, useRef, useState } from 'react';
import { ArrowLeftRight } from 'lucide-react';

/**
 * Comparador interativo Antes e Depois (arrastável)
 * Esquerda: Estudo desorganizado (texto corrido denso de apostila tradicional)
 * Direita: Estudo com o Mapa Visual real (Mapa 004 — Segurança Pública Art. 144)
 */
export function BeforeAfterMapSlider() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [position, setPosition] = useState<number>(50);
  const [isDragging, setIsDragging] = useState<boolean>(false);

  const updatePositionFromClientX = useCallback((clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.width <= 0) return;
    const pct = ((clientX - rect.left) / rect.width) * 100;
    const clamped = Math.max(4, Math.min(96, pct));
    setPosition(clamped);
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.currentTarget.setPointerCapture(e.pointerId);
    setIsDragging(true);
    updatePositionFromClientX(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    updatePositionFromClientX(e.clientX);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    setIsDragging(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setPosition((p) => Math.max(4, p - 4));
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      setPosition((p) => Math.min(96, p + 4));
    }
  };

  return (
    <div className="w-full max-w-3xl mx-auto">
      <p className="text-center text-xs sm:text-sm text-[#4A443B] max-w-2xl mx-auto mb-3.5 leading-relaxed">
        À esquerda, o conteúdo em <strong className="text-[#991B1B]">texto corrido (estudo desorganizado)</strong> como nas apostilas tradicionais. À direita, o mesmo assunto no <strong className="text-[#14532D]">Mapa Visual</strong> — arraste para comparar.
      </p>

      <div
        ref={containerRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        className="relative w-full h-[350px] sm:h-[450px] md:h-[500px] rounded-[16px] border-2 border-[#D9B65D] bg-white shadow-[0_14px_34px_-12px_rgba(48,43,35,0.22)] overflow-hidden select-none touch-pan-y cursor-ew-resize"
      >
        {/* CAMADA BASE (DIREITA): ESTUDO COM O MAPA VISUAL REAL */}
        <div className="absolute inset-0 bg-[#EFECE4] overflow-hidden">
          <img
            src="/previews/v1/mapas/mapa-004.webp" width={1819} height={2572}
            alt="Estudo com o Mapa Visual — Mapa 004 Segurança Pública Art. 144 PMPR 2027"
            className="w-full h-full object-cover object-top pointer-events-none"
            draggable={false}
            loading="lazy"
            decoding="async"
          />
        </div>

        {/* CAMADA SUPERIOR RECORTADA (ESQUERDA): ANTES — TEXTO CORRIDO DESORGANIZADO */}
        <div
          className="absolute inset-0 bg-[#FCFCFA] overflow-hidden pointer-events-none"
          style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
          aria-hidden="true"
        >
          <div className="h-full w-full px-5 sm:px-10 pt-14 sm:pt-16 pb-8 text-[#262626] overflow-hidden">
            <div className="max-w-3xl mx-auto">
              <div className="text-[11px] sm:text-xs text-[#6B7280] border-b border-neutral-300 pb-1.5 mb-3 font-sans">
                Direito Constitucional — Título V, Capítulo III · Apostila de Texto Corrido (pág. 142)
              </div>

              <h4 className="font-serif font-bold text-base sm:text-xl text-[#111827] mb-2.5">
                4.2 Da Segurança Pública e das Atribuições Constitucionais (Art. 144)
              </h4>

              <div className="font-serif text-[12px] sm:text-[14.5px] leading-[1.68] text-[#1F2937] space-y-3 text-justify">
                <p>
                  A Constituição Federal de 1988 estabelece, no caput do seu artigo 144, que a segurança pública, dever do Estado, direito e responsabilidade de todos, é exercida para a preservação da ordem pública e da incolumidade das pessoas e do patrimônio, através dos seguintes órgãos: polícia federal, polícia rodoviária federal, polícia ferroviária federal, polícias civis, polícias militares e corpos de bombeiros militares, além das polícias penais federal, estaduais e distrital.
                </p>
                <p>
                  No que concerne às atribuições específicas, dispõe o § 4º que às polícias civis, dirigidas por delegados de polícia de carreira, incumbem, ressalvada a competência da União, as funções de polícia judiciária e a apuração de infrações penais, exceto as militares. Por sua vez, nos termos do § 5º do referido dispositivo constitucional, às polícias militares cabem a polícia ostensiva e a preservação da ordem pública; aos corpos de bombeiros militares, além das atribuições definidas em lei, incumbe a execução de atividades de defesa civil.
                </p>
                <p>
                  Outrossim, conforme preconiza o § 6º, as polícias militares e os corpos de bombeiros militares, forças auxiliares e reserva do Exército subordinam-se, juntamente com as polícias civis e as polícias penais estaduais e distrital, aos Governadores dos Estados, do Distrito Federal e dos Territórios, enquanto a polícia rodoviária federal realiza o patrulhamento ostensivo das rodovias federais (§ 2º) e a polícia ferroviária federal o das ferrovias federais (§ 3º).
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* ETIQUETA ESQUERDA: ANTES */}
        <div
          className={`absolute top-3 left-3 z-20 pointer-events-none transition-opacity duration-150 ${
            position < 18 ? 'opacity-0' : 'opacity-100'
          }`}
        >
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[8px] bg-[#991B1B] text-white text-[10px] sm:text-xs font-bold tracking-wider uppercase shadow-md">
            ANTES · ESTUDO DESORGANIZADO
          </span>
        </div>

        {/* ETIQUETA DIREITA: DEPOIS */}
        <div
          className={`absolute top-3 right-3 z-20 pointer-events-none transition-opacity duration-150 ${
            position > 82 ? 'opacity-0' : 'opacity-100'
          }`}
        >
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[8px] bg-[#16803C] text-white text-[10px] sm:text-xs font-bold tracking-wider uppercase shadow-md border border-[#D9B65D]/60">
            DEPOIS · ESTUDO COM O MAPA VISUAL
          </span>
        </div>

        {/* LINHA DIVISÓRIA E ALÇA ARRASTÁVEL */}
        <div
          className="absolute inset-y-0 z-30 pointer-events-none"
          style={{ left: `${position}%` }}
        >
          <div className="w-[2.5px] h-full -ml-[1.25px] bg-[#D9B65D] shadow-[0_0_8px_rgba(48,43,35,0.45)]" />

          <div
            role="slider"
            tabIndex={0}
            aria-label="Comparar antes com texto corrido e depois com Mapa Visual"
            aria-valuemin={4}
            aria-valuemax={96}
            aria-valuenow={Math.round(position)}
            onKeyDown={handleKeyDown}
            className="pointer-events-auto absolute top-1/2 left-0 -translate-x-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-[#D9B65D] border-2 border-[#302B23] text-[#302B23] shadow-[0_4px_14px_rgba(0,0,0,0.3)] flex items-center justify-center hover:scale-105 transition-transform focus-visible:outline-2 focus-visible:outline-[#302B23]"
          >
            <ArrowLeftRight className="w-5 h-5" strokeWidth={2.3} aria-hidden="true" />
          </div>
        </div>
      </div>

      {/* LEGENDA DISCRETA DE INTERAÇÃO */}
      <div className="mt-2.5 flex items-center justify-center gap-2 text-xs font-medium text-[#897653]">
        <ArrowLeftRight className="w-3.5 h-3.5 text-[#D9B65D]" aria-hidden="true" />
        <span>Clique e arraste a barra dourada para comparar Antes e Depois</span>
      </div>
    </div>
  );
}
