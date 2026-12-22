import assert from 'node:assert/strict';
import test from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { Button, IconButton, Input, Search, HeaderActions } from '../src/index.ts';
import { DropdownItem } from '../src/components/dropdown-item.tsx';

const html = (type, props) => renderToStaticMarkup(createElement(type, props));

// DESKTOP-SIZE-01: el componente base nace en medium.
test('buttons and fields default to medium', () => {
  for (const variant of ['primary','secondary','text','link','danger'])
    assert.match(html(Button, {variant, label:'Guardar', ...(variant === 'link' && {href:'#x'})}), /data-size="medium"/, variant);
  for (const variant of ['primary','secondary','ghost','danger'])
    assert.match(html(IconButton, {variant, label:'Editar'}), /icon-button-size-control-medium/, variant);
  assert.match(html(Input, {label:'Referencia'}), /data-size="medium"/);
  assert.match(html(Search, {label:'Buscar', value:''}), /data-size="medium"/);
  assert.match(html(DropdownItem, {entry:{type:'option',id:'a',label:'A'}, id:'a'}), /data-size="medium"/);
});

// DESKTOP-SIZE-03: las recetas declaran su tamaño.
test('Header actions keep their large recipe', () => {
  const markup = html(HeaderActions, {actions:5});
  assert.equal(markup.match(/inline-size:calc\(var\(--icon-button-size-control-large\)/g)?.length, 5);
});
