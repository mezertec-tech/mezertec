// Mezertec site runtime: renders the page templates with Preact.
// Template nodes: string | {x: parts} (text with holes) | {e: tag, a: {name: spec}, c: [nodes]}
// spec: string | {h: path} (whole-value hole) | {x: parts} (interpolated string)
import { h, Fragment, Component, hydrate, render } from './preact.module.js';

const LIT = /^(true|false|null|undefined|-?\d+(?:\.\d+)?|'[^']*'|"[^"]*")$/;

function lookup(path, scope) {
  path = path.trim();
  if (LIT.test(path)) {
    if (path === 'true') return true;
    if (path === 'false') return false;
    if (path === 'null') return null;
    if (path === 'undefined') return undefined;
    if (path[0] === "'" || path[0] === '"') return path.slice(1, -1);
    return Number(path);
  }
  const keys = path.split('.');
  let cur;
  for (let i = scope.length - 1; i >= 0; i--) {
    if (scope[i] && Object.prototype.hasOwnProperty.call(scope[i], keys[0])) { cur = scope[i][keys[0]]; break; }
  }
  for (let k = 1; k < keys.length; k++) { if (cur == null) return undefined; cur = cur[keys[k]]; }
  return cur;
}

function str(v) { return v == null ? '' : String(v); }

function value(spec, scope) {
  if (typeof spec === 'string') return spec;
  if (spec.h !== undefined) return lookup(spec.h, scope);
  return spec.x.map((p) => (typeof p === 'string' ? p : str(lookup(p.h, scope)))).join('');
}

const BOOL = new Set(['checked', 'disabled', 'required', 'selected', 'readonly', 'multiple', 'hidden', 'autofocus', 'novalidate', 'open', 'muted', 'autoplay', 'loop', 'controls', 'playsinline']);

function kids(list, scope, comps) {
  const out = [];
  for (const n of list) {
    const r = node(n, scope, comps);
    if (Array.isArray(r)) out.push(...r); else if (r != null) out.push(r);
  }
  return out;
}

function node(n, scope, comps) {
  if (typeof n === 'string') return n;
  if (n.x) return value(n, scope);
  const a = n.a || {};
  if (n.e === 'sc-if') return lookup(a.value && a.value.h !== undefined ? a.value.h : String(a.value || ''), scope) ? kids(n.c, scope, comps) : null;
  if (n.e === 'sc-for') {
    const list = value(a.list, scope) || [];
    const as = typeof a.as === 'string' ? a.as : 'item';
    return Array.from(list).map((item, i) => h(Fragment, { key: i }, kids(n.c, scope.concat([{ [as]: item, $index: i }]), comps)));
  }
  if (n.e === 'dc-import') {
    const props = {};
    for (const k in a) {
      if (k === 'name' || k.startsWith('hint-')) continue;
      props[k.replace(/-([a-z0-9])/g, (_, c) => c.toUpperCase())] = value(a[k], scope);
    }
    const C = comps[value(a.name, scope)];
    return C ? h(C, props) : null;
  }
  const props = {};
  for (const k in a) {
    let v = value(a[k], scope);
    if (BOOL.has(k) && v === '') v = true;
    if (k === 'style' && typeof v === 'string' && v.trim() === '') continue;
    props[k] = v;
  }
  return h(n.e, props, n.c && n.c.length ? kids(n.c, scope, comps) : undefined);
}

export function makeComponents(defs) {
  // defs: { Name: { tpl, logic: (DCLogic) => ComponentClass } }
  const comps = {};
  class DCLogic extends Component {
    renderVals() { return {}; }
    render() {
      const vals = this.renderVals() || {};
      return h(Fragment, null, kids(this.constructor.__tpl, [vals], comps));
    }
  }
  for (const name in defs) {
    const C = defs[name].logic(DCLogic);
    C.__tpl = defs[name].tpl;
    comps[name] = C;
  }
  return comps;
}

export function boot(defs, main) {
  const comps = makeComponents(defs);
  const root = document.getElementById('app');
  const vnode = h(comps[main], {});
  if (root.firstChild) hydrate(vnode, root); else render(vnode, root);
}

export { h };
