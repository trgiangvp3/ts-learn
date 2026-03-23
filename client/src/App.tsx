import { useState, useEffect, useCallback, useRef } from 'react'
import Sidebar from './components/Sidebar'
import TheoryPanel from './components/TheoryPanel'
import type { TheoryPanelHandle } from './components/TheoryPanel'
import CodeEditor from './components/CodeEditor'
import OutputPanel from './components/OutputPanel'
import ResizeHandle from './components/ResizeHandle'
import ChallengeDialog from './components/ChallengeDialog'
import type { Lesson, RunResult } from './types'

const THEORY_MIN_WIDTH = 280
const THEORY_MAX_WIDTH = 800
const SIDEBAR_STRIP_WIDTH = 40
const RESIZE_HANDLE_WIDTH = 6
const OUTPUT_MIN_HEIGHT = 80
const HEADER_HEIGHT = 44

function calcDefaultTheoryWidth(): number {
  const available = window.innerWidth - SIDEBAR_STRIP_WIDTH - RESIZE_HANDLE_WIDTH
  return Math.min(THEORY_MAX_WIDTH, Math.max(THEORY_MIN_WIDTH, Math.round(available * 2 / 5)))
}

function calcOutputDefaultHeight(): number {
  return Math.round((window.innerHeight - HEADER_HEIGHT) * 2 / 5)
}

function calcOutputMaxHeight(): number {
  return Math.round((window.innerHeight - HEADER_HEIGHT) * 2 / 3)
}

