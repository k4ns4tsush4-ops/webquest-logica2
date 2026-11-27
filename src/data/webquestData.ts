export interface TaskChecklistItem {
  id: string;
  label: string;
  detail: string;
}

export interface SpecialistRole {
  id: string;
  title: string;
  subtitle: string;
  responsibilities: string[];
  deliverable: string;
}

export interface ProcessStage {
  step: string;
  title: string;
  summary: string;
  roleFocus: string;
  actionTip: string;
}

export type ResourceCategory =
  | 'Todos'
  | 'Fundamentos'
  | 'Tabelas-Verdade'
  | 'Falácias'
  | 'Biblioteca';

export interface CuratedResource {
  id: string;
  title: string;
  source: string;
  category: Exclude<ResourceCategory, 'Todos'>;
  mediaType: string;
  language: string;
  description: string;
  url: string;
}

export interface RubricLevel {
  score: number;
  label: string;
  description: string;
}

export interface RubricCriterion {
  id: string;
  title: string;
  weightLabel: string;
  levels: RubricLevel[];
}

export interface AuthorProfile {
  name: string;
  role: string;
  enrollment: string;
}

export interface CourseMetadata {
  discipline: string;
  professor: string;
  institution: string;
  semester: string;
  authors: AuthorProfile[];
}

export interface FormulaPreset {
  id: string;
  title: string;
  formula: string;
  explanation: string;
}

export interface ArgumentPreset {
  id: string;
  title: string;
  context: string;
  premises: string[];
  conclusion: string;
  note: string;
}

export const HERO_IMAGE_PATH =
  '/src/assets/images/hero_logic_editorial_1795789228480.jpg';
export const ROLES_IMAGE_PATH =
  '/src/assets/images/process_team_roles_1795789228403.jpg';

export const TASK_CHECKLIST: TaskChecklistItem[] = [
  {
    id: 'selecionar-casos',
    label: 'Coletar 3 afirmações ou notícias da internet',
    detail:
      'Escolher manchetes, regras de software ou argumentos reais que contenham relações condicionais ("se... então") ou negações.',
  },
  {
    id: 'traduzir-proposicoes',
    label: 'Formalizar em proposições atômicas (P, Q, R)',
    detail:
      'Isolar as sentenças declarativas simples e ligá-las pelos conectivos lógicos adequados (¬, ∧, ∨, →, ↔).',
  },
  {
    id: 'auditar-tabela',
    label: 'Validar no Laboratório de Tabelas-Verdade',
    detail:
      'Verificar se cada argumento é dedutivamente válido (tautologia da implicação) ou se admite contraexemplo.',
  },
  {
    id: 'publicar-dossie',
    label: 'Organizar o Dossiê Lógico final da equipe',
    detail:
      'Reunir as provas, identificar eventuais falácias e preparar a apresentação em sala ou publicação online.',
  },
];

export const SPECIALIST_ROLES: SpecialistRole[] = [
  {
    id: 'formalizador',
    title: '01. Formalizador de Premissas',
    subtitle: 'Especialista em linguagem natural para simbólica',
    responsibilities: [
      'Identificar sentenças declarativas (proposições) em textos reais, separando opiniões vagas de afirmações passíveis de valor lógico (V ou F).',
      'Definir o dicionário de variáveis (ex.: P = "O servidor responde", Q = "O sistema registra o log").',
      'Traduzir conectivos do português ("portanto", "logo", "somente se", "ou... ou") para símbolos formais.',
    ],
    deliverable: 'Quadro de tradução com variáveis e fórmulas bem formadas.',
  },
  {
    id: 'auditor',
    title: '02. Auditor de Tabelas-Verdade',
    subtitle: 'Especialista em semântica formal e contraexemplos',
    responsibilities: [
      'Construir e conferir as tabelas-verdade de cada fórmula no Laboratório interativo desta página.',
      'Classificar fórmulas em Tautologia, Contradição ou Contingência.',
      'Localizar exatamente em qual linha (valoração) todas as premissas são verdadeiras e a conclusão falha.',
    ],
    deliverable: 'Relatório semântico com tabelas auditadas e classificação.',
  },
  {
    id: 'detetive',
    title: '03. Detetive de Falácias',
    subtitle: 'Especialista em argumentação e pensamento crítico',
    responsibilities: [
      'Investigar se argumentos aparentemente convincentes cometem erros formais, como a afirmação do consequente ou a negação do antecedente.',
      'Comparar implicações diretas (P → Q) com suas equivalentes contrapositivas (¬Q → ¬P).',
      'Explicar em linguagem acessível por que uma conclusão inválida não decorre das premissas.',
    ],
    deliverable: 'Parecer crítico apontando validade dedutiva ou falácia formal.',
  },
  {
    id: 'curador',
    title: '04. Curador e Redator Digital',
    subtitle: 'Especialista em síntese e publicação na web',
    responsibilities: [
      'Consolidar os achados dos três colegas em uma apresentação coesa, clara e sem jargões obscuros.',
      'Verificar todas as fontes consultadas e formatar as referências bibliográficas.',
      'Preencher a seção de Autores com os créditos do grupo e coordenar a entrega ao professor.',
    ],
    deliverable: 'Dossiê Lógico revisado, publicado e pronto para apresentação.',
  },
];

