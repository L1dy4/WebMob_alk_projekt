const assert = require('node:assert/strict');
const {test} = require('node:test');
const {compareText} = require('../js/comparison');

test('az azonos, többsoros magyar szövegekben nincs eltérés', () => {
  const text = 'Közös ülés.\nÁttekintés és döntés.';
  assert.deepEqual(compareText(text, text).map(({value, added, removed}) => [value, !!added, !!removed]), [
    [text, false, false]
  ]);
});

test('a hozzáadás és a törlés megkülönböztethető, az eredeti szöveg visszaállítható', () => {
  const before = 'Árvíz.\nA próba hétfőn indul.';
  const after = 'Árvíz.\nA próba kedden indul.';
  const changes = compareText(before, after);
  assert.match(changes.find(change => change.removed).value, /hétfőn/);
  assert.match(changes.find(change => change.added).value, /kedden/);
  assert.equal(changes.filter(change => !change.added).map(change => change.value).join(''), before);
  assert.equal(changes.filter(change => !change.removed).map(change => change.value).join(''), after);
});

test('hosszú átiratnál megmarad a teljes szöveg és a sorszintű eltérés', () => {
  const prefix = 'Hosszú, változatlan magyar bekezdés.\n'.repeat(5000);
  const changes = compareText(prefix + 'Régi sor\n', prefix + 'Új sor\n');
  assert.equal(changes[0].value, prefix);
  assert.equal(changes.find(change => change.added).value, 'Új sor\n');
});
