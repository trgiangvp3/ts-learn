import type { RunResult } from '../types'

interface OutputPanelProps {
  result: RunResult | null
  isValidated: boolean
  expectedOutput: string
  height: number
}

function OutputPanel({ result, isValidated, expectedOutput, height }: OutputPanelProps) {
  return (
    <div className="flex flex-col shrink-0" style={{ height: `${height}px` }}>
      {/* Output header */}
      <div className="flex items-center justify-between px-3 py-2 bg-gray-800 border-b border-gray-700 shrink-0">
        <div className="flex items-center gap-2">
          <span className="text-sm text-gray-400">📟 Output</span>
          {isValidated && (
            <span className="text-xs bg-green-600/20 text-green-400 px-2 py-0.5 rounded-full font-semibold success-pulse">
              ✅ Chính xác!
            </span>
          )}
        </div>
        {expectedOutput && (
          <span className="text-xs text-gray-500">
            Kết quả mong đợi: <code className="text-gray-400">{expectedOutput.length > 50 ? expectedOutput.substring(0, 50) + '...' : expectedOutput}</code>
          </span>
        )}
      </div>

      {/* Output content */}
      <div className="flex-1 overflow-y-auto p-3 bg-gray-900 font-mono text-sm">
        {!result ? (
          <p className="text-gray-500 italic">Nhấn "Chạy code" để xem kết quả...</p>
        ) : (
          <div className="animate-fade-in">
            {result.output && (
              <pre className="text-green-300 whitespace-pre-wrap mb-2">{result.output}</pre>
            )}
            {result.error && (
              <pre className="text-red-400 whitespace-pre-wrap">{result.error}</pre>
            )}
            {result.success && !result.output && !result.error && (
              <p className="text-gray-500 italic">Code chạy thành công nhưng không có output. Hãy dùng console.log() để in kết quả.</p>
            )}
            {isValidated && (
              <div className="mt-3 p-3 bg-green-900/20 border border-green-700/30 rounded-lg text-green-300">
                🎉 Tuyệt vời! Bạn đã hoàn thành bài này. Hãy chuyển sang bài tiếp theo!
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}

export default OutputPanel
