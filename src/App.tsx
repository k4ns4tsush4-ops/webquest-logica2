/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { ConclusionAuthorsRefsSection } from './components/ConclusionAuthorsRefsSection';
import { GuidanceRubricSection } from './components/GuidanceRubricSection';
import { HeroSection } from './components/HeroSection';
import { IntroTaskSection } from './components/IntroTaskSection';
import { LogicLabSection } from './components/LogicLabSection';
import { ProcessSection } from './components/ProcessSection';
import { ResourcesSection } from './components/ResourcesSection';
import { TopNav } from './components/TopNav';
import { WebQuestGuideModal } from './components/WebQuestGuideModal';
import {
  DEFAULT_COURSE_METADATA,
  type CourseMetadata,
} from './data/webquestData';

const STORAGE_KEYS = {
  checklist: 'wq_logica_checklist_v1',
  rubric: 'wq_logica_rubric_v1',
  metadata: 'wq_logica_metadata_v1',
};

const DEFAULT_RUBRIC_SCORES: Record<string, number> = {
  formalizacao: 2.0,
  tabelas: 2.0,
  critico: 2.0,
  webquest: 2.0,
};

function readJsonStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [guideOpen, setGuideOpen] = useState(false);

  const [completedSteps, setCompletedSteps] = useState<Record<string, boolean>>(() =>
    readJsonStorage(STORAGE_KEYS.checklist, {})
  );
  const [rubricScores, setRubricScores] = useState<Record<string, number>>(() =>
    readJsonStorage(STORAGE_KEYS.rubric, DEFAULT_RUBRIC_SCORES)
  );
  const [metadata, setMetadata] = useState<CourseMetadata>(() =>
    readJsonStorage(STORAGE_KEYS.metadata, DEFAULT_COURSE_METADATA)
  );

  useEffect(() => {
    try {
      window.localStorage.setItem(
        STORAGE_KEYS.checklist,
        JSON.stringify(completedSteps)
      );
    } catch {
      // Ignore storage quota errors
    }
  }, [completedSteps]);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        STORAGE_KEYS.rubric,
        JSON.stringify(rubricScores)
      );
    } catch {
      // Ignore storage quota errors
    }
  }, [rubricScores]);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        STORAGE_KEYS.metadata,
        JSON.stringify(metadata)
      );
    } catch {
      // Ignore storage quota errors
    }
  }, [metadata]);

  const handleToggleStep = (id: string) => {
    setCompletedSteps((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const handleSelectScore = (criterionId: string, score: number) => {
    setRubricScores((prev) => ({
      ...prev,
      [criterionId]: score,
    }));
  };

  const handleResetMetadata = () => {
    setMetadata(DEFAULT_COURSE_METADATA);
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <TopNav onOpenGuide={() => setGuideOpen(true)} />

      <main className="flex-1">
        <HeroSection />

        <IntroTaskSection
          completedSteps={completedSteps}
          onToggleStep={handleToggleStep}
        />

        <ProcessSection />

        <LogicLabSection />

        <ResourcesSection />

        <GuidanceRubricSection
          rubricScores={rubricScores}
          onSelectScore={handleSelectScore}
        />

        <ConclusionAuthorsRefsSection
          metadata={metadata}
          onSaveMetadata={setMetadata}
          onResetMetadata={handleResetMetadata}
        />
      </main>

      <WebQuestGuideModal
        isOpen={guideOpen}
        onClose={() => setGuideOpen(false)}
      />
    </div>
  );
}
