import { useEffect } from 'react';
import { X } from 'lucide-react';
import { WEBQUEST_EXPLAINER_ITEMS } from '../data/webquestData';

interface WebQuestGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function WebQuestGuideModal({ isOpen, onClose }: WebQuestGuideModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="webquest-guide-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="bg-white border border-slate-200 rounded-xl max-w-2xl w-full max-h-[88vh] flex flex-col shadow-xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-slate-200 px-6 py-5 shrink-0">
          <div>
            <p className="text-xs font-medium text-blue-700 mb-1">
              Explicação Direta do Roteiro do Professor
            </p>
            <h2
              id="webquest-guide-title"
              className="text-xl sm:text-2xl font-semibold text-slate-900"
            >
              O que seu professor pediu exatamente?
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar guia"
            className="p-2 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="overflow-y-auto px-6 py-5 space-y-5 flex-1">
          <div className="space-y-3 text-sm text-slate-700 leading-relaxed">
            <p>
              O texto que seu professor enviou explica o método <strong>WebQuest</strong>, criado por Bernie Dodge em 1995. Em vez de pedir uma pesquisa solta na internet, uma WebQuest é um <strong>site de roteiro investigativo</strong> feito para guiar estudantes passo a passo usando links confiáveis e trabalho em grupo.
            </p>
            <p>
              Este site já implementa <strong>todos os 8 elementos obrigatórios</strong> listados no texto dele, aplicados à disciplina de <strong>Lógica Matemática</strong> (proposições, tabelas-verdade e falácias):
            </p>
          </div>

          <div className="divide-y divide-slate-200 border border-slate-200 rounded-lg bg-slate-50">
            {WEBQUEST_EXPLAINER_ITEMS.map((item) => (
              <div key={item.element} className="p-3 text-xs sm:text-sm">
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                  <span className="font-semibold text-slate-900">{item.element}</span>
                  <span className="text-xs font-medium text-blue-700">
                    {item.whereInSite}
                  </span>
                </div>
                <p className="text-xs text-slate-600 mt-0.5">{item.meaning}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="border-t border-slate-200 bg-slate-50 px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shrink-0">
          <p className="text-xs text-slate-600">
            Dica: Vá até <strong>07. Autores</strong> e clique em &ldquo;Editar Autores e Turma&rdquo; para personalizar o trabalho.
          </p>
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-xs sm:text-sm font-medium text-white bg-blue-700 rounded-lg hover:bg-blue-800 whitespace-nowrap shrink-0 cursor-pointer self-end sm:self-auto"
          >
            Entendi, voltar ao site
          </button>
        </div>
      </div>
    </div>
  );
}