function App() {
  const [lessons, setLessons] = useState<Lesson[]>([])
  const [currentLessonId, setCurrentLessonId] = useState<number>(1)
  const [code, setCode] = useState<string>('')
  const [runResult, setRunResult] = useState<RunResult | null>(null)
  const [isRunning, setIsRunning] = useState(false)
  const [completedLessons, setCompletedLessons] = useState<Set<number>>(new Set())
  const [showHint, setShowHint] = useState(false)
  const [showAnswer, setShowAnswer] = useState(false)
  const [isValidated, setIsValidated] = useState(false)
  const [challengeFor, setChallengeFor] = useState<'hint' | 'answer' | null>(null)
  const [theoryWidth, setTheoryWidth] = useState(() => calcDefaultTheoryWidth())
  const [outputHeight, setOutputHeight] = useState(() => calcOutputDefaultHeight())
  const theoryRef = useRef<TheoryPanelHandle>(null)

  const currentLesson = lessons.find(l => l.id === currentLessonId)

  // Load lessons from API
  useEffect(() => {
    fetch('/api/lessons')
      .then(res => res.json())
      .then((data: Lesson[]) => {
        setLessons(data)
        const saved = localStorage.getItem('ts-learning-progress')
        if (saved) {
          const progress = JSON.parse(saved)
          setCompletedLessons(new Set(progress.completed || []))
          if (progress.currentLesson) {
            setCurrentLessonId(progress.currentLesson)
          }
        }
        const layout = localStorage.getItem('ts-layout')
        if (layout) {
          const l = JSON.parse(layout)
          if (l.theoryWidth) setTheoryWidth(l.theoryWidth)
          if (l.outputHeight) setOutputHeight(l.outputHeight)
        }
      })
      .catch(err => console.error('Failed to load lessons:', err))
  }, [])

  // Load saved code for current lesson
  useEffect(() => {
    if (!currentLesson) return
    const savedCode = localStorage.getItem(`ts-code-${currentLessonId}`)
    if (savedCode) {
      setCode(savedCode)
    } else {
      setCode('')
    }
    setRunResult(null)
    setShowHint(false)
    setShowAnswer(false)
    setIsValidated(false)
  }, [currentLessonId, currentLesson])

  // Save progress
  useEffect(() => {
    localStorage.setItem('ts-learning-progress', JSON.stringify({
      completed: Array.from(completedLessons),
      currentLesson: currentLessonId,
    }))
  }, [completedLessons, currentLessonId])

  // Save code
  useEffect(() => {
    if (code) {
      localStorage.setItem(`ts-code-${currentLessonId}`, code)
    }
  }, [code, currentLessonId])

  // Save layout
  useEffect(() => {
    localStorage.setItem('ts-layout', JSON.stringify({
      theoryWidth,
      outputHeight,
    }))
  }, [theoryWidth, outputHeight])

  const handleTheoryResize = useCallback((delta: number) => {
    setTheoryWidth(prev => Math.min(THEORY_MAX_WIDTH, Math.max(THEORY_MIN_WIDTH, prev + delta)))
  }, [])

  const handleOutputResize = useCallback((delta: number) => {
    // delta negative = drag up = output taller
    const maxH = calcOutputMaxHeight()
    setOutputHeight(prev => Math.min(maxH, Math.max(OUTPUT_MIN_HEIGHT, prev - delta)))
  }, [])

  const runCode = useCallback(async (codeToRun: string, validate: boolean) => {
    setIsRunning(true)
    setIsValidated(false)
    try {
      const res = await fetch('/api/run', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ code: codeToRun }),
      })
      const result: RunResult = await res.json()
      setRunResult(result)

      if (validate && result.success && currentLesson?.expectedOutput) {
        const actual = result.output.trim()
        const expected = currentLesson.expectedOutput.trim()
        if (actual === expected) {
          setIsValidated(true)
          setCompletedLessons(prev => new Set([...prev, currentLessonId]))
        }
      }
    } catch {
      setRunResult({
        output: '',
        error: '❌ Không thể kết nối đến server. Hãy chắc chắn server đang chạy (node server.js)',
        success: false,
      })
    } finally {
      setIsRunning(false)
    }
  }, [currentLesson, currentLessonId])

  const handleRun = useCallback(() => {
    runCode(code, true)
  }, [code, runCode])

  const handleRunExample = useCallback((exampleCode: string) => {
    setCode(exampleCode)
    // Small delay to let editor update before running
    setTimeout(() => runCode(exampleCode, false), 100)
  }, [runCode])

  const handleReset = useCallback(() => {
    setCode('')
    localStorage.removeItem(`ts-code-${currentLessonId}`)
    setRunResult(null)
    setIsValidated(false)
  }, [currentLessonId])

  const handleLoadExercise = useCallback(() => {
    if (currentLesson) {
      setCode(currentLesson.starterCode)
      setRunResult(null)
      setIsValidated(false)
    }
  }, [currentLesson])

  // Challenge-gated actions
  const handleRequestHint = useCallback(() => {
    if (showHint) {
      setShowHint(false) // toggle off without challenge
    } else {
      setChallengeFor('hint')
    }
  }, [showHint])

  const handleRequestAnswer = useCallback(() => {
    setChallengeFor('answer')
  }, [])

  const handleChallengeConfirm = useCallback(() => {
    if (challengeFor === 'hint') {
      setShowHint(true)
    } else if (challengeFor === 'answer' && currentLesson) {
      setCode(currentLesson.solution || currentLesson.example)
      setShowAnswer(true)
    }
    setChallengeFor(null)
  }, [challengeFor, currentLesson])

  const handleChallengeCancel = useCallback(() => {
    setChallengeFor(null)
  }, [])

  const handleSelectLesson = useCallback((id: number) => {
    setCurrentLessonId(id)
  }, [])

  const handleScrollToSection = useCallback((sectionId: string) => {
    theoryRef.current?.scrollToSection(sectionId)
  }, [])

  if (lessons.length === 0) {
    return (
      <div className="flex items-center justify-center h-screen bg-gray-900">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto mb-4"></div>
          <p className="text-gray-400 text-lg">Đang tải bài học...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="h-screen flex flex-col bg-gray-900 text-white overflow-hidden">
      {/* Header */}
      <header className="bg-gray-800 border-b border-gray-700 px-4 py-2 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-3">
          <span className="text-2xl">📘</span>
          <h1 className="text-lg font-bold text-blue-400">Học TypeScript</h1>
          <span className="text-sm text-gray-400">— Playground Tương Tác</span>
        </div>
        <div className="text-sm text-gray-400">
          Hoàn thành: {completedLessons.size}/{lessons.length} bài
        </div>
      </header>

      {/* Main content */}
      <div className="flex flex-1 overflow-hidden">
        <Sidebar
          lessons={lessons}
          currentLessonId={currentLessonId}
          completedLessons={completedLessons}
          onSelectLesson={handleSelectLesson}
          onScrollToSection={handleScrollToSection}
        />

        <TheoryPanel
          ref={theoryRef}
          lesson={currentLesson!}
          showHint={showHint}
          showAnswer={showAnswer}
          onToggleHint={handleRequestHint}
          onRunExample={handleRunExample}
          width={theoryWidth}
        />

        <ResizeHandle onResize={handleTheoryResize} />

        {/* Right side: Editor + resizable Output */}
        <div className="flex flex-col flex-1" style={{ minWidth: '300px' }}>
          <CodeEditor
            code={code}
            onChange={setCode}
            onRun={handleRun}
            onReset={handleReset}
            onLoadExercise={handleLoadExercise}
            onShowAnswer={handleRequestAnswer}
            isRunning={isRunning}
          />
          <ResizeHandle direction="vertical" onResize={handleOutputResize} />
          <OutputPanel
            result={runResult}
            isValidated={isValidated}
            expectedOutput={currentLesson?.expectedOutput || ''}
            height={outputHeight}
          />
        </div>
      </div>

      {/* Challenge dialog for hint/answer */}
      <ChallengeDialog
        open={challengeFor !== null}
        title={challengeFor === 'hint' ? 'Xem gợi ý' : 'Xem đáp án'}
        lessonId={currentLessonId}
        onConfirm={handleChallengeConfirm}
        onCancel={handleChallengeCancel}
      />
    </div>
  )
}

export default App