export const PROCESS_STAGES: ProcessStage[] = [
  {
    step: 'Etapa 1',
    title: 'Imersão conceitual e coleta orientada',
    summary:
      'A equipe consulta os links selecionados na seção de Recursos para revisar proposições, conectivos e regras de inferência antes de escolher os casos de estudo.',
    roleFocus: 'Todos os especialistas · Foco inicial do Curador',
    actionTip: 'Evitem pesquisar aleatoriamente; usem primeiro as fontes curadas.',
  },
  {
    step: 'Etapa 2',
    title: 'Formalização e montagem do dicionário lógico',
    summary:
      'Cada afirmação selecionada é quebrada em premissas e conclusão. Cuidado especial com expressões como "só se" e "a menos que".',
    roleFocus: 'Liderança do Formalizador de Premissas',
    actionTip: 'Testem suas fórmulas preliminares no Laboratório logo abaixo.',
  },
  {
    step: 'Etapa 3',
    title: 'Auditoria de tabelas-verdade e caça a contraexemplos',
    summary:
      'No Validador de Argumentos, a equipe insere as premissas e a conclusão para provar se o raciocínio é universalmente válido ou falacioso.',
    roleFocus: 'Liderança do Auditor e do Detetive de Falácias',
    actionTip: 'Se aparecer 1 linha de contraexemplo, o argumento é inválido.',
  },
  {
    step: 'Etapa 4',
    title: 'Síntese, autoavaliação pela rubrica e publicação',
    summary:
      'O grupo revisa o dossiê contra os quatro critérios da Rubrica de Avaliação, atualiza seus nomes na seção Autores e publica ou imprime o trabalho.',
    roleFocus: 'Liderança do Curador e revisão conjunta',
    actionTip: 'Verifiquem se todas as referências e créditos estão completos.',
  },
];

