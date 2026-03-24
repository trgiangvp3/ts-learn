import { useRef, useCallback, useImperativeHandle, forwardRef, useMemo, useEffect } from 'react'
import { EditorView, keymap } from '@codemirror/view'
import { EditorState } from '@codemirror/state'
import { javascript } from '@codemirror/lang-javascript'
import { oneDark } from '@codemirror/theme-one-dark'
import { basicSetup } from 'codemirror'
import type { Lesson, RunResult } from '../types'
import { processTheoryHtml } from '../utils'

const SUCCESS_BADGES = [
  '🎉 Tuyệt vời!', '⭐ Giỏi lắm!', '🔥 Xuất sắc!',
  '💪 Chính xác!', '🚀 Quá đỉnh!', '✨ Hoàn hảo!',
]

interface TheoryPanelProps {
  lesson: Lesson
  showHint: boolean
  showAnswer: boolean
  onToggleHint: () => void
  onRunExample: (code: string) => void
  onRunInline: (code: string) => Promise<RunResult>
  onGoToExercise: () => void
}

export interface TheoryPanelHandle {
  scrollToSection: (sectionId: string) => void
}

// --- Shared extensions ---
const readOnlyExtensions = [
  basicSetup,
  javascript({ typescript: true }),
  oneDark,
  EditorView.editable.of(false),
  EditorState.readOnly.of(true),
  EditorView.lineWrapping,
]

const editableExtensions = [
  basicSetup,
  javascript({ typescript: true }),
  oneDark,
  EditorView.lineWrapping,
]

function createCMEditor(container: HTMLElement, code: string, readOnly: boolean): EditorView {
  const view = new EditorView({
    state: EditorState.create({
      doc: code,
      extensions: [
        ...(readOnly ? readOnlyExtensions : editableExtensions),
        // Hide gutter for compact display
        EditorView.theme({
          '&': { fontSize: '13px', ...(readOnly ? {} : { minHeight: '280px', maxHeight: '500px' }) },
          '.cm-gutters': { display: 'none' },
          '.cm-content': { padding: '8px 0' },
          '.cm-scroller': { overflow: 'auto', ...(readOnly ? {} : { minHeight: '280px', maxHeight: '500px' }) },
          '.cm-focused': { outline: 'none' },
        }),
        ...(readOnly ? [] : [
          keymap.of([{
            key: 'Mod-Enter',
            run: () => {
              // Will be handled by parent click handler
              container.dispatchEvent(new CustomEvent('cm-run'))
              return true
            },
          }]),
        ]),
      ],
    }),
    parent: container,
  })
  return view
}

// --- Confetti ---
function createConfetti(container: HTMLElement) {
  const colors = ['#fbbf24', '#4ade80', '#60a5fa', '#f472b6', '#a78bfa', '#fb923c']
  for (let i = 0; i < 15; i++) {
    const p = document.createElement('div')
    p.className = 'confetti-particle'
    p.style.left = `${Math.random() * 100}%`
    p.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)]
    p.style.animationDelay = `${Math.random() * 0.3}s`
    p.style.animationDuration = `${1 + Math.random() * 0.5}s`
    container.appendChild(p)
  }
  setTimeout(() => container.querySelectorAll('.confetti-particle').forEach(el => el.remove()), 2000)
}

// --- Output rendering ---
function renderOutput(container: HTMLElement, result: RunResult, expected?: string | null, expectedContains?: string | null) {
  container.innerHTML = ''
  container.style.display = 'block'

  let isCorrect: boolean | null = null
  if (expected !== undefined) {
    if (!expected && !expectedContains) {
      isCorrect = result.success
    } else if (expectedContains) {
      isCorrect = result.success && result.output.includes(expectedContains)
    } else if (expected) {
      isCorrect = result.success && result.output.trim() === expected.trim()
    }
  }

  const label = document.createElement('span')
  label.className = 'output-label'
  label.textContent = result.error ? 'Lỗi' : 'Output'
  container.appendChild(label)

  if (result.error) {
    container.className = 'code-block__output code-block__output--error'
    const text = document.createElement('span')
    text.textContent = result.error
    container.appendChild(text)
    return false
  }

  if (result.output) {
    const text = document.createElement('span')
    text.textContent = result.output.trim()
    container.appendChild(text)
  }

  if (isCorrect === null) {
    container.className = 'code-block__output code-block__output--success'
    return true
  }

  if (isCorrect) {
    container.className = 'code-block__output code-block__output--success'
    const badge = document.createElement('div')
    badge.className = 'success-badge'
    badge.textContent = SUCCESS_BADGES[Math.floor(Math.random() * SUCCESS_BADGES.length)]
    container.appendChild(badge)
    return true
  }

  container.className = 'code-block__output code-block__output--error'
  if (expected) {
    const hint = document.createElement('div')
    hint.style.marginTop = '0.3rem'
    hint.style.fontSize = '0.75rem'
    hint.innerHTML = `<strong>Kỳ vọng:</strong> ${expected.trim().replace(/\n/g, '<br>')}`
    container.appendChild(hint)
  }
  return false
}

