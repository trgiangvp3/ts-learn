import { useMemo, useState, useRef } from 'react'
import type { Lesson, TocItem } from '../types'
import { extractToc } from '../utils'

interface SidebarProps {
  lessons: Lesson[]
  currentLessonId: number
  completedLessons: Set<number>
  onSelectLesson: (id: number) => void
  onScrollToSection: (sectionId: string) => void
}

function Sidebar({
  lessons, currentLessonId, completedLessons,
  onSelectLesson, onScrollToSection,
}: SidebarProps) {
  const [detailOpen, setDetailOpen] = useState(true)
  const [hovered, setHovered] = useState(false)
  const leaveTimer = useRef<ReturnType<typeof setTimeout> | null>(null)

  const currentLesson = lessons.find(l => l.id === currentLessonId)
  const currentToc = useMemo<TocItem[]>(
    () => currentLesson ? extractToc(currentLesson.theory) : [],
    [currentLesson]
  )

  const handleMouseEnter = () => {
    if (leaveTimer.current) clearTimeout(leaveTimer.current)
    setHovered(true)
  }

  const handleMouseLeave = () => {
    leaveTimer.current = setTimeout(() => setHovered(false), 300)
  }

  return (
    <div
      className="shrink-0 relative"
      style={{ width: '40px' }}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {/* Collapsed strip — always visible */}
      <div className="w-10 h-full bg-gray-800 border-r border-gray-700 flex flex-col">
        <div className="p-2 border-b border-gray-700">
          <span className="text-gray-500 text-xs block text-center">📘</span>
        </div>
        <nav className="flex-1 py-1 overflow-y-auto">
          {lessons.map(lesson => {
            const isActive = lesson.id === currentLessonId
            const isCompleted = completedLessons.has(lesson.id)
            return (
              <button
                key={lesson.id}
                onClick={() => onSelectLesson(lesson.id)}
                className={`w-full p-1.5 text-xs text-center transition-colors ${
                  isActive
                    ? 'bg-blue-600/20 text-blue-400'
                    : isCompleted
                      ? 'text-green-400'
                      : 'text-gray-500 hover:bg-gray-700/50 hover:text-white'
                }`}
                title={`Bài ${String(lesson.id).padStart(2, '0')} — ${lesson.title}`}
              >
                {isCompleted ? '✅' : String(lesson.id).padStart(2, '0')}
              </button>
            )
          })}
        </nav>
      </div>

      {/* Expanded overlay — slides out on hover */}
      <div
        className={`absolute top-0 left-0 h-full bg-gray-800 border-r border-gray-700 flex flex-col z-50 shadow-2xl shadow-black/50 transition-all duration-200 ease-out overflow-hidden ${
          hovered ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
        style={{ width: hovered ? '480px' : '40px' }}
      >
        <div className="p-3 border-b border-gray-700 flex items-center gap-2">
          <span>📘</span>
          <h2 className="text-sm font-semibold text-gray-300 uppercase tracking-wider whitespace-nowrap">
            Danh sách bài học
          </h2>
        </div>
        <nav className="flex-1 py-1 overflow-y-auto">
          {lessons.map(lesson => {
            const isActive = lesson.id === currentLessonId
            const isCompleted = completedLessons.has(lesson.id)

            return (
              <div key={lesson.id}>
                {/* Level 1: Lesson title */}
                <button
                  onClick={() => onSelectLesson(lesson.id)}
                  className={`w-full text-left px-3 py-2 flex items-center gap-2 transition-colors text-sm whitespace-nowrap ${
                    isActive
                      ? 'bg-blue-600/15 text-blue-400'
                      : 'text-gray-300 hover:bg-gray-700/50 hover:text-white'
                  }`}
                >
                  <span className="shrink-0 w-5 text-center text-xs">
                    {isCompleted ? (
                      <span className="text-green-400">✅</span>
                    ) : isActive ? (
                      <span className="text-blue-400">▼</span>
                    ) : (
                      <span className="text-gray-500">▶</span>
                    )}
                  </span>
                  <span className="truncate font-medium">
                    <span className="text-gray-500 mr-1">Bài {String(lesson.id).padStart(2, '0')}</span>
                    <span className="text-gray-600 mr-1">—</span>
                    {lesson.title}
                  </span>
                </button>

                {/* Level 2: Sections (only for active lesson) */}
                {isActive && (
                  <div className="ml-5 border-l border-gray-600/40">
                    <TreeLeaf icon="📖" label="Tổng quan" onClick={() => onScrollToSection('overview')} />

                    <TreeBranch
                      icon="📚"
                      label="Chi tiết"
                      open={detailOpen}
                      onToggle={() => setDetailOpen(v => !v)}
                    >
                      {currentToc.map(item => (
                        <TreeLeaf
                          key={item.id}
                          icon="•"
                          label={item.text}
                          onClick={() => onScrollToSection(item.id)}
                          indent
                        />
                      ))}
                    </TreeBranch>

                    <TreeLeaf icon="💡" label="Ví dụ mẫu" onClick={() => onScrollToSection('example')} />
                    <TreeLeaf icon="🎯" label="Bài tập" onClick={() => onScrollToSection('exercise')} />
                    <TreeLeaf icon="💬" label="Gợi ý" onClick={() => onScrollToSection('hint')} />
                    {lesson.playwrightNote && (
                      <TreeLeaf icon="🎭" label="Playwright" onClick={() => onScrollToSection('playwright')} />
                    )}
                  </div>
                )}
              </div>
            )
          })}
        </nav>
        <div className="p-3 border-t border-gray-700 text-xs text-gray-500 whitespace-nowrap">
          Tiến độ được lưu tự động
        </div>
      </div>
    </div>
  )
}

function TreeLeaf({ icon, label, onClick, indent }: {
  icon: string; label: string; onClick: () => void; indent?: boolean
}) {
  return (
    <button
      onClick={onClick}
      className={`w-full text-left pr-2 py-1.5 flex items-center gap-1.5 text-xs text-gray-400 hover:text-blue-300 hover:bg-gray-700/30 transition-colors whitespace-nowrap ${
        indent ? 'pl-6' : 'pl-3'
      }`}
    >
      <span className="shrink-0 w-4 text-center">{icon}</span>
      <span className="truncate">{label}</span>
    </button>
  )
}

function TreeBranch({ icon, label, open, onToggle, children }: {
  icon: string; label: string; open: boolean; onToggle: () => void
  children: React.ReactNode
}) {
  return (
    <div>
      <button
        onClick={onToggle}
        className="w-full text-left pl-3 pr-2 py-1.5 flex items-center gap-1.5 text-xs text-gray-400 hover:text-blue-300 hover:bg-gray-700/30 transition-colors whitespace-nowrap"
      >
        <span className="shrink-0 w-4 text-center text-[10px]">{open ? '▼' : '▶'}</span>
        <span className="shrink-0 w-4 text-center">{icon}</span>
        <span className="truncate">{label}</span>
      </button>
      {open && (
        <div className="border-l border-gray-600/30 ml-5">
          {children}
        </div>
      )}
    </div>
  )
}

export default Sidebar