export const CURATED_RESOURCES: CuratedResource[] = [
  {
    id: 'obmep-logica',
    title: 'Clubes de Matemática da OBMEP — Noções de Lógica',
    source: 'IMPA / OBMEP',
    category: 'Fundamentos',
    mediaType: 'Apostila online',
    language: 'Português',
    description:
      'Introdução rigorosa e acessível a proposições, negações, conectivos e equivalências lógicas com exercícios resolvidos.',
    url: 'https://clubes.obmep.edu.br/blog/sala-de-estudo-nocoes-de-logica/',
  },
  {
    id: 'ime-usp-logica',
    title: 'IME-USP — Introdução à Lógica Matemática',
    source: 'Universidade de São Paulo',
    category: 'Fundamentos',
    mediaType: 'Material universitário',
    language: 'Português',
    description:
      'Notas de aula sobre cálculo proposicional, dedução natural e interpretação semântica usadas em cursos de graduação.',
    url: 'https://www.ime.usp.br/~pf/logica-para-computacao/',
  },
  {
    id: 'brasil-escola-tabela',
    title: 'Tabela-Verdade: construção passo a passo',
    source: 'Brasil Escola',
    category: 'Tabelas-Verdade',
    mediaType: 'Guia ilustrado',
    language: 'Português',
    description:
      'Explica a ordem de preenchimento das valorações V e F e os resultados de conjunção, disjunção, condicional e bicondicional.',
    url: 'https://brasilescola.uol.com.br/matematica/tabela-verdade.htm',
  },
  {
    id: 'stanford-logic',
    title: 'Stanford Encyclopedia — Classical Logic',
    source: 'Stanford University',
    category: 'Tabelas-Verdade',
    mediaType: 'Enciclopédia acadêmica',
    language: 'Inglês',
    description:
      'Referência internacional para formalização clássica, semântica bivalente e propriedades de sistemas dedutivos.',
    url: 'https://plato.stanford.edu/entries/logic-classical/',
  },
  {
    id: 'todamateria-falacias',
    title: 'Falácias Lógicas: tipos e exemplos no cotidiano',
    source: 'Toda Matéria',
    category: 'Falácias',
    mediaType: 'Artigo de análise',
    language: 'Português',
    description:
      'Mapeia falácias formais e informais recorrentes em debates públicos, publicidade e redes sociais.',
    url: 'https://www.todamateria.com.br/falacias/',
  },
  {
    id: 'iep-fallacies',
    title: 'Internet Encyclopedia of Philosophy — Fallacies',
    source: 'IEP',
    category: 'Falácias',
    mediaType: 'Catálogo temático',
    language: 'Inglês',
    description:
      'Compêndio detalhado sobre erros dedutivos (como afirmação do consequente) e distinção entre validade e solidez.',
    url: 'https://iep.utm.edu/fallacy/',
  },
  {
    id: 'livro-alencar',
    title: 'Iniciação à Lógica Matemática (Edgard de Alencar Filho)',
    source: 'Biblioteca / Acervo Físico',
    category: 'Biblioteca',
    mediaType: 'Livro-texto clássico',
    language: 'Português',
    description:
      'Obra de referência nas bibliotecas universitárias brasileiras sobre álgebra das proposições, leis de De Morgan e argumentos válidos.',
    url: 'https://www.saraiva.com.br/',
  },
  {
    id: 'livro-mortari',
    title: 'Introdução à Lógica (Cezar A. Mortari)',
    source: 'Editora UNESP / Biblioteca',
    category: 'Biblioteca',
    mediaType: 'Livro-texto universitário',
    language: 'Português',
    description:
      'Abordagem moderna conectando lógica proposicional, lógica de predicados e argumentação filosófica e computacional.',
    url: 'https://editoraunesp.com.br/',
  },
];

export const FORMULA_PRESETS: FormulaPreset[] = [
  {
    id: 'contrapositiva',
    title: 'Equivalência Contrapositiva',
    formula: '(P → Q) ↔ (¬Q → ¬P)',
    explanation: 'Prova que "Se P então Q" é logicamente equivalente a "Se não Q então não P".',
  },
  {
    id: 'demorgan',
    title: '1ª Lei de De Morgan',
    formula: '¬(P ∧ Q) ↔ (¬P ∨ ¬Q)',
    explanation: 'Mostra como negar uma conjunção invertendo os termos e trocando ∧ por ∨.',
  },
  {
    id: 'terceiro-excluido',
    title: 'Terceiro Excluído',
    formula: 'P ∨ ¬P',
    explanation: 'Tautologia clássica: uma proposição ou sua negação é sempre verdadeira.',
  },
  {
    id: 'contradicao',
    title: 'Princípio da Não Contradição',
    formula: 'P ∧ ¬P',
    explanation: 'Contradição pura: nunca é verdadeira ao mesmo tempo.',
  },
  {
    id: 'distributiva',
    title: 'Condicional Material',
    formula: '(P → Q) ↔ (¬P ∨ Q)',
    explanation: 'Mostra que a implicação falha somente quando P é verdadeiro e Q é falso.',
  },
];

