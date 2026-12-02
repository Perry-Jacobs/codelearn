import type { PlaygroundSection } from '../content/types'

/**
 * Compose the srcdoc for the JavaScript playground.
 *
 * The user's code runs with scripts ENABLED — this is the one place on the
 * site that does — inside an iframe with `sandbox="allow-scripts"`: an opaque
 * origin that cannot touch the parent page, its storage, or its cookies.
 *
 * A bootstrap script is injected before the user's code so console output and
 * runtime errors are forwarded to the parent page and shown in the Console
 * tab of the playground.
 */

export interface SandboxMessage {
  level: 'log' | 'info' | 'warn' | 'error'
  text: string
}

export const SANDBOX_MESSAGE_FLAG = '__codelearnSandbox'

/**
 * Escape a closing script tag so user code cannot break out of the host
 * `<script>` element in the composed document.
 */
export function escapeScript(code: string): string {
  return code.replace(/<\/script/gi, '<\\/script')
}

/** Prevent user CSS from closing the host <style> element. */
export function escapeStyle(css: string): string {
  return css.replace(/<\/style/gi, '<\\/style')
}

/**
 * Runs first, before user code. Overrides console methods to forward output
 * to the parent window, and reports uncaught errors the same way.
 */
const BOOTSTRAP = `(function () {
  var FLAG = '${SANDBOX_MESSAGE_FLAG}';
  function format(value) {
    if (typeof value === 'string') return value;
    if (value === undefined) return 'undefined';
    if (typeof value === 'number' && Number.isNaN(value)) return 'NaN';
    if (typeof value === 'number' && !Number.isFinite(value)) return String(value);
    if (typeof value === 'function') return '[Function ' + (value.name || 'anonymous') + ']';
    if (typeof value === 'bigint') return String(value) + 'n';
    if (typeof Node !== 'undefined' && value instanceof Node) {
      return value.nodeType === 1 ? value.outerHTML : String(value.textContent || value);
    }
    try { return JSON.stringify(value); } catch (error) { return String(value); }
  }
  function send(level, args) {
    try {
      var message = { level: level, text: args.map(format).join(' ') };
      message[FLAG] = true;
      parent.postMessage(message, '*');
    } catch (error) { /* the parent may be gone; keep running */ }
  }
  ['log', 'info', 'warn', 'error'].forEach(function (level) {
    var original = console[level].bind(console);
    console[level] = function () {
      send(level, Array.prototype.slice.call(arguments));
      original.apply(null, arguments);
    };
  });
  window.addEventListener('error', function (event) {
    send('error', [event.message]);
  });
  window.addEventListener('unhandledrejection', function (event) {
    send('error', ['Unhandled promise rejection: ' + format(event.reason)]);
  });
})();`

export function composeSandboxDocument(section: PlaygroundSection): string {
  const safeJs = escapeScript(section.js)

  return `<!doctype html>
<html>
<head>
<meta charset="utf-8" />
<style>
${escapeStyle(section.css)}
</style>
</head>
<body>
${section.html}
<script>${BOOTSTRAP}</script>
<script>${safeJs}</script>
</body>
</html>`
}

/** True when a postMessage event came from our sandbox iframe. */
export function isSandboxMessage(
  data: unknown,
  source: MessageEventSource | null,
  iframe: HTMLIFrameElement | null,
): data is SandboxMessage & Record<string, unknown> {
  if (!data || typeof data !== 'object') return false
  const record = data as Record<string, unknown>
  if (record[SANDBOX_MESSAGE_FLAG] !== true) return false
  if (!source || !iframe || source !== iframe.contentWindow) return false
  if (typeof record.text !== 'string' || record.text.length > 10_000) return false
  return record.level === 'log' || record.level === 'info' || record.level === 'warn' || record.level === 'error'
}
