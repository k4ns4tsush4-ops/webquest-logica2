import { useState } from 'react';
import { Menu, X } from 'lucide-react';

interface TopNavProps {
  onOpenGuide: () => void;
}

const NAV_LINKS = [
  { href: '#introducao', label: 'Introdução' },
  { href: '#tarefa', label: 'Tarefa' },
  { href: '#processo', label: 'Processo' },
  { href: '#laboratorio', label: 'Laboratório' },
  { href: '#recursos', label: 'Recursos' },
];

export function TopNav({ onOpenGuide }: TopNavProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-slate-50/95 backdrop-blur-sm border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
        <a
          href="#topo"
          className="text-lg sm:text-xl font-semibold tracking-tight text-slate-900 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-blue-700 rounded"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          Lógica em Rede
        </a>

        <nav
          aria-label="Navegação principal"
          className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="whitespace-nowrap shrink-0 py-1 hover:text-slate-900 hover:underline underline-offset-4 decoration-blue-700 transition-colors focus-visible:outline-2 focus-visible:outline-blue-700 rounded"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenGuide}
            className="px-4 py-2 text-xs sm:text-sm font-medium text-white bg-blue-700 rounded-lg hover:bg-blue-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
          >
            Entender WebQuest
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={mobileOpen}
            className="md:hidden p-2 rounded-lg text-slate-700 hover:bg-slate-200/70 transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          aria-label="Navegação móvel"
          className="md:hidden border-t border-slate-200 bg-white px-4 py-3 flex flex-col gap-1"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="py-2.5 px-2 text-sm font-medium text-slate-700 hover:text-blue-700 hover:bg-slate-50 rounded-md"
            >
              {item.label}
            </a>
          ))}
          <a
            href="#orientacao"
            onClick={() => setMobileOpen(false)}
            className="py-2.5 px-2 text-sm font-medium text-slate-700 hover:text-blue-700 hover:bg-slate-50 rounded-md"
          >
            Avaliação e Autores
          </a>
        </nav>
      )}
    </header>
  );
}
