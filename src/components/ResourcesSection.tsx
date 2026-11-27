import { useState } from 'react';
import { ExternalLink } from 'lucide-react';
import {
  CURATED_RESOURCES,
  type ResourceCategory,
} from '../data/webquestData';

const CATEGORIES: ResourceCategory[] = [
  'Todos',
  'Fundamentos',
  'Tabelas-Verdade',
  'Falácias',
  'Biblioteca',
];

export function ResourcesSection() {
  const [selectedCategory, setSelectedCategory] = useState<ResourceCategory>('Todos');

  const filteredResources =
    selectedCategory === 'Todos'
      ? CURATED_RESOURCES
      : CURATED_RESOURCES.filter((res) => res.category === selectedCategory);

  return (
    <section
      id="recursos"
      className="scroll-mt-20 py-14 bg-white border-y border-slate-200"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-blue-700 mb-2">
              Elemento 4 da WebQuest
            </p>
            <h2 className="text-2xl sm:text-3xl font-semibold text-slate-900 mb-2">
              04. Recursos Selecionados
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Links confiáveis da internet e obras de biblioteca selecionados para orientar a pesquisa da turma sem dispersão.
            </p>
          </div>

          <div
            role="group"
            aria-label="Filtrar recursos por categoria"
            className="flex flex-wrap gap-1 p-1 bg-slate-100 rounded-lg self-start"
          >
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-white text-slate-900 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {filteredResources.map((res) => (
            <article
              key={res.id}
              className="bg-slate-50 border border-slate-200 rounded-xl p-5 flex flex-col justify-between gap-4"
            >
              <div>
                <p className="text-xs text-slate-500 mb-1.5">
                  {res.category} · {res.source} · {res.mediaType} · {res.language}
                </p>
                <h3 className="text-base font-semibold text-slate-900">
                  {res.title}
                </h3>
                <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">
                  {res.description}
                </p>
              </div>

              <div className="pt-3 border-t border-slate-200 flex items-center justify-between">
                <a
                  href={res.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-700 hover:text-blue-900 hover:underline underline-offset-4"
                >
                  Acessar fonte selecionada
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
