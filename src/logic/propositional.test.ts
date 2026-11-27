import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildTruthTable,
  calculateRubricTotal,
  parseFormula,
  validateArgument,
} from './propositional';

test('parses ASCII aliases and normalizes symbols', () => {
  const ast = parseFormula('(P -> Q) && !Q');
  assert.equal(ast.label, '(P → Q) ∧ ¬Q');
});

test('identifies Law of Excluded Middle as Tautologia', () => {
  const table = buildTruthTable('P ∨ ¬P');
  assert.equal(table.classification, 'Tautologia');
  assert.equal(table.rows.length, 2);
  assert.equal(table.trueCount, 2);
  assert.equal(table.falseCount, 0);
});

test('identifies P ∧ ¬P as Contradição', () => {
  const table = buildTruthTable('P ∧ ¬P');
  assert.equal(table.classification, 'Contradição');
  assert.equal(table.trueCount, 0);
  assert.equal(table.falseCount, 2);
});

test('identifies De Morgan equivalence as Tautologia', () => {
  const table = buildTruthTable('¬(P ∧ Q) ↔ (¬P ∨ ¬Q)');
  assert.equal(table.classification, 'Tautologia');
  assert.equal(table.rows.length, 4);
  assert.deepEqual(table.variables, ['P', 'Q']);
});

test('identifies Modus Ponens as valid deductive argument', () => {
  const result = validateArgument(['P → Q', 'P'], 'Q');
  assert.equal(result.isValid, true);
  assert.equal(result.counterexamplesCount, 0);
  assert.equal(result.rows.length, 4);
});

test('detects affirming the consequent fallacy with exact counterexample', () => {
  const result = validateArgument(['P → Q', 'Q'], 'P');
  assert.equal(result.isValid, false);
  assert.equal(result.counterexamplesCount, 1);
  const counterexample = result.rows.find((r) => r.isCounterexample);
  assert.ok(counterexample);
  assert.equal(counterexample.assignments.P, false);
  assert.equal(counterexample.assignments.Q, true);
});

test('rejects invalid formulas cleanly', () => {
  assert.throws(() => buildTruthTable('(P → Q'), /Parêntese/);
  assert.throws(() => buildTruthTable(''), /Digite uma fórmula/);
  assert.throws(() => buildTruthTable('P ∧ Q ∧ R ∧ S ∧ T'), /até 4 variáveis/);
});

test('calculates rubric total accurately', () => {
  assert.equal(calculateRubricTotal({ c1: 2.5, c2: 2.0, c3: 2.5, c4: 1.5 }), 8.5);
});