const TheoryPanel = forwardRef<TheoryPanelHandle, TheoryPanelProps>(
  function TheoryPanel({ lesson, showHint, onToggleHint, onRunExample, onRunInline, onGoToExercise }, ref) {
    const scrollRef = useRef<HTMLDivElement>(null)
    const onRunExampleRef = useRef(onRunExample)
    onRunExampleRef.current = onRunExample
    const onRunInlineRef = useRef(onRunInline)
    onRunInlineRef.current = onRunInline
    const cmViewsRef = useRef<EditorView[]>([])

    const processedTheory = useMemo(() => processTheoryHtml(lesson.theory), [lesson.theory])

    // Cleanup CM views on lesson change
    useEffect(() => {
      return () => {
        cmViewsRef.current.forEach(v => v.destroy())
        cmViewsRef.current = []
      }
    }, [lesson.id])

    useEffect(() => {
      if (!scrollRef.current) return

      // --- Read-only example code blocks ---
      scrollRef.current.querySelectorAll('.theory-content pre').forEach((pre) => {
        const codeEl = pre.querySelector('code')
        if (!codeEl) return
        if (pre.closest('.challenge')) return
        if (pre.closest('.code-block')) return

        const code = codeEl.textContent || ''

        const wrapper = document.createElement('div')
        wrapper.className = 'code-block code-block--example'

        const label = document.createElement('div')
        label.className = 'code-block__label'
        label.textContent = 'TypeScript'

        const codeArea = document.createElement('div')
        codeArea.className = 'code-block__code'
        const cmView = createCMEditor(codeArea, code, true)
        cmViewsRef.current.push(cmView)

        const actions = document.createElement('div')
        actions.className = 'code-block__actions'

        const runBtn = document.createElement('button')
        runBtn.className = 'code-block__btn-run'
        runBtn.innerHTML = '▶ Chạy'
        runBtn.addEventListener('click', async () => {
          runBtn.disabled = true
          runBtn.textContent = '⏳...'
          try {
            const result = await onRunInlineRef.current(code)
            renderOutput(outputEl, result)
          } catch {
            outputEl.style.display = 'block'
            outputEl.className = 'code-block__output code-block__output--error'
            outputEl.textContent = 'Lỗi kết nối server'
          }
          runBtn.disabled = false
          runBtn.innerHTML = '▶ Chạy'
        })

        const editorBtn = document.createElement('button')
        editorBtn.className = 'code-block__btn-editor'
        editorBtn.innerHTML = '📋 Mở trong Editor'
        editorBtn.addEventListener('click', () => onRunExampleRef.current(code))

        actions.appendChild(runBtn)
        actions.appendChild(editorBtn)

        const outputEl = document.createElement('div')
        outputEl.className = 'code-block__output'
        outputEl.style.display = 'none'

        wrapper.appendChild(label)
        wrapper.appendChild(codeArea)
        wrapper.appendChild(actions)
        wrapper.appendChild(outputEl)

        pre.parentNode!.replaceChild(wrapper, pre)
      })

      // --- Challenge blocks ---
      scrollRef.current.querySelectorAll('.challenge').forEach((challengeDiv) => {
        const pre = challengeDiv.querySelector('pre')
        const codeEl = pre?.querySelector('code')
        if (!pre || !codeEl) return
        if (challengeDiv.querySelector('.code-block')) return

        const code = codeEl.textContent || ''
        const expected = challengeDiv.getAttribute('data-expected') || ''
        const expectedContains = challengeDiv.getAttribute('data-expected-contains') || ''

        const wrapper = document.createElement('div')
        wrapper.className = 'code-block code-block--challenge'

        const label = document.createElement('div')
        label.className = 'code-block__label'
        label.textContent = '✍️ Đến lượt bạn!'

        const confetti = document.createElement('div')
        confetti.className = 'confetti-container'
        confetti.style.position = 'relative'

        const codeArea = document.createElement('div')
        codeArea.className = 'code-block__code'
        const cmView = createCMEditor(codeArea, code, false)
        cmViewsRef.current.push(cmView)

        // Run handler
        const runChallenge = async (btn: HTMLButtonElement) => {
          const currentCode = cmView.state.doc.toString()
          btn.disabled = true
          btn.textContent = '⏳...'
          try {
            const result = await onRunInlineRef.current(currentCode)
            const correct = renderOutput(outputEl, result,
              expected || undefined,
              expectedContains || undefined)
            if (correct) {
              wrapper.classList.add('completed')
              wrapper.classList.remove('failed')
              createConfetti(confetti)
            } else {
              wrapper.classList.add('failed')
              wrapper.classList.remove('completed')
            }
          } catch {
            outputEl.style.display = 'block'
            outputEl.className = 'code-block__output code-block__output--error'
            outputEl.textContent = 'Lỗi kết nối server'
          }
          btn.disabled = false
          btn.innerHTML = '▶ Kiểm tra'
        }

        // Ctrl+Enter to run
        codeArea.addEventListener('cm-run', () => runChallenge(checkBtn))

        const actions = document.createElement('div')
        actions.className = 'code-block__actions'

        const checkBtn = document.createElement('button')
        checkBtn.className = 'code-block__btn-run'
        checkBtn.innerHTML = '▶ Kiểm tra'
        checkBtn.addEventListener('click', () => runChallenge(checkBtn))

        const resetBtn = document.createElement('button')
        resetBtn.className = 'code-block__btn-reset'
        resetBtn.innerHTML = '↺ Reset'
        resetBtn.addEventListener('click', () => {
          cmView.dispatch({
            changes: { from: 0, to: cmView.state.doc.length, insert: code },
          })
          outputEl.style.display = 'none'
          wrapper.classList.remove('completed', 'failed')
        })

        const editorBtn = document.createElement('button')
        editorBtn.className = 'code-block__btn-editor'
        editorBtn.innerHTML = '📋 Mở trong Editor'
        editorBtn.addEventListener('click', () => {
          onRunExampleRef.current(cmView.state.doc.toString())
        })

        actions.appendChild(checkBtn)
        actions.appendChild(resetBtn)
        actions.appendChild(editorBtn)

        const outputEl = document.createElement('div')
        outputEl.className = 'code-block__output'
        outputEl.style.display = 'none'

        wrapper.appendChild(label)
        wrapper.appendChild(confetti)
        wrapper.appendChild(codeArea)
        wrapper.appendChild(actions)
        wrapper.appendChild(outputEl)

        pre.parentNode!.replaceChild(wrapper, pre)
      })
    }, [lesson.id, processedTheory])

    const scrollToSection = useCallback((sectionId: string) => {
      if (!scrollRef.current) return
      const el = scrollRef.current.querySelector(`#${sectionId}`)
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }, [])

    useImperativeHandle(ref, () => ({ scrollToSection }), [scrollToSection])

    return (
      <div className="flex flex-col min-w-0 overflow-hidden border-r border-gray-700"
           style={{ backgroundColor: '#1a1d23', width: '50%' }}>
        <div ref={scrollRef} className="flex-1 overflow-y-auto px-5 py-5">
          <div className="mx-auto space-y-5" style={{ maxWidth: '860px' }}>

          <div>
            <div className="text-xs text-blue-400 font-semibold uppercase tracking-wider mb-1">
              Bài {String(lesson.id).padStart(2, '0')}
            </div>
            <h2 className="text-xl font-bold text-white">{lesson.title}</h2>
          </div>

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

          <section id="detail">
            <h3 className="flex items-center gap-2 text-sm font-semibold text-gray-400 uppercase tracking-wider mb-3">
              <span>📚</span> Chi tiết
            </h3>
            <div
              className="theory-content text-sm"
              dangerouslySetInnerHTML={{ __html: processedTheory }}
            />
          </section>

          <section id="example">
            <h3 className="flex items-center gap-2 text-sm font-semibold text-gray-400 uppercase tracking-wider mb-3">
              <span>💡</span> Ví dụ mẫu
            </h3>
            <pre className="bg-[#1e1e1e] border border-gray-600 rounded-lg p-4 overflow-x-auto">
              <code className="language-typescript text-sm whitespace-pre">{lesson.example}</code>
            </pre>
          </section>

          <section id="exercise">
            <h3 className="flex items-center gap-2 text-sm font-semibold text-gray-400 uppercase tracking-wider mb-3">
              <span>🎯</span> Bài tập tổng hợp
            </h3>
            <div className="bg-gray-800/50 border border-gray-600 rounded-lg p-4 text-sm text-gray-300 whitespace-pre-wrap mb-3">
              {lesson.exercise}
            </div>
            <button
              onClick={onGoToExercise}
              className="px-5 py-2.5 text-sm font-semibold bg-green-600 hover:bg-green-500 text-white rounded-lg transition-colors"
            >
              🎯 Làm bài tập →
            </button>
          </section>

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
      </div>
    )
  }
)

export default TheoryPanel
