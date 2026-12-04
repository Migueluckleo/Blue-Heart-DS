import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const read = path => JSON.parse(readFileSync(new URL(path, import.meta.url), 'utf8'));

test('the generated catalogue covers the family registry', () => {
  const registry = read('../components.registry.json');
  const catalogue = read('../src/generated/catalog.json');
  assert.deepEqual(catalogue.map(entry => entry.id), registry.map(entry => entry.id).sort());
});

test('Icon Button and Menu item preserve the delegated visual matrices', () => {
  const icons = read('../src/generated/icon-button-recipes.json');
  const items = read('../src/generated/menu-item-recipes.json');
  assert.equal(Object.keys(icons).length, 120);
  assert.equal(Object.keys(items).length, 22);
  assert.equal(icons['ghost/small/false/default'].control, '--icon-button-size-control-small');
  assert.equal(icons['primary/small/true/default'], undefined);
  assert.equal(items['vertical/collapsed/default/false'].Icon, '--menu-item-color-icon-inverse');
  assert.equal(items['vertical/expanded/default/true'].Union, '--menu-item-color-shape-active-default');
  assert.equal(items['horizontal/expanded/default/true'], undefined);
});

test('Ghost Inverse maps every state to its own color tokens and reuses base geometry', () => {
  const icons = read('../src/generated/icon-button-recipes.json');
  const inverse = read('../../../specs/data/icon-button.ghost-inverse.v1.0.0.json');
  const css = readFileSync(new URL('../src/generated/tokens.css', import.meta.url), 'utf8');
  const rows = Object.keys(icons).filter(key => key.endsWith('/inverse'));
  assert.equal(rows.length, 30);
  assert.equal(new Set(inverse.variants.map(row => `${row.size}/${row.selected}/${row.state}`)).size, rows.length);
  for (const {size, selected, state, paints} of inverse.variants) {
    const key = `ghost/${size}/${selected}/${state}`;
    const base = icons[key];
    const recipe = icons[`${key}/inverse`];
    for (const role of ['control', 'radius', 'glyph', 'focusWidth', 'focusRadius', 'badgeRight', 'badgeTop']) {
      assert.equal(recipe[role], base[role], `${key} ${role}`);
    }
    for (const [role, token] of Object.entries(paints)) {
      const expected = token ? `--${token.replaceAll('/', '-')}` : null;
      assert.equal(recipe[role], expected, `${key} ${role}`);
      if (expected) {
        assert.match(expected, /^--icon-button-/);
        assert.ok(css.includes(`${expected}: var(--`), `${expected} must be an alias`);
      }
    }
    assert.equal(recipe.stroke, null);
  }
});
