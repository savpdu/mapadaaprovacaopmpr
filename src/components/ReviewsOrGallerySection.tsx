import React from 'react';
import { Eye, Star } from 'lucide-react';
import { MAPAS_AMOSTRA, SITE_CONFIG } from '../config/siteConfig';

export function ReviewsOrGallerySection({
  onSelectMap,
}: {
  onSelectMap: (index: number) => void;
}) {
  const reviews = SITE_CONFIG.realReviews;

  // Enquanto não houver avaliações reais cadastradas, oculta a seção de avaliações
  // e exibe a demonstração adicional das páginas reais do material.
  if (reviews.length > 0) {
    return (
      <section className="py-12 sm:py-16 px-4 bg-[#F5F0E5]" aria-labelledby="avaliacoes-titulo">
        <div className="max-w-5xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-8">
            <h2
              id="avaliacoes-titulo"
              className="font-display font-bold text-3xl sm:text-4xl text-[#302B23] tracking-tight"
            >
              Avaliações de quem já adquiriu o material
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {reviews.map((rev) => (
              <article
                key={rev.id}
                className="rounded-[16px] bg-white p-5 border border-[#897653]/20 shadow-sm flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-1 text-[#D9B65D]" aria-label={`Nota ${rev.rating} de 5`}>
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className={`w-4 h-4 ${
                          i < rev.rating ? 'fill-[#D9B65D] text-[#D9B65D]' : 'text-neutral-300'
                        }`}
                      />
                    ))}
                  </div>
                  <p className="mt-3 text-sm text-[#222222] leading-relaxed">“{rev.comment}”</p>
                </div>
                <div className="mt-4 pt-3 border-t border-[#F5F0E5] text-xs text-[#897653]">
                  <span className="font-semibold text-[#302B23]">{rev.author}</span>
                  {rev.city && <span> · {rev.city}</span>}
                  <span> · {rev.date}</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      className="py-12 sm:py-16 px-4 bg-white border-t border-[#897653]/15"
      aria-labelledby="galeria-adicional-titulo"
    >
      <div className="max-w-5xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-8">
          <p className="text-xs font-semibold tracking-widest uppercase text-[#897653]">
            Demonstração das Páginas Reais
          </p>
          <h2
            id="galeria-adicional-titulo"
            className="mt-1.5 font-display font-bold text-3xl sm:text-4xl text-[#302B23] tracking-tight text-balance"
          >
            Inspecione cada página do material em tamanho real
          </h2>
          <p className="mt-2.5 text-sm sm:text-base text-[#4A443B]">
            Toque em qualquer folha abaixo para ampliar e conferir a clareza da diagramação, dos exemplos e dos gabaritos.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5 sm:gap-4">
          {MAPAS_AMOSTRA.map((mapa, index) => (
            <button
              key={mapa.id}
              type="button"
              onClick={() => onSelectMap(index)}
              className="group text-left rounded-[14px] bg-[#FAF8F4] border border-[#897653]/25 overflow-hidden shadow-xs hover:shadow-md hover:border-[#302B23]/40 transition-all cursor-pointer flex flex-col"
            >
              <div className="relative aspect-[1819/2572] w-full bg-white overflow-hidden">
                <img
                  src={mapa.imageSrc.replace('/images/', '/previews/v1/')} width={1819} height={2572}
                  alt={`${mapa.numero} — ${mapa.titulo}`}
                  className="w-full h-full object-contain group-hover:scale-[1.02] transition-transform duration-200"
                  loading="lazy"
                  decoding="async"
                />
                <div className="absolute inset-x-0 bottom-0 p-2 bg-gradient-to-t from-[#302B23]/75 via-[#302B23]/25 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-white">
                    <Eye className="w-3.5 h-3.5 text-[#D9B65D]" />
                    <span>Ampliar página</span>
                  </span>
                </div>
              </div>
              <div className="p-2.5 border-t border-[#897653]/15">
                <div className="text-[10px] font-bold text-[#897653] uppercase">{mapa.numero}</div>
                <div className="text-xs font-semibold text-[#302B23] leading-snug line-clamp-2 mt-0.5">
                  {mapa.titulo}
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
