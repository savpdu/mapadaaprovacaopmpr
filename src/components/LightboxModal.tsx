import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, X, ZoomIn, ZoomOut } from 'lucide-react';

export interface LightboxSlide {
  title: string;
  subtitle?: string;
  imageSrc: string;
  caption?: string;
}

export function LightboxModal({
  slides,
  currentIndex,
  onClose,
  onNavigate,
}: {
  slides: LightboxSlide[];
  currentIndex: number | null;
  onClose: () => void;
  onNavigate: (nextIndex: number) => void;
}) {
  const [zoomed, setZoomed] = useState(false);

  useEffect(() => {
    setZoomed(false);
  }, [currentIndex]);

  useEffect(() => {
    if (currentIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') {
        onNavigate((currentIndex + 1) % slides.length);
      }
      if (e.key === 'ArrowLeft') {
        onNavigate((currentIndex - 1 + slides.length) % slides.length);
      }
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [currentIndex, slides.length, onClose, onNavigate]);

  if (currentIndex === null || !slides[currentIndex]) return null;
  const active = slides[currentIndex];

  return (
    <div
      className="fixed inset-0 z-50 bg-[#1B1814]/92 backdrop-blur-xs flex flex-col"
      role="dialog"
      aria-modal="true"
      aria-label={`Visualização ampliada: ${active.title}`}
      onClick={onClose}
    >
      {/* Barra superior da ampliação */}
      <div
        className="flex items-center justify-between gap-3 px-4 py-3 bg-[#302B23] border-b border-[#D9B65D]/30 text-white shrink-0"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="min-w-0">
          {active.subtitle && (
            <div className="text-[11px] font-semibold uppercase tracking-wider text-[#D9B65D] truncate">
              {active.subtitle}
            </div>
          )}
          <div className="text-sm sm:text-base font-semibold truncate">{active.title}</div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setZoomed((z) => !z)}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-medium text-white transition-colors min-h-[40px] cursor-pointer"
            aria-label={zoomed ? 'Reduzir ampliação' : 'Ampliar folha'}
          >
            {zoomed ? <ZoomOut className="w-4 h-4" /> : <ZoomIn className="w-4 h-4" />}
            <span className="hidden sm:inline">{zoomed ? 'Ajustar' : 'Aproximar'}</span>
          </button>

          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#D9B65D] hover:bg-[#c5a34d] text-[#302B23] text-xs font-bold transition-colors min-h-[40px] cursor-pointer"
            aria-label="Fechar ampliação"
          >
            <X className="w-4 h-4" />
            <span>Fechar</span>
          </button>
        </div>
      </div>

      {/* Área da imagem */}
      <div
        className="relative flex-1 overflow-auto flex items-center justify-center p-3 sm:p-6"
        onClick={onClose}
      >
        {slides.length > 1 && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onNavigate((currentIndex - 1 + slides.length) % slides.length);
            }}
            className="fixed left-2 sm:left-5 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-[#302B23]/90 hover:bg-[#302B23] border border-[#D9B65D]/50 text-white flex items-center justify-center shadow-lg transition-colors cursor-pointer"
            aria-label="Página anterior"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
        )}

        <div
          className={`transition-transform duration-200 ${
            zoomed ? 'max-w-none w-[920px] sm:w-[1100px] my-auto' : 'max-w-full max-h-full flex items-center justify-center'
          }`}
          onClick={(e) => e.stopPropagation()}
        >
          <img
            src={active.imageSrc}
            alt={active.title}
            className={`rounded-lg shadow-2xl bg-white ${
              zoomed ? 'w-full h-auto' : 'max-h-[80vh] w-auto object-contain'
            }`}
          />
        </div>

        {slides.length > 1 && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onNavigate((currentIndex + 1) % slides.length);
            }}
            className="fixed right-2 sm:right-5 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-[#302B23]/90 hover:bg-[#302B23] border border-[#D9B65D]/50 text-white flex items-center justify-center shadow-lg transition-colors cursor-pointer"
            aria-label="Próxima página"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        )}
      </div>

      {/* Rodapé com legenda e contador */}
      <div
        className="px-4 py-2.5 bg-[#302B23] border-t border-white/10 text-center text-xs text-[#F5F0E5] shrink-0"
        onClick={(e) => e.stopPropagation()}
      >
        <span className="tabular-nums font-semibold text-[#D9B65D] mr-2">
          {currentIndex + 1} / {slides.length}
        </span>
        {active.caption && <span>{active.caption}</span>}
      </div>
    </div>
  );
}
