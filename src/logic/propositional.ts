export type FormulaClassification = 'Tautologia' | 'Contradição' | 'Contingência';

export type AstNode =
  | { type: 'var'; name: string; label: string }
  | { type: 'not'; operand: AstNode; label: string }
  | {
      type: 'binary';
      op: 'AND' | 'OR' | 'IMPLIES' | 'IFF';
      left: AstNode;
      right: AstNode;
      label: string;
    };

type TokenType =
  | 'VAR'
  | 'NOT'
  | 'AND'
  | 'OR'
  | 'IMPLIES'
  | 'IFF'
  | 'LPAREN'
  | 'RPAREN';

interface Token {
  type: TokenType;
  value: string;
  position: number;
}

export interface TruthTableRow {
  assignments: Record<string, boolean>;
  subValues: Record<string, boolean>;
  result: boolean;
}

export interface TruthTableResult {
  normalizedFormula: string;
  variables: string[];
  subExpressions: string[];
  rows: TruthTableRow[];
  classification: FormulaClassification;
  trueCount: number;
  falseCount: number;
}

export interface ArgumentValidationResult {
  isValid: boolean;
  variables: string[];
  combinedFormula: string;
  rows: Array<{
    assignments: Record<string, boolean>;
    premiseValues: boolean[];
    conclusionValue: boolean;
    isCounterexample: boolean;
  }>;
  counterexamplesCount: number;
}

const OP_SYMBOLS: Record<'AND' | 'OR' | 'IMPLIES' | 'IFF', string> = {
  AND: '∧',
  OR: '∨',
  IMPLIES: '→',
  IFF: '↔',
};

export function tokenizeFormula(input: string): Token[] {
  const tokens: Token[] = [];
  let i = 0;

  while (i < input.length) {
    const ch = input[i];

    if (/\s/.test(ch)) {
      i += 1;
      continue;
    }

    if (ch === '(' || ch === '[') {
      tokens.push({ type: 'LPAREN', value: '(', position: i });
      i += 1;
      continue;
    }

    if (ch === ')' || ch === ']') {
      tokens.push({ type: 'RPAREN', value: ')', position: i });
      i += 1;
      continue;
    }

    if (ch === '¬' || ch === '~' || ch === '!') {
      tokens.push({ type: 'NOT', value: '¬', position: i });
      i += 1;
      continue;
    }

    if (ch === '∧' || ch === '^') {
      tokens.push({ type: 'AND', value: '∧', position: i });
      i += 1;
      continue;
    }

    if (ch === '&') {
      if (input[i + 1] === '&') {
        i += 2;
      } else {
        i += 1;
      }
      tokens.push({ type: 'AND', value: '∧', position: i });
      continue;
    }

    if (ch === '∨') {
      tokens.push({ type: 'OR', value: '∨', position: i });
      i += 1;
      continue;
    }

    if (ch === '|') {
      if (input[i + 1] === '|') {
        i += 2;
      } else {
        i += 1;
      }
      tokens.push({ type: 'OR', value: '∨', position: i });
      continue;
    }

    if (ch === '→') {
      tokens.push({ type: 'IMPLIES', value: '→', position: i });
      i += 1;
      continue;
    }

    if (ch === '-' && input[i + 1] === '>') {
      tokens.push({ type: 'IMPLIES', value: '→', position: i });
      i += 2;
      continue;
    }

    if (ch === '=' && input[i + 1] === '>') {
      tokens.push({ type: 'IMPLIES', value: '→', position: i });
      i += 2;
      continue;
    }

    if (ch === '↔') {
      tokens.push({ type: 'IFF', value: '↔', position: i });
      i += 1;
      continue;
    }

    if (ch === '<' && (input.slice(i, i + 3) === '<->' || input.slice(i, i + 3) === '<=>')) {
      tokens.push({ type: 'IFF', value: '↔', position: i });
      i += 3;
      continue;
    }

    if (/[A-Za-z]/.test(ch)) {
      const upper = ch.toUpperCase();
      // Reject multi-letter identifiers like "AND" to keep variables clear single letters
      if (i + 1 < input.length && /[A-Za-z]/.test(input[i + 1])) {
        throw new Error(
          `Use letras únicas para proposições (ex.: P, Q, R) e conectivos simbólicos (¬, ∧, ∨, →, ↔). Encontrado "${input.slice(i, i + 4)}".`
        );
      }
      tokens.push({ type: 'VAR', value: upper, position: i });
      i += 1;
      continue;
    }

    throw new Error(`Símbolo não reconhecido "${ch}" na posição ${i + 1}.`);
  }

  return tokens;
}

class Parser {
  private pos = 0;

  constructor(private readonly tokens: Token[]) {}

