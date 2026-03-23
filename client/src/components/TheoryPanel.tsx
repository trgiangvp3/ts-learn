import { useRef, useCallback, useImperativeHandle, forwardRef, useMemo, useEffect } from 'react'
import hljs from 'highlight.js/lib/core'
import typescript from 'highlight.js/lib/languages/typescript'
import 'highlight.js/styles/github-dark.min.css'
import type { Lesson } from '../types'
import { processTheoryHtml } from '../utils'

hljs.registerLanguage('typescript', typescript)
hljs.registerLanguage('ts', typescript)

interface TheoryPanelProps {
  lesson: Lesson
  showHint: boolean
  showAnswer: boolean
  onToggleHint: () => void
  onRunExample: (code: string) => void
  width: number
}

export interface TheoryPanelHandle {
  scrollToSection: (sectionId: string) => void
}

const TheoryPanel = forwardRef<TheoryPanelHandle, TheoryPanelProps>(
  function TheoryPanel({ lesson, showHint, onToggleHint, onRunExample, width }, ref) {
    const scrollRef = useRef<HTMLDivElement>(null)
    const onRunExampleRef = useRef(onRunExample)
    onRunExampleRef.current = onRunExample

    const processedTheory = useMemo(() => processTheoryHtml(lesson.theory), [lesson.theory])

    // Highlight code blocks + inject run buttons into ALL <pre> elements
    useEffect(() => {
      if (!scrollRef.current) return

      scrollRef.current.querySelectorAll('pre').forEach((pre) => {
        const codeEl = pre.querySelector('code')
        if (!codeEl) return

        // Highlight
        codeEl.removeAttribute('data-highlighted')
        hljs.highlightElement(codeEl)

        // Skip if already has a run button
        if (pre.querySelector('.run-code-btn')) return

        // Wrap pre in a relative container for button positioning
        pre.style.position = 'relative'

        // Create run button
        const btn = document.createElement('button')
        btn.className = 'run-code-btn'
        btn.innerHTML = '▶ Chạy'
        btn.title = 'Chạy đoạn code này'
        btn.addEventListener('click', () => {
          // Get raw text content of code block
          const code = codeEl.textContent || ''
          onRunExampleRef.current(code)
        })
        pre.appendChild(btn)
      })
    }, [lesson.id, processedTheory, lesson.example])

    const scrollToSection = useCallback((sectionId: string) => {
      if (!scrollRef.current) return
      const el = scrollRef.current.querySelector(`#${sectionId}`)
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }
    }, [])

    useImperativeHandle(ref, () => ({ scrollToSection }), [scrollToSection])

    return (
      <div className="flex flex-col shrink-0 overflow-hidden"
           style={{ backgroundColor: '#1a1d23', width: `${width}px` }}>
        <div ref={scrollRef} className="flex-1 overflow-y-auto p-5 space-y-5">
          {/* Title */}
          <div>
            <div className="text-xs text-blue-400 font-semibold uppercase tracking-wider mb-1">
              Bài {String(lesson.id).padStart(2, '0')}
            </div>
            <h2 className="text-xl font-bold text-white">{lesson.title}</h2>
          </div>

          {/* Overview */}
          {lesson.overview && (
            <section id="overview">
              <h3 className="flex items-center gap-2 text-sm font-semibold text-gray-400 uppercase tracking-wider mb-3">
                <span>📖</span> Tổng quan
              </h3>
              <div
                className="theory-content text-sm bg-blue-900/10 border border-blue-800/30 rounded-lg p-4"
                dangerouslySetInnerHTML={{ __html: lesson.overview }}
              />
            </section>
          )}

          {/* Theory — detailed sections */}
          <section id="detail">
            <h3 className="flex items-center gap-2 text-sm font-semibold text-gray-400 uppercase tracking-wider mb-3">
              <span>📚</span> Chi tiết
            </h3>
            <div
              className="theory-content text-sm"
              dangerouslySetInnerHTML={{ __html: processedTheory }}
            />
          </section>

          {/* Example */}
          <section id="example">
            <h3 className="flex items-center gap-2 text-sm font-semibold text-gray-400 uppercase tracking-wider mb-3">
              <span>💡</span> Ví dụ mẫu
            </h3>
            <pre className="bg-[#0d1117] border border-gray-600 rounded-lg p-4 overflow-x-auto relative">
              <code className="language-typescript text-sm whitespace-pre">{lesson.example}</code>
            </pre>
          </section>

          {/* Exercise */}
          <section id="exercise">
            <h3 className="flex items-center gap-2 text-sm font-semibold text-gray-400 uppercase tracking-wider mb-3">
              <span>🎯</span> Bài tập
            </h3>
            <div className="bg-gray-800/50 border border-gray-600 rounded-lg p-4 text-sm text-gray-300 whitespace-pre-wrap">
              {lesson.exercise}
            </div>
          </section>

          {/* Hint */}
          <section id="hint">
            <button
              onClick={onToggleHint}
              className="flex items-center gap-2 text-sm font-semibold text-yellow-400 hover:text-yellow-300 transition-colors"
            >
              <span>{showHint ? '🔽' : '▶'}</span>
              {showHint ? 'Ẩn gợi ý' : 'Xem gợi ý'}
            </button>
            {showHint && (
              <div className="mt-2 bg-yellow-900/20 border border-yellow-700/30 rounded-lg p-4 text-sm text-yellow-200 animate-fade-in">
                {lesson.hint}
              </div>
            )}
          </section>

          {/* Playwright Note */}
          {lesson.playwrightNote && (
            <section id="playwright">
              <h3 className="flex items-center gap-2 text-sm font-semibold text-gray-400 uppercase tracking-wider mb-3">
                <span>🎭</span> Dùng trong Playwright
              </h3>
              <div className="bg-purple-900/20 border border-purple-700/30 rounded-lg p-4 text-sm text-purple-200 whitespace-pre-wrap">
                {lesson.playwrightNote}
              </div>
            </section>
          )}
        </div>
      </div>
    )
  }
)

export default TheoryPanel
