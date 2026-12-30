'use strict';

// Accept family names, never CSS declarations. Workspace settings can be untrusted.
function fontList(value) {
  if (typeof value !== 'string') return '';
  const names = value.split(',').map(name => name.trim().replace(/^(['"])(.*)\1$/, '$2'));
  if (!names.every(name => /^[\p{L}\p{M}\p{N} _.-]+$/u.test(name))) return '';
  return names.map(name => /^(system-ui|ui-(sans-serif|serif|monospace)|sans-serif|serif|monospace|cursive|fantasy)$/i.test(name)
    ? name : '"' + name + '"').join(', ');
}

function previewStyle(settings, schema) {
  const declarations = [];
  for (const [key, spec] of Object.entries(schema)) {
    const name = key.slice('lightReading.'.length);
    const value = settings.get(name);
    if (value === spec.default || value === undefined) continue;
    if (spec.type === 'string') {
      const family = fontList(value);
      if (family) declarations.push('--lr-' + name + ':' + family);
    } else if (Number.isFinite(value) && value >= spec.minimum && value <= spec.maximum
               && (spec.type !== 'integer' || Number.isInteger(value))) {
      declarations.push('--lr-' + name + ':' + value + (name === 'lineHeight' ? '' : 'px'));
    }
  }
  return declarations.length ? '<style media="screen">:root{' + declarations.join(';') + '}</style>' : '';
}

function activate(context) {
  const vscode = require('vscode');
  const schema = context.extension.packageJSON.contributes.configuration.properties;
  context.subscriptions.push(vscode.workspace.onDidChangeConfiguration(event => {
    if (event.affectsConfiguration('lightReading')) {
      return vscode.commands.executeCommand('markdown.preview.refresh');
    }
  }));

  return {
    extendMarkdownIt(md) {
      const render = md.renderer.render;
      md.renderer.render = function (tokens, options, env) {
        const html = render.call(this, tokens, options, env);
        // VS Code supplies the resource provider when rendering the preview.
        // Leave plain Markdown render requests and other consumers untouched.
        if (!env?.resourceProvider || !env.currentDocument) return html;
        const settings = vscode.workspace.getConfiguration('lightReading', env.currentDocument);
        return previewStyle(settings, schema) + html;
      };
      return md;
    }
  };
}

module.exports = { activate, previewStyle };