  parse(): AstNode {
    if (this.tokens.length === 0) {
      throw new Error('Digite uma fórmula proposicional, como (P → Q) ∧ P.');
    }
    const node = this.parseIff();
    if (this.pos < this.tokens.length) {
      const unexpected = this.tokens[this.pos];
      throw new Error(
        `Expressão inesperada "${unexpected.value}" na posição ${unexpected.position + 1}.`
      );
    }
    return node;
  }

  private peek(): Token | undefined {
    return this.tokens[this.pos];
  }

  private consume(): Token {
    const token = this.tokens[this.pos];
    this.pos += 1;
    return token;
  }

  // Lowest precedence: biconditional ↔
  private parseIff(): AstNode {
    let left = this.parseImplies();
    while (this.peek()?.type === 'IFF') {
      this.consume();
      const right = this.parseImplies();
      left = {
        type: 'binary',
        op: 'IFF',
        left,
        right,
        label: `${this.wrapIfBinary(left)} ↔ ${this.wrapIfBinary(right)}`,
      };
    }
    return left;
  }

  // Right-associative conditional →
  private parseImplies(): AstNode {
    const left = this.parseOr();
    if (this.peek()?.type === 'IMPLIES') {
      this.consume();
      const right = this.parseImplies();
      return {
        type: 'binary',
        op: 'IMPLIES',
        left,
        right,
        label: `${this.wrapIfBinary(left)} → ${this.wrapIfBinary(right)}`,
      };
    }
    return left;
  }

  private parseOr(): AstNode {
    let left = this.parseAnd();
    while (this.peek()?.type === 'OR') {
      this.consume();
      const right = this.parseAnd();
      left = {
        type: 'binary',
        op: 'OR',
        left,
        right,
        label: `${this.wrapIfBinary(left, 'OR')} ∨ ${this.wrapIfBinary(right, 'OR')}`,
      };
    }
    return left;
  }

  private parseAnd(): AstNode {
    let left = this.parseUnary();
    while (this.peek()?.type === 'AND') {
      this.consume();
      const right = this.parseUnary();
      left = {
        type: 'binary',
        op: 'AND',
        left,
        right,
        label: `${this.wrapIfBinary(left, 'AND')} ∧ ${this.wrapIfBinary(right, 'AND')}`,
      };
    }
    return left;
  }

  private parseUnary(): AstNode {
    if (this.peek()?.type === 'NOT') {
      this.consume();
      const operand = this.parseUnary();
      const innerLabel =
        operand.type === 'binary' ? `(${operand.label})` : operand.label;
      return {
        type: 'not',
        operand,
        label: `¬${innerLabel}`,
      };
    }
    return this.parsePrimary();
  }

  private parsePrimary(): AstNode {
    const token = this.peek();
    if (!token) {
      throw new Error('Fórmula incompleta ao final da expressão.');
    }

    if (token.type === 'VAR') {
      this.consume();
      return { type: 'var', name: token.value, label: token.value };
    }

    if (token.type === 'LPAREN') {
      this.consume();
      const expr = this.parseIff();
      const closing = this.peek();
      if (!closing || closing.type !== 'RPAREN') {
        throw new Error('Parêntese "(" aberto sem ")" correspondente.');
      }
      this.consume();
      return expr;
    }

    throw new Error(
      `Esperava uma proposição (P, Q, R) ou "(", mas encontrou "${token.value}".`
    );
  }

  private wrapIfBinary(node: AstNode, sameOp?: 'AND' | 'OR'): string {
    if (node.type !== 'binary') {
      return node.label;
    }
    if (sameOp && node.op === sameOp) {
      return node.label;
    }
    return `(${node.label})`;
  }
}

export function parseFormula(input: string): AstNode {
  const tokens = tokenizeFormula(input);
  return new Parser(tokens).parse();
}

export function extractVariables(node: AstNode): string[] {
  const set = new Set<string>();
  function visit(n: AstNode) {
    if (n.type === 'var') {
      set.add(n.name);
    } else if (n.type === 'not') {
      visit(n.operand);
    } else {
      visit(n.left);
      visit(n.right);
    }
  }
  visit(node);
  return Array.from(set).sort();
}

export function collectSubExpressions(node: AstNode): string[] {
  const list: string[] = [];
  const seen = new Set<string>();

  function visit(n: AstNode) {
    if (n.type === 'var') return;
    if (n.type === 'not') {
      visit(n.operand);
    } else {
      visit(n.left);
      visit(n.right);
    }
    if (!seen.has(n.label)) {
      seen.add(n.label);
      list.push(n.label);
    }
  }

  visit(node);
  return list;
}