export const ARGUMENT_PRESETS: ArgumentPreset[] = [
  {
    id: 'modus-ponens',
    title: 'Modus Ponens (Válido)',
    context: 'Se o código compila (P), o servidor inicia (Q). O código compilou (P). Logo, o servidor iniciou (Q).',
    premises: ['P → Q', 'P'],
    conclusion: 'Q',
    note: 'Forma dedutiva válida fundamental: nenhum contraexemplo possível.',
  },
  {
    id: 'modus-tollens',
    title: 'Modus Tollens (Válido)',
    context: 'Se choveu (P), a calçada molhou (Q). A calçada não molhou (¬Q). Logo, não choveu (¬P).',
    premises: ['P → Q', '¬Q'],
    conclusion: '¬P',
    note: 'Regra de inferência válida baseada na contrapositiva.',
  },
  {
    id: 'falacia-consequente',
    title: 'Afirmação do Consequente (Falácia)',
    context: 'Se estudo lógica (P), passo na prova (Q). Passei na prova (Q). Logo, estudei lógica (P).',
    premises: ['P → Q', 'Q'],
    conclusion: 'P',
    note: 'Argumento inválido! É possível passar na prova (Q = V) sem ter estudado lógica (P = F).',
  },
  {
    id: 'silogismo-hipotetico',
    title: 'Silogismo Hipotético (Válido)',
    context: 'Se há energia (P), o roteador liga (Q). Se o roteador liga (Q), há internet (R). Logo, se há energia (P), há internet (R).',
    premises: ['P → Q', 'Q → R'],
    conclusion: 'P → R',
    note: 'Transitividade da implicação lógica com 3 variáveis (8 linhas).',
  },
];

export const RUBRIC_CRITERIA: RubricCriterion[] = [
  {
    id: 'formalizacao',
    title: '1. Rigor na Formalização',
    weightLabel: 'Até 2,5 pts',
    levels: [
      { score: 0.5, label: 'Inicial (0,5)', description: 'Proposições ambíguas ou conectivos trocados.' },
      { score: 1.5, label: 'Adequado (1,5)', description: 'Tradução correta na maioria dos casos, com pequenos deslizes.' },
      { score: 2.0, label: 'Proficiente (2,0)', description: 'Dicionário claro e uso correto de parênteses e conectivos.' },
      { score: 2.5, label: 'Exemplar (2,5)', description: 'Formalização impecável de premissas e negações complexas.' },
    ],
  },
  {
    id: 'tabelas',
    title: '2. Precisão nas Tabelas-Verdade',
    weightLabel: 'Até 2,5 pts',
    levels: [
      { score: 0.5, label: 'Inicial (0,5)', description: 'Tabelas incompletas ou sem classificação final.' },
      { score: 1.5, label: 'Adequado (1,5)', description: 'Valores corretos, mas sem destacar contraexemplos.' },
      { score: 2.0, label: 'Proficiente (2,0)', description: 'Classificação exata entre tautologia, contingência e contradição.' },
      { score: 2.5, label: 'Exemplar (2,5)', description: 'Prova semântica completa indicando cada contraexemplo.' },
    ],
  },
  {
    id: 'critico',
    title: '3. Pensamento Crítico e Falácias',
    weightLabel: 'Até 2,5 pts',
    levels: [
      { score: 0.5, label: 'Inicial (0,5)', description: 'Análise superficial sem conectar lógica e contexto real.' },
      { score: 1.5, label: 'Adequado (1,5)', description: 'Identifica argumentos inválidos, mas explica pouco o motivo.' },
      { score: 2.0, label: 'Proficiente (2,0)', description: 'Distingue validade formal de verdade material das premissas.' },
      { score: 2.5, label: 'Exemplar (2,5)', description: 'Diagnóstico preciso das falácias com linguagem clara e crítica.' },
    ],
  },
  {
    id: 'webquest',
    title: '4. Trabalho em Equipe e Publicação',
    weightLabel: 'Até 2,5 pts',
    levels: [
      { score: 0.5, label: 'Inicial (0,5)', description: 'Papéis pouco definidos e referências ausentes.' },
      { score: 1.5, label: 'Adequado (1,5)', description: 'Entrega organizada com papéis divididos e fontes básicas.' },
      { score: 2.0, label: 'Proficiente (2,0)', description: 'Boa integração entre os 4 especialistas e citação confiável.' },
      { score: 2.5, label: 'Exemplar (2,5)', description: 'Apresentação clara, todos os 8 elementos completos e referências ABNT.' },
    ],
  },
];

