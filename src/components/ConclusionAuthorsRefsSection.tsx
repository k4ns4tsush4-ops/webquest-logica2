import { useState } from 'react';
import { Check, Edit3, Printer, RotateCcw } from 'lucide-react';
import {
  BIBLIOGRAPHIC_REFERENCES,
  DEFAULT_COURSE_METADATA,
  type CourseMetadata,
} from '../data/webquestData';

interface ConclusionAuthorsRefsSectionProps {
  metadata: CourseMetadata;
  onSaveMetadata: (next: CourseMetadata) => void;
  onResetMetadata: () => void;
}

export function ConclusionAuthorsRefsSection({
  metadata,
  onSaveMetadata,
  onResetMetadata,
}: ConclusionAuthorsRefsSectionProps) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState<CourseMetadata>(metadata);

  const handleOpenEdit = () => {
    setDraft(metadata);
    setEditing(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveMetadata(draft);
    setEditing(false);
  };

  const handleAuthorChange = (
    idx: number,
    field: 'name' | 'role' | 'enrollment',
    value: string
  ) => {
    setDraft((prev) => ({
      ...prev,
      authors: prev.authors.map((a, i) =>
        i === idx ? { ...a, [field]: value } : a
      ),
    }));
  };

  const handleAddAuthor = () => {
    if (draft.authors.length >= 5) return;
    setDraft((prev) => ({
      ...prev,
      authors: [
        ...prev.authors,
        { name: 'Novo Integrante', role: 'Especialista', enrollment: 'Equipe 01' },
      ],
    }));
  };

  return (
    <div className="bg-white border-t border-slate-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-14 space-y-14">
        <section id="conclusao" className="scroll-mt-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-4">
              <p className="text-xs font-medium text-blue-700 mb-2">
                Elemento 6 da WebQuest
              </p>
              <h2 className="text-2xl sm:text-3xl font-semibold text-slate-900">
                06. Conclusão
              </h2>
            </div>

            <div className="lg:col-span-8 space-y-4 text-slate-700 leading-relaxed text-[15px] sm:text-base">
              <p>
                Ao concluir esta investigação, vocês perceberam que a Lógica Matemática não é apenas uma lista abstrata de símbolos: ela é o alicerce para distinguir argumentos sólidos de falácias persuasivas na internet e para construir programas de computador consistentes.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                  <h3 className="text-sm font-semibold text-slate-900">
                    O que foi consolidado
                  </h3>
                  <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
                    Formalização de proposições, uso dos conectivos (¬, ∧, ∨, →, ↔), construção de tabelas-verdade e identificação de contraexemplos em argumentos inválidos.
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                  <h3 className="text-sm font-semibold text-slate-900">
                    Para continuar aprendendo
                  </h3>
                  <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
                    Avancem para a <strong>Lógica de Predicados</strong> (quantificadores ∀ e ∃), portas lógicas em circuitos digitais e sistemas de dedução natural.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <div className="border-t border-slate-200" />

        <section id="autores" className="scroll-mt-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-4 space-y-3">
              <p className="text-xs font-medium text-blue-700">
                Elemento 7 da WebQuest
              </p>
              <h2 className="text-2xl sm:text-3xl font-semibold text-slate-900">
                07. Autores
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                Personalize com seu nome, colegas do grupo e o nome do seu professor antes de apresentar ou imprimir. As alterações ficam salvas neste navegador.
              </p>

              <div className="flex flex-wrap gap-2 pt-1 no-print">
                {!editing && (
                  <button
                    type="button"
                    onClick={handleOpenEdit}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-white bg-blue-700 rounded-lg hover:bg-blue-800 transition-colors cursor-pointer"
                  >
                    <Edit3 className="w-3.5 h-3.5" />
                    Editar Autores e Turma
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-slate-700 bg-slate-100 border border-slate-200 rounded-lg hover:bg-slate-200 transition-colors cursor-pointer"
                >
                  <Printer className="w-3.5 h-3.5" />
                  Imprimir / PDF
                </button>
              </div>
            </div>

            <div className="lg:col-span-8">
              {!editing ? (
                <div className="bg-slate-50 border border-slate-200 rounded-xl p-6 space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pb-4 border-b border-slate-200 text-sm">
                    <div>
                      <span className="text-xs text-slate-500 block">Disciplina</span>
                      <span className="font-semibold text-slate-900">
                        {metadata.discipline}
                      </span>
                    </div>
                    <div>
                      <span className="text-xs text-slate-500 block">
                        Professor Responsável
                      </span>
                      <span className="font-semibold text-slate-900">
                        {metadata.professor}
                      </span>
                    </div>
                    <div>
                      <span className="text-xs text-slate-500 block">Instituição</span>
                      <span className="text-slate-800">{metadata.institution}</span>
                    </div>
                    <div>
                      <span className="text-xs text-slate-500 block">Período</span>
                      <span className="text-slate-800 tabular-nums">
                        {metadata.semester}
                      </span>
                    </div>
                  </div>

                  <div>
                    <p className="text-xs font-medium text-slate-500 mb-3">
                      Estudantes Autores da WebQuest
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      {metadata.authors.map((author, idx) => (
                        <div
                          key={idx}
                          className="p-3.5 rounded-lg bg-white border border-slate-200"
                        >
                          <p className="text-sm font-semibold text-slate-900">
                            {author.name}
                          </p>
                          <p className="text-xs text-slate-600 mt-0.5">
                            {author.role}
                          </p>
                          <p className="text-xs text-slate-500 mt-1 font-mono">
                            {author.enrollment}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <form
                  onSubmit={handleSave}
                  className="bg-slate-50 border border-slate-200 rounded-xl p-6 space-y-4"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label
                        htmlFor="meta-discipline"
                        className="block text-xs font-medium text-slate-700 mb-1"
                      >
                        Disciplina
                      </label>
                      <input
                        id="meta-discipline"
                        type="text"
                        required
                        value={draft.discipline}
                        onChange={(e) =>
                          setDraft((p) => ({ ...p, discipline: e.target.value }))
                        }
                        className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="meta-professor"
                        className="block text-xs font-medium text-slate-700 mb-1"
                      >
                        Professor
                      </label>
                      <input
                        id="meta-professor"
                        type="text"
                        required
                        value={draft.professor}
                        onChange={(e) =>
                          setDraft((p) => ({ ...p, professor: e.target.value }))
                        }
                        className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="meta-institution"
                        className="block text-xs font-medium text-slate-700 mb-1"
                      >
                        Instituição
                      </label>
                      <input
                        id="meta-institution"
                        type="text"
                        required
                        value={draft.institution}
                        onChange={(e) =>
                          setDraft((p) => ({ ...p, institution: e.target.value }))
                        }
                        className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="meta-semester"
                        className="block text-xs font-medium text-slate-700 mb-1"
                      >
                        Ano / Semestre
                      </label>
                      <input
                        id="meta-semester"
                        type="text"
                        required
                        value={draft.semester}
                        onChange={(e) =>
                          setDraft((p) => ({ ...p, semester: e.target.value }))
                        }
                        className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg"
                      />
                    </div>
                  </div>

                  <div className="space-y-2.5 pt-2 border-t border-slate-200">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold text-slate-800">
                        Integrantes do Grupo
                      </span>
                      {draft.authors.length < 5 && (
                        <button
                          type="button"
                          onClick={handleAddAuthor}
                          className="text-xs font-medium text-blue-700 hover:underline cursor-pointer"
                        >
                          + Adicionar integrante
                        </button>
                      )}
                    </div>
                    {draft.authors.map((author, idx) => (
                      <div key={idx} className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                        <input
                          type="text"
                          aria-label={`Nome do autor ${idx + 1}`}
                          required
                          value={author.name}
                          onChange={(e) =>
                            handleAuthorChange(idx, 'name', e.target.value)
                          }
                          placeholder="Nome completo"
                          className="px-3 py-1.5 text-sm bg-white border border-slate-300 rounded-lg"
                        />
                        <input
                          type="text"
                          aria-label={`Papel do autor ${idx + 1}`}
                          value={author.role}
                          onChange={(e) =>
                            handleAuthorChange(idx, 'role', e.target.value)
                          }
                          placeholder="Papel especialista"
                          className="px-3 py-1.5 text-sm bg-white border border-slate-300 rounded-lg"
                        />
                        <input
                          type="text"
                          aria-label={`Turma ou matrícula do autor ${idx + 1}`}
                          value={author.enrollment}
                          onChange={(e) =>
                            handleAuthorChange(idx, 'enrollment', e.target.value)
                          }
                          placeholder="Turma / Matrícula"
                          className="px-3 py-1.5 text-sm bg-white border border-slate-300 rounded-lg"
                        />
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center gap-2 pt-2">
                    <button
                      type="submit"
                      className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium text-white bg-blue-700 rounded-lg hover:bg-blue-800 cursor-pointer"
                    >
                      <Check className="w-3.5 h-3.5" />
                      Salvar Alterações
                    </button>
                    <button
                      type="button"
                      onClick={() => setEditing(false)}
                      className="px-4 py-2 text-xs font-medium text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-100 cursor-pointer"
                    >
                      Cancelar
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setDraft(DEFAULT_COURSE_METADATA);
                        onResetMetadata();
                        setEditing(false);
                      }}
                      className="inline-flex items-center gap-1 px-3 py-2 text-xs font-medium text-slate-600 hover:text-slate-900 ml-auto cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      Restaurar padrão
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </section>

        <div className="border-t border-slate-200" />

        <section id="referencias" className="scroll-mt-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-4">
              <p className="text-xs font-medium text-blue-700 mb-2">
                Elemento 8 da WebQuest
              </p>
              <h2 className="text-2xl sm:text-3xl font-semibold text-slate-900">
                08. Referências Bibliográficas
              </h2>
            </div>

            <div className="lg:col-span-8">
              <ol className="space-y-3 text-sm text-slate-700">
                {BIBLIOGRAPHIC_REFERENCES.map((ref, idx) => (
                  <li
                    key={idx}
                    className="pb-3 border-b border-slate-100 last:border-b-0"
                  >
                    <p className="font-medium text-slate-900">{ref.citation}</p>
                    <p className="text-xs text-slate-500 mt-0.5">{ref.note}</p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>
      </div>

      <footer className="border-t border-slate-200 bg-slate-50 py-6">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <span>
            Lógica em Rede · WebQuest de Lógica Matemática
          </span>
          <span>
            Estruturada segundo os 8 elementos de Bernie Dodge (1995)
          </span>
        </div>
      </footer>
    </div>
  );
}
