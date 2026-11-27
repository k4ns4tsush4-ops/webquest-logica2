import { RUBRIC_CRITERIA } from '../data/webquestData';
import { calculateRubricTotal } from '../logic/propositional';

interface GuidanceRubricSectionProps {
  rubricScores: Record<string, number>;
  onSelectScore: (criterionId: string, score: number) => void;
}

const ORGANIZATION_GUIDES = [
  {
    title: 'Separe proposições de frases sem valor lógico',
    detail:
      'Perguntas, ordens e exclamações não são proposições lógicas. Trabalhem apenas com sentenças declarativas que possam ser verdadeiras (V) ou falsas (F).',
  },
  {
    title: 'Registre um dicionário único por argumento',
    detail:
      'Antes de montar qualquer fórmula, escrevam explicitamente o significado de cada letra (ex.: P = "O arquivo foi salvo"). Isso evita ambiguidade durante a revisão em grupo.',
  },
  {
    title: 'Verifique equivalências antes de concluir',
    detail:
      'Muitos erros ocorrem ao confundir "Se P então Q" (P → Q) com sua recíproca (Q → P). Usem o Validador de Argumentos para provar com tabela-verdade.',
  },
];

export function GuidanceRubricSection({
  rubricScores,
  onSelectScore,
}: GuidanceRubricSectionProps) {
  const totalScore = calculateRubricTotal(rubricScores);

  const performanceBand =
    totalScore >= 8.5
      ? 'Desempenho Exemplar · Pronto para publicação'
      : totalScore >= 7.0
        ? 'Desempenho Proficiente · Pequenos ajustes recomendados'
        : totalScore >= 5.0
          ? 'Em Desenvolvimento · Revisar formalização e contraexemplos'
          : 'Inicial · Retomar a Etapa 2 do Processo';

  return (
    <section id="orientacao" className="scroll-mt-20 py-14">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-4">
            <p className="text-xs font-medium text-blue-700 mb-2">
              Elemento 5 da WebQuest
            </p>
            <h2 className="text-2xl sm:text-3xl font-semibold text-slate-900 mb-3">
              05. Orientação e Avaliação
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Orientações práticas para organizar a pesquisa e rubrica interativa para o grupo realizar a autoavaliação antes de entregar ao professor.
            </p>
          </div>

          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
            {ORGANIZATION_GUIDES.map((guide, index) => (
              <div
                key={guide.title}
                className="bg-white border border-slate-200 rounded-xl p-5"
              >
                <p className="font-mono text-xs text-blue-700 mb-2 tabular-nums">
                  Guia 0{index + 1}
                </p>
                <h3 className="text-sm font-semibold text-slate-900 mb-1.5">
                  {guide.title}
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {guide.detail}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200">
            <div>
              <h3 className="text-lg font-semibold text-slate-900">
                Rubrica de Autoavaliação da WebQuest
              </h3>
              <p className="text-xs text-slate-600 mt-0.5">
                Selecione o nível alcançado pelo grupo em cada um dos quatro critérios.
              </p>
            </div>

            <div className="text-left sm:text-right">
              <p className="text-xs text-slate-500">Pontuação estimada</p>
              <p
                data-testid="rubric-total"
                className="text-2xl font-semibold font-mono text-blue-700 tabular-nums"
              >
                {totalScore.toFixed(1).replace('.', ',')} / 10,0
              </p>
              <p className="text-xs font-medium text-slate-700">{performanceBand}</p>
            </div>
          </div>

          <div className="space-y-6">
            {RUBRIC_CRITERIA.map((criterion) => {
              const currentScore = rubricScores[criterion.id] ?? 2.0;
              return (
                <div key={criterion.id} className="space-y-2.5">
                  <div className="flex items-center justify-between gap-4">
                    <h4 className="text-sm font-semibold text-slate-900">
                      {criterion.title}
                    </h4>
                    <span className="text-xs font-mono text-slate-500 tabular-nums">
                      {criterion.weightLabel}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
                    {criterion.levels.map((level) => {
                      const selected = currentScore === level.score;
                      return (
                        <button
                          key={level.label}
                          type="button"
                          aria-pressed={selected}
                          onClick={() => onSelectScore(criterion.id, level.score)}
                          className={`text-left p-3 rounded-lg border transition-colors cursor-pointer ${
                            selected
                              ? 'bg-blue-50 border-blue-700 text-slate-900'
                              : 'bg-slate-50 border-slate-200 hover:bg-slate-100 text-slate-700'
                          }`}
                        >
                          <span className="block text-xs font-semibold font-mono tabular-nums">
                            {level.label}
                          </span>
                          <span className="block text-xs text-slate-600 mt-1 leading-snug">
                            {level.description}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
