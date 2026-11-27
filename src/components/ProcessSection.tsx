import { useState } from 'react';
import {
  PROCESS_STAGES,
  ROLES_IMAGE_PATH,
  SPECIALIST_ROLES,
} from '../data/webquestData';

export function ProcessSection() {
  const [activeRoleId, setActiveRoleId] = useState<string>(SPECIALIST_ROLES[0].id);
  const [imgError, setImgError] = useState(false);

  const activeRole =
    SPECIALIST_ROLES.find((r) => r.id === activeRoleId) ?? SPECIALIST_ROLES[0];

  return (
    <section
      id="processo"
      className="scroll-mt-20 py-14 bg-white border-y border-slate-200"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-12">
        <div className="max-w-2xl">
          <p className="text-xs font-medium text-blue-700 mb-2">
            Elemento 3 da WebQuest
          </p>
          <h2 className="text-2xl sm:text-3xl font-semibold text-slate-900 mb-3">
            03. Processo, Etapas e Papéis de Especialistas
          </h2>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Como propõe a metodologia WebQuest, o trabalho em grupo ganha força quando cada integrante assume um papel de especialista e compartilha suas descobertas com a equipe ao longo de quatro etapas.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-between bg-slate-50 border border-slate-200 rounded-xl p-6">
            <div>
              <div
                role="tablist"
                aria-label="Papéis de especialistas"
                className="flex flex-wrap gap-1.5 p-1 bg-slate-200/70 rounded-lg mb-6"
              >
                {SPECIALIST_ROLES.map((role) => {
                  const isActive = role.id === activeRole.id;
                  return (
                    <button
                      key={role.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveRoleId(role.id)}
                      className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        isActive
                          ? 'bg-white text-slate-900 shadow-sm'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      {role.title.split('. ')[1]}
                    </button>
                  );
                })}
              </div>

              <div role="tabpanel" className="space-y-4">
                <div>
                  <h3 className="text-lg font-semibold text-slate-900">
                    {activeRole.title}
                  </h3>
                  <p className="text-sm text-slate-600 mt-0.5">
                    {activeRole.subtitle}
                  </p>
                </div>

                <ul className="space-y-2.5 text-sm text-slate-700">
                  {activeRole.responsibilities.map((resp, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <span className="font-mono text-xs text-blue-700 mt-1 shrink-0 tabular-nums">
                        0{idx + 1}.
                      </span>
                      <span className="leading-relaxed">{resp}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-200">
              <p className="text-xs font-medium text-slate-500">
                Entrega deste papel
              </p>
              <p className="text-sm font-medium text-slate-900 mt-0.5">
                {activeRole.deliverable}
              </p>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="h-full min-h-[240px] rounded-xl overflow-hidden border border-slate-200 bg-slate-100">
              {!imgError ? (
                <img
                  src={ROLES_IMAGE_PATH}
                  alt="Diagrama geométrico com quatro prismas interligados representando a colaboração entre os especialistas da equipe"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center p-6 text-center bg-slate-100">
                  <p className="text-sm font-medium text-slate-700">
                    4 Papéis Integrados · Troca entre Especialistas
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {PROCESS_STAGES.map((stage) => (
            <div
              key={stage.step}
              className="bg-slate-50 border border-slate-200 rounded-xl p-5 flex flex-col justify-between"
            >
              <div>
                <p className="text-xs font-medium text-blue-700 mb-1.5">
                  {stage.step}
                </p>
                <h3 className="text-base font-semibold text-slate-900 mb-2">
                  {stage.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {stage.summary}
                </p>
              </div>
              <div className="mt-5 pt-3 border-t border-slate-200 text-xs text-slate-500 space-y-1">
                <p className="font-medium text-slate-700">{stage.roleFocus}</p>
                <p>{stage.actionTip}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
