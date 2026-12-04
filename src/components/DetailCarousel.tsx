import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, ZoomIn } from 'lucide-react';
import { DETALHES_MATERIAIS, DetailCropItem } from '../config/siteConfig';

export function DetailCarousel({
  onSelectDetail,
  isLightboxOpen,
}: {
  onSelectDetail: (index: number) => void;
  isLightboxOpen: boolean;
}) {
  const total = DETALHES_MATERIAIS.length;
  const extendedSlides: Array<DetailCropItem & { realIndex: number; keyId: string }> = [
    ...DETALHES_MATERIAIS.map((d, i) => ({ ...d, realIndex: i, keyId: `pre-${d.id}` })),
    ...DETALHES_MATERIAIS.map((d, i) => ({ ...d, realIndex: i, keyId: `mid-${d.id}` })),
    ...DETALHES_MATERIAIS.map((d, i) => ({ ...d, realIndex: i, keyId: `post-${d.id}` })),
  ];

  const [trackIndex, setTrackIndex] = useState(total);
  const [animateTransition, setAnimateTransition] = useState(true);
  const [isPaused, setIsPaused] = useState(false);
  const [slidesPerView, setSlidesPerView] = useState(() => window.innerWidth < 640 ? 1.15 : window.innerWidth < 1024 ? 2.1 : 3);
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

  const pointerStartX = useRef<number | null>(null);
  const pointerDragged = useRef(false);

  useEffect(() => {
    const updateView = () => {
      const w = window.innerWidth;
      if (w < 640) setSlidesPerView(1.15);
      else if (w < 1024) setSlidesPerView(2.1);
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

  useEffect(() => {
    if (!isVisible || isPaused || isLightboxOpen) return;
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }
    const timer = window.setInterval(() => {
      stepNext();
    }, 3400);
    return () => window.clearInterval(timer);
  }, [isVisible, isPaused, isLightboxOpen, stepNext]);

  const activeRealIndex = ((trackIndex % total) + total) % total;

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
    if (dragOffsetPx < -45) stepNext();
    else if (dragOffsetPx > 45) stepPrev();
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
      <div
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
          {extendedSlides.map((item) => (
            <div
              key={item.keyId}
              className="shrink-0 px-2 sm:px-3"
              style={{ width: `${slideWidthPct}%` }}
            >
              <article className="bg-white rounded-[16px] border border-[#897653]/25 shadow-[0_6px_20px_-6px_rgba(48,43,35,0.1)] overflow-hidden flex flex-col h-full">
                {/* Recorte real ampliado */}
                <button
                  type="button"
                  onClick={() => {
                    if (!pointerDragged.current) {
                      onSelectDetail(item.realIndex);
                    }
                  }}
                  className="relative w-full h-[210px] sm:h-[225px] bg-[#F5F0E5] p-3 flex items-center justify-center group cursor-pointer border-b border-[#897653]/15"
                  aria-label={`Ampliar recorte: ${item.etiqueta}`}
                >
                  <img
                    src={item.imageSrc.replace('/images/', '/previews/v1/')}
                    alt={`${item.etiqueta} — ${item.titulo}`}
                    className="max-w-full max-h-full object-contain rounded-lg shadow-xs pointer-events-none"
                    loading="lazy"
                    decoding="async"
                  />
                  <span className="absolute top-2.5 right-2.5 w-8 h-8 rounded-full bg-[#302B23]/85 text-[#D9B65D] flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform">
                    <ZoomIn className="w-4 h-4" />
                  </span>
                </button>

                {/* Texto explicativo */}
                <div className="p-4 sm:p-5 flex flex-col flex-1">
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#897653]">
                    <span className="text-[#302B23] font-bold">{item.etiqueta}</span>
                    <span aria-hidden="true">·</span>
                    <span>{item.origem}</span>
                  </div>
                  <h3 className="mt-1.5 font-display font-bold text-xl text-[#302B23] leading-snug">
                    {item.titulo}
                  </h3>
                  <p className="mt-2 text-sm text-[#4A443B] leading-relaxed">
                    {item.descricao}
                  </p>
                </div>
              </article>
            </div>
          ))}
        </div>
      </div>

      <button
        type="button"
        onClick={stepPrev}
        aria-label="Detalhe anterior"
        className="hidden sm:flex absolute left-1 md:-left-4 top-[42%] -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-white/95 hover:bg-[#302B23] text-[#302B23] hover:text-white border border-[#302B23]/15 shadow-md items-center justify-center transition-colors cursor-pointer"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>

      <button
        type="button"
        onClick={stepNext}
        aria-label="Próximo detalhe"
        className="hidden sm:flex absolute right-1 md:-right-4 top-[42%] -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-white/95 hover:bg-[#302B23] text-[#302B23] hover:text-white border border-[#302B23]/15 shadow-md items-center justify-center transition-colors cursor-pointer"
      >
        <ChevronRight className="w-5 h-5" />
      </button>

      <div className="mt-4 flex items-center justify-center gap-3">
        <button
          type="button"
          onClick={stepPrev}
          aria-label="Detalhe anterior"
          className="sm:hidden w-9 h-9 rounded-full bg-white text-[#302B23] border border-[#302B23]/15 flex items-center justify-center cursor-pointer"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>

        <div className="flex items-center gap-2" role="tablist" aria-label="Selecionar detalhe do material">
          {DETALHES_MATERIAIS.map((d, idx) => {
            const active = idx === activeRealIndex;
            return (
              <button
                key={d.id}
                type="button"
                role="tab"
                aria-selected={active}
                aria-label={`Ver detalhe ${d.etiqueta}`}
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
          aria-label="Próximo detalhe"
          className="sm:hidden w-9 h-9 rounded-full bg-white text-[#302B23] border border-[#302B23]/15 flex items-center justify-center cursor-pointer"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
