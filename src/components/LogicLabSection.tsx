import { useMemo, useState } from 'react';
import { AlertCircle, CheckCircle2, Plus, RotateCcw, Trash2 } from 'lucide-react';
import {
  ARGUMENT_PRESETS,
  FORMULA_PRESETS,
} from '../data/webquestData';
import {
  buildTruthTable,
  validateArgument,
} from '../logic/propositional';

type LabMode = 'tabela' | 'argumento';

const KEYPAD_BUTTONS = [
  { symbol: 'P', label: 'Inserir proposição P' },
  { symbol: 'Q', label: 'Inserir proposição Q' },
  { symbol: 'R', label: 'Inserir proposição R' },
  { symbol: '¬', label: 'Inserir negação (¬)' },
  { symbol: ' ∧ ', label: 'Inserir conjunção E (∧)' },
  { symbol: ' ∨ ', label: 'Inserir disjunção OU (∨)' },
  { symbol: ' → ', label: 'Inserir condicional Se então (→)' },
  { symbol: ' ↔ ', label: 'Inserir bicondicional Se e somente se (↔)' },
  { symbol: '(', label: 'Abrir parêntese' },
  { symbol: ')', label: 'Fechar parêntese' },
];

export function LogicLabSection() {
  const [mode, setMode] = useState<LabMode>('tabela');
  const [formula, setFormula] = useState<string>('(P → Q) ↔ (¬Q → ¬P)');
  const [premises, setPremises] = useState<string[]>(['P → Q', 'P']);
  const [conclusion, setConclusion] = useState<string>('Q');
  const [activeArgPresetId, setActiveArgPresetId] = useState<string>('modus-ponens');

  const truthTableEvaluation = useMemo(() => {
    try {
      return { data: buildTruthTable(formula), error: null as string | null };
    } catch (err) {
      return {
        data: null,
        error: err instanceof Error ? err.message : 'Fórmula inválida.',
      };
    }
  }, [formula]);

  const argumentEvaluation = useMemo(() => {
    try {
      return {
        data: validateArgument(premises, conclusion),
        error: null as string | null,
      };
    } catch (err) {
      return {
        data: null,
        error: err instanceof Error ? err.message : 'Argumento inválido.',
      };
    }
  }, [premises, conclusion]);

  const handleInsertSymbol = (symbol: string) => {
    setFormula((prev) => `${prev}${symbol}`);
  };

  const handleSelectArgumentPreset = (presetId: string) => {
    const found = ARGUMENT_PRESETS.find((p) => p.id === presetId);
    if (!found) return;
    setActiveArgPresetId(found.id);
    setPremises([...found.premises]);
    setConclusion(found.conclusion);
  };

  const handleUpdatePremise = (idx: number, value: string) => {
    setActiveArgPresetId('');
    setPremises((prev) => prev.map((p, i) => (i === idx ? value : p)));
  };

  const handleAddPremise = () => {
    if (premises.length >= 4) return;
    setActiveArgPresetId('');
    setPremises((prev) => [...prev, 'Q → R']);
  };

  const handleRemovePremise = (idx: number) => {
    if (premises.length <= 1) return;
    setActiveArgPresetId('');
    setPremises((prev) => prev.filter((_, i) => i !== idx));
  };

  const selectedArgPreset = ARGUMENT_PRESETS.find((p) => p.id === activeArgPresetId);

  return (
    <section id="laboratorio" className="scroll-mt-20 py-14">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-blue-700 mb-2">
              Ferramenta Interativa da Missão
            </p>
            <h2 className="text-2xl sm:text-3xl font-semibold text-slate-900 mb-2">
              Laboratório de Lógica Proposicional
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Testem suas fórmulas e argumentos em tempo real. Você também pode digitar atalhos como{' '}
              <code className="font-mono text-xs bg-slate-200/70 px-1.5 py-0.5 rounded">!P</code>,{' '}
              <code className="font-mono text-xs bg-slate-200/70 px-1.5 py-0.5 rounded">P &amp;&amp; Q</code>,{' '}
              <code className="font-mono text-xs bg-slate-200/70 px-1.5 py-0.5 rounded">P || Q</code> e{' '}
              <code className="font-mono text-xs bg-slate-200/70 px-1.5 py-0.5 rounded">P -&gt; Q</code>.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Modos do Laboratório Lógico"
            className="inline-flex p-1 bg-slate-200/80 rounded-lg self-start md:self-auto"
          >
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'tabela'}
              onClick={() => setMode('tabela')}
              className={`px-4 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                mode === 'tabela'
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Tabela-Verdade
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'argumento'}
              onClick={() => setMode('argumento')}
              className={`px-4 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                mode === 'argumento'
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Validador de Argumentos
            </button>
          </div>
        </div>

        {mode === 'tabela' ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-6 space-y-5">
              <div>
                <label
                  htmlFor="formula-input"
                  className="block text-sm font-semibold text-slate-900 mb-2"
                >
                  Fórmula Proposicional
                </label>
                <div className="flex gap-2">
                  <input
                    id="formula-input"
                    type="text"
                    value={formula}
                    onChange={(e) => setFormula(e.target.value)}
                    placeholder="Ex.: (P → Q) ∧ P"
                    className="w-full px-3.5 py-2.5 font-mono text-sm bg-slate-50 border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-700 focus:border-blue-700"
                  />
                  <button
                    type="button"
                    onClick={() => setFormula('')}
                    aria-label="Limpar fórmula"
                    className="px-3 py-2 bg-slate-100 border border-slate-200 rounded-lg text-slate-700 hover:bg-slate-200 transition-colors shrink-0 cursor-pointer"
                  >
                    <RotateCcw className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div>
                <p className="text-xs font-medium text-slate-500 mb-2">
                  Teclado de Conectivos e Variáveis
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {KEYPAD_BUTTONS.map((btn) => (
                    <button
                      key={btn.label}
                      type="button"
                      aria-label={btn.label}
                      onClick={() => handleInsertSymbol(btn.symbol)}
                      className="min-w-[40px] h-10 px-2.5 font-mono text-sm font-medium bg-slate-100 hover:bg-blue-50 hover:text-blue-700 border border-slate-200 rounded-md text-slate-800 transition-colors cursor-pointer"
                    >
                      {btn.symbol.trim()}
                    </button>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-slate-200 space-y-2">
                <p className="text-xs font-medium text-slate-500">
                  Exemplos clássicos para testar
                </p>
                <div className="space-y-1.5">
                  {FORMULA_PRESETS.map((preset) => (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => setFormula(preset.formula)}
                      className={`w-full text-left px-3 py-2.5 rounded-lg border transition-colors cursor-pointer ${
                        formula.trim() === preset.formula
                          ? 'bg-blue-50 border-blue-200 text-slate-900'
                          : 'bg-slate-50 border-slate-200 hover:bg-slate-100 text-slate-800'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-3">
                        <span className="text-xs font-semibold">{preset.title}</span>
                        <span className="font-mono text-xs text-blue-700 shrink-0">
                          {preset.formula}
                        </span>
                      </div>
                      <p className="text-xs text-slate-600 mt-1">{preset.explanation}</p>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6 space-y-5">
              {truthTableEvaluation.error || !truthTableEvaluation.data ? (
                <div
                  role="alert"
                  className="p-4 rounded-lg bg-rose-50 border border-rose-200 text-rose-900 flex items-start gap-3"
                >
                  <AlertCircle className="w-5 h-5 text-rose-700 shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-semibold">Erro de sintaxe na fórmula</p>
                    <p className="text-xs text-rose-800 mt-1">
                      {truthTableEvaluation.error}
                    </p>
                  </div>
                </div>
              ) : (
                <>
                  <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-200">
                    <div>
                      <p className="text-xs font-medium text-slate-500">
                        Fórmula analisada
                      </p>
                      <p className="text-lg font-mono font-semibold text-slate-900 mt-0.5">
                        {truthTableEvaluation.data.normalizedFormula}
                      </p>
                    </div>

                    <div className="flex items-center gap-4 text-xs tabular-nums">
                      <div>
                        <span className="text-slate-500 block">Classificação</span>
                        <span
                          data-testid="formula-classification"
                          className={`font-semibold text-sm ${
                            truthTableEvaluation.data.classification === 'Tautologia'
                              ? 'text-emerald-700'
                              : truthTableEvaluation.data.classification === 'Contradição'
                                ? 'text-rose-700'
                                : 'text-blue-700'
                          }`}
                        >
                          {truthTableEvaluation.data.classification}
                        </span>
                      </div>
                      <div className="pl-4 border-l border-slate-200">
                        <span className="text-slate-500 block">Verdadeiras / Falsas</span>
                        <span className="font-mono font-semibold text-sm text-slate-900">
                          {truthTableEvaluation.data.trueCount}V ·{' '}
                          {truthTableEvaluation.data.falseCount}F
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="overflow-x-auto">
                    <table
                      data-testid="truth-table"
                      className="w-full text-left border-collapse font-mono text-xs sm:text-sm tabular-nums"
                    >
                      <thead>
                        <tr className="border-b border-slate-300 bg-slate-50 text-slate-700">
                          {truthTableEvaluation.data.variables.map((v) => (
                            <th key={v} className="py-2.5 px-3 font-semibold">
                              {v}
                            </th>
                          ))}
                          {truthTableEvaluation.data.subExpressions.map((sub, idx) => {
                            const isFinal =
                              idx === truthTableEvaluation.data!.subExpressions.length - 1;
                            return (
                              <th
                                key={sub}
                                className={`py-2.5 px-3 font-semibold whitespace-nowrap ${
                                  isFinal
                                    ? 'bg-blue-50 text-blue-900 border-l border-blue-200'
                                    : 'text-slate-600'
                                }`}
                              >
                                {sub}
                              </th>
                            );
                          })}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-200">
                        {truthTableEvaluation.data.rows.map((row, rowIdx) => (
                          <tr key={rowIdx} className="hover:bg-slate-50/80">
                            {truthTableEvaluation.data!.variables.map((v) => {
                              const val = row.assignments[v];
                              return (
                                <td key={v} className="py-2 px-3">
                                  <span
                                    className={
                                      val
                                        ? 'text-emerald-700 font-medium'
                                        : 'text-slate-500'
                                    }
                                  >
                                    {val ? 'V' : 'F'}
                                  </span>
                                </td>
                              );
                            })}
                            {truthTableEvaluation.data!.subExpressions.map((sub, idx) => {
                              const val = row.subValues[sub];
                              const isFinal =
                                idx ===
                                truthTableEvaluation.data!.subExpressions.length - 1;
                              return (
                                <td
                                  key={sub}
                                  className={`py-2 px-3 ${
                                    isFinal
                                      ? val
                                        ? 'bg-emerald-50/70 text-emerald-800 font-semibold border-l border-slate-200'
                                        : 'bg-rose-50/70 text-rose-800 font-semibold border-l border-slate-200'
                                      : val
                                        ? 'text-emerald-700'
                                        : 'text-rose-700'
                                  }`}
                                >
                                  {val ? 'V (Verdadeiro)' : 'F (Falso)'}
                                </td>
                              );
                            })}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </>
              )}
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-6 space-y-5">
              <div>
                <p className="text-xs font-medium text-slate-500 mb-2">
                  Casos prontos (Válidos e Falácias)
                </p>
                <div className="grid grid-cols-1 gap-2">
                  {ARGUMENT_PRESETS.map((preset) => (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => handleSelectArgumentPreset(preset.id)}
                      className={`text-left px-3 py-2.5 rounded-lg border transition-colors cursor-pointer ${
                        activeArgPresetId === preset.id
                          ? 'bg-blue-50 border-blue-200 text-slate-900'
                          : 'bg-slate-50 border-slate-200 hover:bg-slate-100 text-slate-800'
                      }`}
                    >
                      <span className="block text-xs font-semibold">{preset.title}</span>
                      <span className="block text-xs text-slate-600 mt-0.5">
                        {preset.context}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-slate-200 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-semibold text-slate-900">
                    Premissas do Argumento
                  </span>
                  {premises.length < 4 && (
                    <button
                      type="button"
                      onClick={handleAddPremise}
                      className="inline-flex items-center gap-1 text-xs font-medium text-blue-700 hover:text-blue-900 cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      Adicionar premissa
                    </button>
                  )}
                </div>

                {premises.map((prem, idx) => (
                  <div key={idx} className="flex items-center gap-2">
                    <label
                      htmlFor={`premise-${idx}`}
                      className="text-xs font-mono text-slate-500 w-7 shrink-0"
                    >
                      P{idx + 1}:
                    </label>
                    <input
                      id={`premise-${idx}`}
                      type="text"
                      value={prem}
                      onChange={(e) => handleUpdatePremise(idx, e.target.value)}
                      className="w-full px-3 py-2 font-mono text-sm bg-slate-50 border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-700"
                    />
                    {premises.length > 1 && (
                      <button
                        type="button"
                        aria-label={`Remover premissa ${idx + 1}`}
                        onClick={() => handleRemovePremise(idx)}
                        className="p-2 text-slate-500 hover:text-rose-700 rounded-md cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                ))}

                <div className="pt-2">
                  <label
                    htmlFor="conclusion-input"
                    className="block text-sm font-semibold text-slate-900 mb-1.5"
                  >
                    Conclusão (⊢)
                  </label>
                  <input
                    id="conclusion-input"
                    type="text"
                    value={conclusion}
                    onChange={(e) => {
                      setActiveArgPresetId('');
                      setConclusion(e.target.value);
                    }}
                    className="w-full px-3 py-2 font-mono text-sm bg-slate-50 border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-700"
                  />
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6 space-y-5">
              {argumentEvaluation.error || !argumentEvaluation.data ? (
                <div
                  role="alert"
                  className="p-4 rounded-lg bg-rose-50 border border-rose-200 text-rose-900 flex items-start gap-3"
                >
                  <AlertCircle className="w-5 h-5 text-rose-700 shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-semibold">Erro ao validar argumento</p>
                    <p className="text-xs text-rose-800 mt-1">
                      {argumentEvaluation.error}
                    </p>
                  </div>
                </div>
              ) : (
                <>
                  <div
                    data-testid="argument-verdict"
                    className={`p-4 rounded-lg border flex items-start gap-3 ${
                      argumentEvaluation.data.isValid
                        ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                        : 'bg-rose-50 border-rose-200 text-rose-950'
                    }`}
                  >
                    {argumentEvaluation.data.isValid ? (
                      <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" />
                    ) : (
                      <AlertCircle className="w-5 h-5 text-rose-700 shrink-0 mt-0.5" />
                    )}
                    <div className="space-y-1">
                      <p className="text-sm font-semibold">
                        {argumentEvaluation.data.isValid
                          ? 'Argumento Dedutivamente Válido (Sem contraexemplos)'
                          : `Argumento Inválido / Falácia (${argumentEvaluation.data.counterexamplesCount} contraexemplo encontrado)`}
                      </p>
                      <p className="text-xs leading-relaxed">
                        Condicional associada:{' '}
                        <code className="font-mono font-medium">
                          {argumentEvaluation.data.combinedFormula}
                        </code>
                        {selectedArgPreset ? ` — ${selectedArgPreset.note}` : ''}
                      </p>
                    </div>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse font-mono text-xs sm:text-sm tabular-nums">
                      <thead>
                        <tr className="border-b border-slate-300 bg-slate-50 text-slate-700">
                          {argumentEvaluation.data.variables.map((v) => (
                            <th key={v} className="py-2.5 px-3 font-semibold">
                              {v}
                            </th>
                          ))}
                          {premises.map((p, i) => (
                            <th
                              key={i}
                              className="py-2.5 px-3 font-semibold text-slate-700 whitespace-nowrap"
                            >
                              P{i + 1}: {p}
                            </th>
                          ))}
                          <th className="py-2.5 px-3 font-semibold bg-blue-50 text-blue-900 border-l border-blue-200 whitespace-nowrap">
                            Conclusão ({conclusion})
                          </th>
                          <th className="py-2.5 px-3 font-semibold whitespace-nowrap">
                            Situação
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-200">
                        {argumentEvaluation.data.rows.map((row, idx) => (
                          <tr
                            key={idx}
                            className={
                              row.isCounterexample
                                ? 'bg-rose-50 font-medium'
                                : 'hover:bg-slate-50'
                            }
                          >
                            {argumentEvaluation.data!.variables.map((v) => (
                              <td key={v} className="py-2 px-3">
                                {row.assignments[v] ? 'V' : 'F'}
                              </td>
                            ))}
                            {row.premiseValues.map((val, pIdx) => (
                              <td
                                key={pIdx}
                                className={`py-2 px-3 ${
                                  val ? 'text-emerald-700' : 'text-slate-500'
                                }`}
                              >
                                {val ? 'V' : 'F'}
                              </td>
                            ))}
                            <td
                              className={`py-2 px-3 border-l border-slate-200 ${
                                row.conclusionValue ? 'text-emerald-700' : 'text-rose-700'
                              }`}
                            >
                              {row.conclusionValue ? 'V' : 'F'}
                            </td>
                            <td className="py-2 px-3 font-sans text-xs">
                              {row.isCounterexample ? (
                                <span className="font-semibold text-rose-700">
                                  Contraexemplo (Premissas V, Conclusão F)
                                </span>
                              ) : row.premiseValues.every(Boolean) ? (
                                <span className="font-medium text-emerald-700">
                                  Linha crítica preservada
                                </span>
                              ) : (
                                <span className="text-slate-500">Premissa falsa</span>
                              )}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