export const DEFAULT_COURSE_METADATA: CourseMetadata = {
  discipline: 'Lógica Matemática',
  professor: 'Prof. de Lógica Matemática (editar)',
  institution: 'Curso / Instituição de Ensino',
  semester: '2026',
  authors: [
    { name: 'Seu Nome Aqui (editar)', role: 'Formalizador & Curador', enrollment: 'Equipe 01' },
    { name: 'Colega de Grupo 2', role: 'Auditor de Tabelas-Verdade', enrollment: 'Equipe 01' },
    { name: 'Colega de Grupo 3', role: 'Detetive de Falácias', enrollment: 'Equipe 01' },
  ],
};

export const BIBLIOGRAPHIC_REFERENCES = [
  {
    citation:
      'DODGE, Bernie. WebQuests: A Technique for Internet-Based Learning. Distance Educator, v. 1, n. 2, p. 10-13, 1995.',
    note: 'Artigo fundador que define a metodologia WebQuest citada pelo professor.',
  },
  {
    citation:
      'ALENCAR FILHO, Edgard de. Iniciação à Lógica Matemática. São Paulo: Nobel, 2002.',
    note: 'Referência clássica para tabelas-verdade, tautologias e regras de inferência.',
  },
  {
    citation:
      'MORTARI, Cezar A. Introdução à Lógica. 2. ed. São Paulo: Editora Unesp, 2016.',
    note: 'Base teórica para formalização de argumentos e cálculo proposicional.',
  },
  {
    citation:
      'COPI, Irving M. Introdução à Lógica. São Paulo: Mestre Jou, 1978.',
    note: 'Estudo clássico sobre falácias formais, informais e validade dedutiva.',
  },
  {
    citation:
      'EXEMPLOS HISTÓRICOS DE WEBQUEST (citados no roteiro docente): Projetos WebQuest PUC Minas e Geocities (P. Reis), preservados via Internet Archive.',
    note: 'Modelos originais de referência usados para estruturar os 8 elementos desta página.',
  },
];

export const WEBQUEST_EXPLAINER_ITEMS = [
  {
    element: '1. Introdução',
    meaning: 'Apresenta o tema (Lógica Matemática) de forma instigante para despertar o interesse da turma.',
    whereInSite: 'Seção "01. Introdução" logo após o cabeçalho.',
  },
  {
    element: '2. Tarefa',
    meaning: 'Define o desafio prático e exequível que os alunos precisam resolver usando a internet.',
    whereInSite: 'Seção "02. Tarefa" com checklist interativo da missão.',
  },
  {
    element: '3. Processo (e Papéis)',
    meaning: 'Explica as etapas passo a passo e divide o grupo em especialistas que trocam conhecimento.',
    whereInSite: 'Seção "03. Processo e Papéis" com abas dos 4 especialistas.',
  },
  {
    element: '4. Recursos',
    meaning: 'Lista links confiáveis pré-selecionados (e livros) para evitar pesquisa dispersa e sem foco.',
    whereInSite: 'Seção "04. Recursos Selecionados" com filtro por assunto.',
  },
  {
    element: '5. Orientação e Avaliação',
    meaning: 'Mostra como organizar a pesquisa, concluir a tarefa e quais critérios serão avaliados.',
    whereInSite: 'Seção "05. Orientação e Rubrica" com calculadora de nota.',
  },
  {
    element: '6. Conclusão',
    meaning: 'Resume o que foi aprendido e propõe caminhos para continuar estudando o assunto.',
    whereInSite: 'Seção "06. Conclusão e Próximos Passos".',
  },
  {
    element: '7. Autores',
    meaning: 'Identifica os alunos criadores da WebQuest, a disciplina, o professor e a instituição.',
    whereInSite: 'Seção "07. Autores" com botão "Editar Autores e Turma" salvo no navegador.',
  },
  {
    element: '8. Referências Bibliográficas',
    meaning: 'Cita os livros, artigos e sites que fundamentam o conteúdo e a metodologia WebQuest.',
    whereInSite: 'Seção "08. Referências Bibliográficas" no rodapé acadêmico.',
  },
];