export function evaluateAst(
  node: AstNode,
  assignments: Record<string, boolean>,
  subValues?: Record<string, boolean>
): boolean {
  let result: boolean;
  if (node.type === 'var') {
    result = Boolean(assignments[node.name]);
  } else if (node.type === 'not') {
    result = !evaluateAst(node.operand, assignments, subValues);
  } else {
    const leftVal = evaluateAst(node.left, assignments, subValues);
    const rightVal = evaluateAst(node.right, assignments, subValues);
    switch (node.op) {
      case 'AND':
        result = leftVal && rightVal;
        break;
      case 'OR':
        result = leftVal || rightVal;
        break;
      case 'IMPLIES':
        result = !leftVal || rightVal;
        break;
      case 'IFF':
        result = leftVal === rightVal;
        break;
    }
  }
  if (subValues && node.type !== 'var') {
    subValues[node.label] = result;
  }
  return result;
}

export function buildTruthTable(formulaInput: string): TruthTableResult {
  const ast = parseFormula(formulaInput);
  const variables = extractVariables(ast);

  if (variables.length > 4) {
    throw new Error(
      `A tabela suporta até 4 variáveis distintas (P, Q, R, S) para manter legibilidade. Encontradas: ${variables.join(', ')}.`
    );
  }

  const subExpressions = collectSubExpressions(ast);
  const rowCount = 1 << variables.length;
  const rows: TruthTableRow[] = [];
  let trueCount = 0;

  // Classic descending truth-value order: V, V -> V, F -> F, V -> F, F
  for (let mask = rowCount - 1; mask >= 0; mask -= 1) {
    const assignments: Record<string, boolean> = {};
    variables.forEach((v, idx) => {
      const bitIndex = variables.length - 1 - idx;
      assignments[v] = Boolean((mask >> bitIndex) & 1);
    });
    const subValues: Record<string, boolean> = {};
    const result = evaluateAst(ast, assignments, subValues);
    if (result) trueCount += 1;
    rows.push({ assignments, subValues, result });
  }

  const falseCount = rowCount - trueCount;
  let classification: FormulaClassification = 'Contingência';
  if (trueCount === rowCount) {
    classification = 'Tautologia';
  } else if (trueCount === 0) {
    classification = 'Contradição';
  }

  return {
    normalizedFormula: ast.label,
    variables,
    subExpressions,
    rows,
    classification,
    trueCount,
    falseCount,
  };
}

export function validateArgument(
  premisesInput: string[],
  conclusionInput: string
): ArgumentValidationResult {
  const cleanPremises = premisesInput.map((p) => p.trim()).filter(Boolean);
  if (cleanPremises.length === 0) {
    throw new Error('Informe ao menos uma premissa para validar o argumento.');
  }
  if (!conclusionInput.trim()) {
    throw new Error('Informe a conclusão do argumento.');
  }

  const premiseAsts = cleanPremises.map((p) => parseFormula(p));
  const conclusionAst = parseFormula(conclusionInput);

  const varSet = new Set<string>();
  premiseAsts.forEach((ast) => extractVariables(ast).forEach((v) => varSet.add(v)));
  extractVariables(conclusionAst).forEach((v) => varSet.add(v));
  const variables = Array.from(varSet).sort();

  if (variables.length > 4) {
    throw new Error(
      `O validador suporta até 4 variáveis distintas. Encontradas: ${variables.join(', ')}.`
    );
  }

  const rowCount = 1 << variables.length;
  const rows: ArgumentValidationResult['rows'] = [];
  let counterexamplesCount = 0;

  for (let mask = rowCount - 1; mask >= 0; mask -= 1) {
    const assignments: Record<string, boolean> = {};
    variables.forEach((v, idx) => {
      const bitIndex = variables.length - 1 - idx;
      assignments[v] = Boolean((mask >> bitIndex) & 1);
    });
    const premiseValues = premiseAsts.map((ast) => evaluateAst(ast, assignments));
    const conclusionValue = evaluateAst(conclusionAst, assignments);
    const allPremisesTrue = premiseValues.every(Boolean);
    const isCounterexample = allPremisesTrue && !conclusionValue;
    if (isCounterexample) {
      counterexamplesCount += 1;
    }
    rows.push({
      assignments,
      premiseValues,
      conclusionValue,
      isCounterexample,
    });
  }

  const combinedPremises = premiseAsts
    .map((ast) => (ast.type === 'binary' ? `(${ast.label})` : ast.label))
    .join(` ${OP_SYMBOLS.AND} `);
  const combinedFormula = `${combinedPremises} ${OP_SYMBOLS.IMPLIES} ${
    conclusionAst.type === 'binary'
      ? `(${conclusionAst.label})`
      : conclusionAst.label
  }`;

  return {
    isValid: counterexamplesCount === 0,
    variables,
    combinedFormula,
    rows,
    counterexamplesCount,
  };
}

export function calculateRubricTotal(scores: Record<string, number>): number {
  return Object.values(scores).reduce((sum, val) => sum + (Number.isFinite(val) ? val : 0), 0);
}
