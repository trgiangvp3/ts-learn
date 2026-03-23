import { useCallback, useEffect, useRef } from 'react'

interface ResizeHandleProps {
  onResize: (delta: number) => void
  direction?: 'horizontal' | 'vertical'
}

function ResizeHandle({ onResize, direction = 'horizontal' }: ResizeHandleProps) {
  const isDragging = useRef(false)
  const lastPos = useRef(0)
  const isVertical = direction === 'vertical'

  const handleMouseDown = useCallback((e: React.MouseEvent) => {
    e.preventDefault()
    isDragging.current = true
    lastPos.current = isVertical ? e.clientY : e.clientX
    document.body.style.cursor = isVertical ? 'row-resize' : 'col-resize'
    document.body.style.userSelect = 'none'
  }, [isVertical])

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!isDragging.current) return
      const pos = isVertical ? e.clientY : e.clientX
      const delta = pos - lastPos.current
      lastPos.current = pos
      onResize(delta)
    }

    const handleMouseUp = () => {
      if (isDragging.current) {
        isDragging.current = false
        document.body.style.cursor = ''
        document.body.style.userSelect = ''
      }
    }

    window.addEventListener('mousemove', handleMouseMove)
    window.addEventListener('mouseup', handleMouseUp)
    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('mouseup', handleMouseUp)
    }
  }, [onResize, isVertical])

  if (isVertical) {
    return (
      <div
        onMouseDown={handleMouseDown}
        className="h-1.5 shrink-0 cursor-row-resize bg-gray-700 hover:bg-blue-500 active:bg-blue-400 transition-colors relative group"
      >
        <div className="absolute inset-x-0 -top-1 -bottom-1" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-0.5 w-8 bg-gray-500 group-hover:bg-blue-300 rounded-full transition-colors" />
      </div>
    )
  }

  return (
    <div
      onMouseDown={handleMouseDown}
      className="w-1.5 shrink-0 cursor-col-resize bg-gray-700 hover:bg-blue-500 active:bg-blue-400 transition-colors relative group"
    >
      <div className="absolute inset-y-0 -left-1 -right-1" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-0.5 h-8 bg-gray-500 group-hover:bg-blue-300 rounded-full transition-colors" />
    </div>
  )
}

export default ResizeHandle
