import Editor from '@monaco-editor/react'

interface CodeEditorProps {
  code: string
  onChange: (code: string) => void
  onRun: () => void
  onReset: () => void
  onLoadExercise: () => void
  onShowAnswer: () => void
  isRunning: boolean
}

function CodeEditor({ code, onChange, onRun, onReset, onLoadExercise, onShowAnswer, isRunning }: CodeEditorProps) {
  return (
    <div className="flex flex-col flex-1 min-h-0">
      {/* Toolbar */}
      <div className="flex items-center justify-between px-3 py-2 bg-gray-800 border-b border-gray-700 shrink-0">
        <div className="flex items-center gap-2">
          <span className="text-sm text-gray-400 font-mono">code.ts</span>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={onLoadExercise}
            className="px-3 py-1.5 text-xs bg-blue-700 hover:bg-blue-600 text-blue-100 rounded transition-colors"
          >
            🎯 Làm bài tập
          </button>
          <button
            onClick={onShowAnswer}
            className="px-3 py-1.5 text-xs bg-gray-700 hover:bg-gray-600 text-gray-300 rounded transition-colors"
          >
            📋 Xem đáp án
          </button>
          <button
            onClick={onReset}
            className="px-3 py-1.5 text-xs bg-gray-700 hover:bg-gray-600 text-gray-300 rounded transition-colors"
            title="Xóa trắng editor"
          >
            🔄 Xóa
          </button>
          <button
            onClick={onRun}
            disabled={isRunning}
            className={`px-4 py-1.5 text-xs font-semibold rounded transition-colors ${
              isRunning
                ? 'bg-gray-600 text-gray-400 cursor-not-allowed'
                : 'bg-green-600 hover:bg-green-500 text-white'
            }`}
          >
            {isRunning ? '⏳ Đang chạy...' : '▶ Chạy code'}
          </button>
        </div>
      </div>

      {/* Monaco Editor */}
      <div className="flex-1 min-h-0">
        <Editor
          height="100%"
          defaultLanguage="typescript"
          theme="vs-dark"
          value={code}
          onChange={(value) => onChange(value || '')}
          options={{
            minimap: { enabled: false },
            fontSize: 14,
            lineNumbers: 'on',
            roundedSelection: true,
            scrollBeyondLastLine: false,
            padding: { top: 12, bottom: 12 },
            automaticLayout: true,
            tabSize: 2,
            wordWrap: 'on',
            suggestOnTriggerCharacters: true,
            quickSuggestions: true,
          }}
        />
      </div>
    </div>
  )
}

export default CodeEditor
