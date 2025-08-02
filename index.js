// Universal shortcut (works in browsers + Node.js)
const clog = console.log.bind(console);

// Optional: Add other console shortcuts
const cwarn = console.warn.bind(console);
const cerror = console.error.bind(console);

// Export for ES Modules (import/export)
export { clog, cwarn, cerror };

// Attach to globalThis for direct usage (no import needed)
if (typeof globalThis.clog === 'undefined') {
  globalThis.clog = clog;
  globalThis.cwarn = cwarn;
  globalThis.cerror = cerror;
}