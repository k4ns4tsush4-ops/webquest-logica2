import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { HERO_IMAGE_PATH } from '../data/webquestData';

const SUMMARY_STRIP = [
  { label: 'Estrutura', value: '8 Elementos', detail: 'Introdução às Referências' },
  { label: 'Trabalho em Grupo', value: '4 Especialistas', detail: 'Papéis complementares' },
  { label: 'Metodologia', value: 'Bernie Dodge', detail: 'Pesquisa orientada (1995)' },
  { label: 'Prática Interativa', value: 'Laboratório', detail: 'Tabelas-verdade em tempo real' },
];

export function HeroSection() {
  const [imgError, setImgError] = useState(false);

  return (
    <section id="topo" className="pt-10 pb-14 border-b border-slate-200 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-xs sm:text-sm font-medium text-slate-500 mb-3">
              WebQuest de Lógica Matemática · Metodologia Bernie Dodge (1995)
            </p>

            <h1 className="text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.15] font-semibold text-slate-900 tracking-tight mb-5">
              Da notícia à tabela-verdade: investigando argumentos com Lógica Matemática
            </h1>

            <p className="text-base text-slate-600 leading-relaxed mb-7 max-w-xl">
              Uma WebQuest completa e interativa sobre Lógica Proposicional, validade dedutiva e detecção de falácias. Criada para orientar pesquisas em grupo na internet, testar fórmulas ao vivo e entregar o roteiro completo pedido pelo professor.
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href="#tarefa"
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-blue-700 rounded-lg hover:bg-blue-800 transition-colors whitespace-nowrap shrink-0"
              >
                Ver Missão e Tarefa
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="#laboratorio"
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-slate-800 bg-slate-100 border border-slate-200 rounded-lg hover:bg-slate-200/70 transition-colors whitespace-nowrap shrink-0"
              >
                Abrir Laboratório Lógico
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="h-full min-h-[260px] lg:min-h-[360px] rounded-xl overflow-hidden border border-slate-200 bg-slate-100">
              {!imgError ? (
                <img
                  src={HERO_IMAGE_PATH}
                  alt="Ilustração editorial com diagramas de Venn, compasso geométrico e fórmulas de lógica matemática sobre papel quadriculado"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-slate-100 to-blue-50">
                  <span
                    className="text-3xl font-mono text-blue-700 mb-2"
                    aria-hidden="true"
                  >
                    (P → Q) ∧ P ⊢ Q
                  </span>
                  <p className="text-sm font-medium text-slate-700">
                    WebQuest de Lógica Matemática
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="mt-10 pt-8 border-t border-slate-200 grid grid-cols-2 lg:grid-cols-4 gap-6">
          {SUMMARY_STRIP.map((item) => (
            <div key={item.label}>
              <p className="text-xs font-medium text-slate-500">{item.label}</p>
              <p className="text-lg font-semibold text-slate-900 mt-1 tabular-nums">
                {item.value}
              </p>
              <p className="text-xs text-slate-600 mt-0.5">{item.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
