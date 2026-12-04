import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Maximize2 } from 'lucide-react';
import { MAPAS_AMOSTRA, MapaItem } from '../config/siteConfig';

export function MapCarousel({
  onSelectMap,
  isLightboxOpen,
}: {
  onSelectMap: (index: number) => void;
  isLightboxOpen: boolean;
}) {
  const total = MAPAS_AMOSTRA.length;
  // Triplicamos os slides para loop infinito suave nos dois sentidos
  const extendedSlides: Array<MapaItem & { realIndex: number; keyId: string }> = [
    ...MAPAS_AMOSTRA.map((m, i) => ({ ...m, realIndex: i, keyId: `pre-${m.id}` })),
    ...MAPAS_AMOSTRA.map((m, i) => ({ ...m, realIndex: i, keyId: `mid-${m.id}` })),
    ...MAPAS_AMOSTRA.map((m, i) => ({ ...m, realIndex: i, keyId: `post-${m.id}` })),
  ];

  const [trackIndex, setTrackIndex] = useState(total);
  const [animateTransition, setAnimateTransition] = useState(true);
  const [isPaused, setIsPaused] = useState(false);
  const [slidesPerView, setSlidesPerView] = useState(() => window.innerWidth < 640 ? 1.22 : window.innerWidth < 1024 ? 2.15 : 3);
  const carouselRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  useEffect(() => {
    const element = carouselRef.current;
    if (!element) return;
    const observer = new IntersectionObserver(([entry]) => setIsVisible(entry.isIntersecting), { threshold: 0.1 });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);
  const [dragOffsetPx, setDragOffsetPx] = useState(0);

  const containerRef = useRef<HTMLDivElement | null>(null);
  const pointerStartX = useRef<number | null>(null);
  const pointerDragged = useRef(false);

  useEffect(() => {
    const updateView = () => {
      const w = window.innerWidth;
      if (w < 640) setSlidesPerView(1.22);
      else if (w < 1024) setSlidesPerView(2.15);
      else setSlidesPerView(3);
    };
    updateView();
    window.addEventListener('resize', updateView);
    return () => window.removeEventListener('resize', updateView);
  }, []);

  const stepNext = useCallback(() => {
    setAnimateTransition(true);
    setTrackIndex((prev) => prev + 1);
  }, []);

  const stepPrev = useCallback(() => {
    setAnimateTransition(true);
    setTrackIndex((prev) => prev - 1);
  }, []);

  // Reposiciona silenciosamente no bloco central ao cruzar os limites do loop infinito
  const handleTransitionEnd = () => {
    if (trackIndex >= total * 2) {
      setAnimateTransition(false);
      setTrackIndex((prev) => prev - total);
    } else if (trackIndex < total) {
      setAnimateTransition(false);
      setTrackIndex((prev) => prev + total);
    }
  };

  useEffect(() => {
    if (!animateTransition) {
      const raf = requestAnimationFrame(() => {
        requestAnimationFrame(() => setAnimateTransition(true));
      });
      return () => cancelAnimationFrame(raf);
    }
  }, [animateTransition]);

  // Movimento automático a cada 3 segundos (respeita prefers-reduced-motion e pausas)
  useEffect(() => {
    if (!isVisible || isPaused || isLightboxOpen) return;
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }
    const timer = window.setInterval(() => {
      stepNext();
    }, 3000);
    return () => window.clearInterval(timer);
  }, [isVisible, isPaused, isLightboxOpen, stepNext]);

  const activeRealIndex = ((trackIndex % total) + total) % total;

  // Suporte a arraste por toque / ponteiro
  const handlePointerDown = (e: React.PointerEvent) => {
    pointerStartX.current = e.clientX;
    pointerDragged.current = false;
    setIsPaused(true);
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (pointerStartX.current === null) return;
    const delta = e.clientX - pointerStartX.current;
    if (Math.abs(delta) > 8) {
      pointerDragged.current = true;
      setDragOffsetPx(delta);
    }
  };

  const handlePointerUp = () => {
    if (pointerStartX.current === null) return;
    if (dragOffsetPx < -45) {
      stepNext();
    } else if (dragOffsetPx > 45) {
      stepPrev();
    }
    pointerStartX.current = null;
    setDragOffsetPx(0);
    window.setTimeout(() => setIsPaused(false), 600);
  };

  const slideWidthPct = 100 / slidesPerView;

  return (
    <div
      ref={carouselRef}
      className="relative"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocusCapture={() => setIsPaused(true)}
      onBlurCapture={() => setIsPaused(false)}
    >
      {/* Viewport do carrossel */}
      <div
        ref={containerRef}
        className="overflow-hidden touch-pan-y select-none cursor-grab active:cursor-grabbing py-2"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
      >
        <div
          className="flex"
          onTransitionEnd={handleTransitionEnd}
          style={{
            transform: `translate3d(calc(-${trackIndex * slideWidthPct}% + ${dragOffsetPx}px), 0, 0)`,
            transition:
              animateTransition && dragOffsetPx === 0
                ? 'transform 520ms cubic-bezier(0.16, 1, 0.3, 1)'
                : 'none',
          }}
        >
          {extendedSlides.map((mapa) => (
            <div
              key={mapa.keyId}
              className="shrink-0 px-2 sm:px-3"
              style={{ width: `${slideWidthPct}%` }}
            >
              <div className="bg-white rounded-[16px] border border-[#302B23]/12 shadow-[0_8px_24px_-8px_rgba(48,43,35,0.14)] overflow-hidden flex flex-col h-full">
                {/* Folha A4 real sem cortes nem marcas-d'água */}
                <button
                  type="button"
                  onClick={() => {
                    if (!pointerDragged.current) {
                      onSelectMap(mapa.realIndex);
                    }
                  }}
                  className="relative w-full aspect-[1819/2572] bg-[#FAF8F4] overflow-hidden group cursor-pointer focus-visible:outline-2 focus-visible:outline-[#D9B65D]"
                  aria-label={`Ampliar ${mapa.numero} — ${mapa.titulo}`}
                >
                  <img
                    src={mapa.imageSrc.replace('/images/', '/previews/v1/')} width={1819} height={2572}
                    alt={`${mapa.numero} — ${mapa.titulo}`}
                    className="w-full h-full object-contain pointer-events-none"
                    loading="lazy"
                    decoding="async"
                  />
                  <span className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-[#302B23]/88 text-white text-[11px] font-medium shadow-md opacity-90 group-hover:opacity-100 transition-opacity">
                    <Maximize2 className="w-3.5 h-3.5 text-[#D9B65D]" />
                    <span>Ampliar</span>
                  </span>
                </button>

                {/* Legenda limpa abaixo da folha */}
                <div className="p-3.5 sm:p-4 border-t border-[#302B23]/10 bg-white">
                  <div className="flex items-center gap-2 text-[11px] font-semibold text-[#897653]">
                    <span>{mapa.numero}</span>
                    <span aria-hidden="true">·</span>
                    <span>{mapa.materia}</span>
                  </div>
                  <h3 className="mt-1 font-display font-bold text-lg sm:text-xl text-[#302B23] leading-tight">
                    {mapa.titulo}
                  </h3>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Setas laterais discretas (desktop e tablet) */}
      <button
        type="button"
        onClick={stepPrev}
        aria-label="Mapa anterior"
        className="hidden sm:flex absolute left-1 md:-left-4 top-[42%] -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-white/95 hover:bg-[#302B23] text-[#302B23] hover:text-white border border-[#302B23]/15 shadow-md items-center justify-center transition-colors cursor-pointer"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>

      <button
        type="button"
        onClick={stepNext}
        aria-label="Próximo mapa"
        className="hidden sm:flex absolute right-1 md:-right-4 top-[42%] -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-white/95 hover:bg-[#302B23] text-[#302B23] hover:text-white border border-[#302B23]/15 shadow-md items-center justify-center transition-colors cursor-pointer"
      >
        <ChevronRight className="w-5 h-5" />
      </button>

      {/* Indicadores de posição + setas acessíveis no celular */}
      <div className="mt-4 flex items-center justify-center gap-3">
        <button
          type="button"
          onClick={stepPrev}
          aria-label="Mapa anterior"
          className="sm:hidden w-9 h-9 rounded-full bg-[#F5F0E5] text-[#302B23] border border-[#302B23]/15 flex items-center justify-center cursor-pointer"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>

        <div className="flex items-center gap-2" role="tablist" aria-label="Selecionar mapa visual">
          {MAPAS_AMOSTRA.map((m, idx) => {
            const active = idx === activeRealIndex;
            return (
              <button
                key={m.id}
                type="button"
                role="tab"
                aria-selected={active}
                aria-label={`Ver ${m.numero}`}
                onClick={() => {
                  setAnimateTransition(true);
                  setTrackIndex(total + idx);
                }}
                className={`h-2.5 rounded-full transition-all cursor-pointer ${
                  active ? 'w-7 bg-[#302B23]' : 'w-2.5 bg-[#897653]/35 hover:bg-[#897653]/65'
                }`}
              />
            );
          })}
        </div>

        <button
          type="button"
          onClick={stepNext}
          aria-label="Próximo mapa"
          className="sm:hidden w-9 h-9 rounded-full bg-[#F5F0E5] text-[#302B23] border border-[#302B23]/15 flex items-center justify-center cursor-pointer"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
