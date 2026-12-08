import test from 'node:test';
import assert from 'node:assert/strict';
import fixtures from '../content/fixtures.json' with { type: 'json' };
import { validateEntries } from '../lib/model.mjs';
test('published fixtures satisfy the content model and relationships', () =>
  assert.equal(validateEntries(fixtures).length, fixtures.length));
test('malformed structured metadata fails before publication', () => {
  const broken = structuredClone(fixtures);
  delete broken[0].metadata['issue'];
  assert.throws(() => validateEntries(broken), /Invalid/);
});

test('invalid domain values cannot publish a broken experience', () => {
  const broken = structuredClone(fixtures);
  broken[1].metadata.issue = broken[0].metadata.issue;
  assert.throws(() => validateEntries(broken), /unique positive/);
});
