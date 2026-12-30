'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { previewStyle } = require('../extension');
const { contributes } = require('../package.json');
const schema = contributes.configuration.properties;

const style = values => previewStyle({ get: name => values[name] }, schema);

test('default settings add no markup', () => {
  const defaults = Object.fromEntries(Object.entries(schema).map(([key, spec]) =>
    [key.split('.')[1], spec.default]));
  assert.equal(style(defaults), '');
  assert.equal(style({}), '');
});

test('custom typography keeps mixed scripts, units and generic fallbacks', () => {
  const result = style({
    fontFamily: '"Lato", 思源黑体, sans-serif',
    headingFontFamily: 'Adwaita Sans',
    codeFontFamily: "'Maple Mono NF CN', monospace",
    fontSize: 17.5, lineHeight: 1.7, contentWidth: 720
  });
  for (const declaration of ['fontFamily:"Lato", "思源黑体", sans-serif',
    'headingFontFamily:"Adwaita Sans"', 'codeFontFamily:"Maple Mono NF CN", monospace',
    'fontSize:17.5px', 'lineHeight:1.7', 'contentWidth:720px']) {
    assert.ok(result.includes('--lr-' + declaration));
  }
  assert.doesNotMatch(result, /lineHeight:1.7px/);
});

test('untrusted values cannot add CSS or markup, valid options still apply', () => {
  for (const value of ['x;</style><script>', 'a}body{color:red', 'url(https://example.org)', 'a\\b', 23, {}, null]) {
    assert.equal(style({fontFamily: value, fontSize: 21}), style({fontSize: 21}));
  }
  assert.equal(style({contentWidth: 700.5, fontSize: '15px', lineHeight: Infinity}), '');
  assert.equal(style({contentWidth: 12, fontSize: 1000, lineHeight: 0}), '');
});

test('every custom setting and color is consumed by the preview stylesheet', () => {
  const css = require('node:fs').readFileSync(require.resolve('../preview.css'), 'utf8');
  for (const key of Object.keys(schema)) assert.ok(css.includes('--lr-' + key.split('.')[1]));
  for (const { id } of contributes.colors) assert.ok(css.includes('--vscode-' + id.replace('.', '-')));
});
