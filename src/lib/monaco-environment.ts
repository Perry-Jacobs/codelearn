import EditorWorker from 'monaco-editor/editor/editor.worker?worker'

// Language services (hovers, completion, validation) are not registered in
// MonacoCodeEditor — the editors are write-and-preview sandboxes with all
// suggestion features disabled. That keeps html/css language workers out of
// the build entirely; any unexpected worker request falls back to the core
// editor worker, which covers the remaining main-thread features.
const monacoEnvironment = {
  globalAPI: import.meta.env.DEV,
  getWorker() {
    return new EditorWorker()
  },
}

;(self as typeof self & { MonacoEnvironment: typeof monacoEnvironment }).MonacoEnvironment =
  monacoEnvironment
