import { CheckSquare, Square } from 'lucide-react';
import { TASK_CHECKLIST } from '../data/webquestData';

interface IntroTaskSectionProps {
  completedSteps: Record<string, boolean>;
  onToggleStep: (id: string) => void;
}

export function IntroTaskSection({
  completedSteps,
  onToggleStep,
}: IntroTaskSectionProps) {
  const completedCount = TASK_CHECKLIST.filter((item) => completedSteps[item.id]).length;

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-14 space-y-14">
      <section id="introducao" className="scroll-mt-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-4">
            <p className="text-xs font-medium text-blue-700 mb-2">
              Elemento 1 da WebQuest
            </p>
            <h2 className="text-2xl sm:text-3xl font-semibold text-slate-900">
              01. Introdução
            </h2>
          </div>

          <div className="lg:col-span-8 space-y-4 text-slate-700 leading-relaxed text-[15px] sm:text-base">
            <p>
              Todos os dias lemos manchetes, contratos digitais, regras de jogos e argumentos em redes sociais que afirmam: <em>“Se A acontece, então B é inevitável”</em>. Sem ferramentas de análise, navegar na internet pode virar apenas um acúmulo disperso de informações sem critério.
            </p>
            <p>
              A <strong>Lógica Matemática</strong> oferece o método exato para transformar afirmações em proposições formais e testar, sem achismos, se uma conclusão realmente decorre das suas premissas. Nesta WebQuest, você e sua equipe deixam o papel de leitores passivos e assumem o papel de investigadores lógicos usando fontes selecionadas da web e um laboratório interativo de tabelas-verdade.
            </p>

            <div className="pt-3 grid grid-cols-1 sm:grid-cols-3 gap-4 border-t border-slate-200">
              <div>
                <p className="text-sm font-semibold text-slate-900">Por que estudar?</p>
                <p className="text-xs text-slate-600 mt-1">
                  Sustenta programação, bancos de dados, circuitos digitais e leitura crítica.
                </p>
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-900">Foco desta missão</p>
                <p className="text-xs text-slate-600 mt-1">
                  Cálculo proposicional, conectivos, tabelas-verdade e falácias formais.
                </p>
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-900">Formato WebQuest</p>
                <p className="text-xs text-slate-600 mt-1">
                  Pesquisa orientada em links confiáveis com papéis de especialistas em grupo.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="border-t border-slate-200" />

      <section id="tarefa" className="scroll-mt-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-4">
            <p className="text-xs font-medium text-blue-700 mb-2">
              Elemento 2 da WebQuest
            </p>
            <h2 className="text-2xl sm:text-3xl font-semibold text-slate-900 mb-3">
              02. Tarefa da Equipe
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              A tarefa precisa ser exequível, concreta e estimulante. Marquem abaixo cada etapa concluída pela equipe.
            </p>
            <p className="mt-4 text-xs font-medium text-slate-700 tabular-nums">
              Progresso da missão: {completedCount} de {TASK_CHECKLIST.length} etapas concluídas
            </p>
          </div>

          <div className="lg:col-span-8 bg-white border border-slate-200 rounded-xl p-6 space-y-5">
            <div>
              <h3 className="text-lg font-semibold text-slate-900">
                Desafio: Auditoria Lógica de Argumentos Reais
              </h3>
              <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">
                Em grupos de até 4 estudantes, vocês devem produzir um <strong>Dossiê Lógico</strong> analisando 3 argumentos coletados na internet (notícias, cláusulas de regulamento ou debates). Cada caso deve ser traduzido para símbolos lógicos (<code className="font-mono text-xs bg-slate-100 px-1.5 py-0.5 rounded">P, Q, R</code>), verificado por tabela-verdade e classificado como <strong>Válido</strong> ou <strong>Falacioso</strong>.
              </p>
            </div>

            <div className="divide-y divide-slate-200 border-t border-slate-200">
              {TASK_CHECKLIST.map((item) => {
                const checked = Boolean(completedSteps[item.id]);
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onToggleStep(item.id)}
                    aria-pressed={checked}
                    className="w-full py-3.5 flex items-start gap-3 text-left hover:bg-slate-50 transition-colors rounded-md px-2 -mx-2 cursor-pointer"
                  >
                    <span className="mt-0.5 text-blue-700 shrink-0">
                      {checked ? (
                        <CheckSquare className="w-5 h-5" />
                      ) : (
                        <Square className="w-5 h-5 text-slate-400" />
                      )}
                    </span>
                    <span>
                      <span
                        className={`block text-sm font-medium ${
                          checked ? 'text-slate-500 line-through' : 'text-slate-900'
                        }`}
                      >
                        {item.label}
                      </span>
                      <span className="block text-xs text-slate-600 mt-0.5">
                        {item.detail}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
