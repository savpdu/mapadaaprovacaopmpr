import React, { useEffect, useState } from 'react';
import { ChevronDown, Mail, X } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';

const FAQ_ITEMS = [
  {
    q: 'O material é físico ou digital?',
    a: 'O material é digital, em PDF, e pode ser consultado em dispositivos compatíveis ou impresso.',
  },
  {
    q: 'O material serve para quem está começando?',
    a: 'Sim. Ele foi desenvolvido com explicações objetivas, exemplos e elementos visuais para facilitar a compreensão dos assuntos.',
  },
  {
    q: 'É um material oficial da PMPR?',
    a: 'Não. É um material preparatório independente, sem vínculo institucional com a Polícia Militar do Paraná.',
  },
  {
    q: 'Qual a diferença entre os dois planos?',
    a: 'O Plano Básico inclui o e-book principal. O Plano Completo inclui o e-book principal, os três bônus exclusivos e a atualização pós-edital com conteúdo atualizado para aprovação.',
  },
  {
    q: 'Preciso esperar o edital sair para estudar?',
    a: 'Não. É possível iniciar a preparação antecipadamente com a base pré-edital. No Plano Completo, você também recebe a atualização pós-edital com conteúdo atualizado após a publicação oficial.',
  },
  {
    q: 'Posso imprimir o material?',
    a: 'Sim. As páginas foram desenvolvidas em formato adequado para impressão e consulta digital.',
  },
  {
    q: 'Existe mensalidade?',
    a: 'Não. Os dois planos possuem pagamento único.',
  },
  {
    q: 'Tenho garantia?',
    a: 'Sim. Você pode solicitar reembolso dentro do prazo de 7 dias após a compra.',
  },
  {
    q: 'O material garante aprovação?',
    a: 'Não. É uma ferramenta de apoio aos estudos. A aprovação depende da preparação individual, dos critérios do concurso e do desempenho nas etapas exigidas.',
  },
  {
    q: 'Posso pagar via Pix ou cartão?',
    a: 'As formas de pagamento disponíveis serão apresentadas no checkout.',
  },
];

export function FaqAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="space-y-3 max-w-3xl mx-auto">
      {FAQ_ITEMS.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div
            key={item.q}
            className="rounded-[14px] border border-[#897653]/25 bg-white shadow-[0_2px_10px_-4px_rgba(48,43,35,0.06)] overflow-hidden"
          >
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              aria-expanded={isOpen}
              className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left hover:bg-[#F5F0E5]/55 transition-colors cursor-pointer min-h-[52px]"
            >
              <span className="font-semibold text-[15px] sm:text-base text-[#302B23]">
                {item.q}
              </span>
              <ChevronDown
                className={`w-5 h-5 text-[#897653] shrink-0 transition-transform duration-200 ${
                  isOpen ? 'rotate-180 text-[#302B23]' : ''
                }`}
              />
            </button>
            <div className="accordion-content" data-open={isOpen ? 'true' : 'false'}>
              <div className="accordion-inner">
                <div className="px-5 pb-4 pt-1 text-sm sm:text-[15px] text-[#4A443B] leading-relaxed border-t border-[#F5F0E5]">
                  {item.a}
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export type LegalModalType = 'privacidade' | 'termos' | 'reembolso' | 'suporte' | null;

export function LegalInfoModal({
  modalType,
  onClose,
}: {
  modalType: LegalModalType;
  onClose: () => void;
}) {
  useEffect(() => {
    if (!modalType) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [modalType, onClose]);

  if (!modalType) return null;

  const contentMap: Record<Exclude<LegalModalType, null>, { title: string; paragraphs: string[] }> = {
    privacidade: {
      title: 'Política de Privacidade',
      paragraphs: [
        'Esta página tem finalidade exclusivamente informativa e comercial para apresentação do material digital Mapa Visual de Aprovação PMPR 2027.',
        'Os dados necessários para processamento do pagamento e entrega do arquivo digital são coletados diretamente no ambiente seguro da plataforma de checkout configurada.',
        'Parâmetros de origem da visita (como tags UTM) podem ser mantidos no encaminhamento ao checkout para identificação de campanhas, sem armazenamento de dados sensíveis nesta página.',
        'Em caso de dúvidas sobre privacidade ou solicitação relacionada aos seus dados de compra, utilize o canal de atendimento informado após a confirmação do pedido.',
      ],
    },
    termos: {
      title: 'Termos de Uso',
      paragraphs: [
        'O Mapa Visual de Aprovação PMPR 2027 é um material educacional digital (PDF) independente, desenvolvido com foco em organização visual de estudos pré-edital.',
        'Este material não possui vínculo institucional, autorização ou associação oficial com a Polícia Militar do Paraná, com o Governo do Estado do Paraná ou com a banca examinadora FGV.',
        'O conteúdo destina-se ao uso individual do comprador, sendo vedada a redistribuição comercial ou compartilhamento público sem autorização.',
        'Informações preliminares sobre vagas, banca e cronograma têm caráter de previsão pré-edital e devem sempre ser conferidas nos documentos oficiais do concurso.',
      ],
    },
    reembolso: {
      title: 'Política de Reembolso (7 Dias)',
      paragraphs: [
        'O comprador conta com prazo de 7 (sete) dias corridos após a confirmação da compra para conhecer o material digital.',
        'Caso o material não atenda às expectativas dentro desse período, o pedido de reembolso pode ser solicitado diretamente pelos canais informados no comprovante de compra da plataforma de pagamento.',
        'Após a solicitação dentro do prazo legal de garantia, o estorno é processado conforme o meio de pagamento utilizado no checkout.',
      ],
    },
    suporte: {
      title: 'Contato e Suporte',
      paragraphs: [
        `Canal de atendimento ao comprador: ${SITE_CONFIG.support.canalAtendimento}.`,
        `E-mail de suporte configurável: ${SITE_CONFIG.support.emailPlaceholder}.`,
        `Horário de resposta: ${SITE_CONFIG.support.horarioAtendimento}.`,
        'Ao entrar em contato sobre um pedido já realizado, informe o e-mail utilizado na compra ou o código da transação recebido no checkout.',
      ],
    },
  };

  const active = contentMap[modalType];

  return (
    <div
      className="fixed inset-0 z-50 bg-black/65 backdrop-blur-xs flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label={active.title}
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg rounded-[16px] bg-white border border-[#897653]/30 shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 px-5 py-4 bg-[#302B23] text-white">
          <h3 className="font-display font-bold text-xl tracking-wide uppercase text-[#D9B65D]">
            {active.title}
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar janela"
            className="w-9 h-9 rounded-lg bg-white/10 hover:bg-white/20 flex items-center justify-center text-white cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5 sm:p-6 space-y-3 text-sm text-[#3A342B] leading-relaxed">
          {active.paragraphs.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
          {modalType === 'suporte' && (
            <div className="pt-2">
              <a
                href={`mailto:${SITE_CONFIG.support.emailPlaceholder}`}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#F5F0E5] border border-[#897653]/30 text-[#302B23] font-semibold text-xs hover:bg-[#ebe3d2] transition-colors"
              >
                <Mail className="w-4 h-4 text-[#897653]" />
                <span>{SITE_CONFIG.support.emailPlaceholder}</span>
              </a>
            </div>
          )}
        </div>

        <div className="px-5 py-3 bg-[#F5F0E5] border-t border-[#897653]/20 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-lg bg-[#302B23] text-white text-xs font-semibold hover:bg-[#433C31] transition-colors cursor-pointer"
          >
            Entendi
          </button>
        </div>
      </div>
    </div>
  );
}
