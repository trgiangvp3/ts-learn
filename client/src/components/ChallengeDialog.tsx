import { useState, useEffect, useCallback, useRef } from 'react'

interface ChallengeDialogProps {
  open: boolean
  title: string
  lessonId: number
  onConfirm: () => void
  onCancel: () => void
}

type Challenge = {
  question: string
  code?: string
  answer: string
  hint?: string
}

// Questions grouped by max lesson id (student has completed lessons up to this id)
// A student on lesson N can see questions from levels <= N
const questionsByLevel: { maxLesson: number; questions: Challenge[] }[] = [
  {
    maxLesson: 1, // Biến và kiểu dữ liệu
    questions: [
      { question: 'Từ khóa nào dùng để khai báo biến CÓ THỂ thay đổi giá trị?', answer: 'let', hint: 'Không phải const' },
      { question: 'Từ khóa nào dùng để khai báo biến KHÔNG thể thay đổi?', answer: 'const', hint: 'Không phải let' },
      { question: 'Kiểu dữ liệu nào chỉ có giá trị true hoặc false?', answer: 'boolean' },
      { question: 'Kiểu dữ liệu nào dùng để lưu văn bản?', answer: 'string' },
      { question: 'Kiểu dữ liệu nào dùng để lưu số?', answer: 'number' },
      { question: '"Hello" thuộc kiểu dữ liệu gì?', answer: 'string' },
      { question: '42 thuộc kiểu dữ liệu gì?', answer: 'number' },
      { question: 'true thuộc kiểu dữ liệu gì?', answer: 'boolean' },
    ],
  },
  {
    maxLesson: 2, // Phép tính và toán tử
    questions: [
      { question: 'Kết quả của phép tính?', code: 'console.log(10 + 5);', answer: '15' },
      { question: 'Kết quả của phép tính?', code: 'console.log(10 % 3);', answer: '1', hint: '% là phép chia lấy dư' },
      { question: 'Kết quả của phép tính?', code: 'console.log(2 * 6);', answer: '12' },
      { question: 'Kết quả của phép tính?', code: 'console.log(20 - 7);', answer: '13' },
      { question: 'Kết quả của phép tính?', code: 'console.log(15 / 3);', answer: '5' },
      { question: 'Kết quả của phép tính?', code: 'let x = 5;\nx += 3;\nconsole.log(x);', answer: '8' },
      { question: '10 % 2 bằng bao nhiêu? (% là chia lấy dư)', answer: '0' },
    ],
  },
  {
    maxLesson: 3, // console.log + template string
    questions: [
      { question: 'Kết quả in ra là gì?', code: 'const x = "Xin";\nconsole.log(`${x} chào`);', answer: 'Xin chào' },
      { question: 'Ký tự nào bao quanh template string?', answer: '`', hint: 'Không phải " hay \'' },
      { question: 'Cú pháp nào để chèn biến vào template string?', answer: '${}', hint: 'Dấu dollar + ngoặc nhọn' },
      { question: 'Kết quả in ra là gì?', code: 'const a = 3;\nconsole.log(`a = ${a}`);', answer: 'a = 3' },
    ],
  },
  {
    maxLesson: 4, // if/else
    questions: [
      { question: 'Kết quả in ra là gì?', code: 'const x = 10;\nconsole.log(x > 5 ? "lớn" : "nhỏ");', answer: 'lớn' },
      { question: 'Kết quả in ra là gì?', code: 'console.log(5 === 5);', answer: 'true' },
      { question: 'Kết quả in ra là gì?', code: 'console.log(3 !== 3);', answer: 'false' },
      { question: 'Kết quả in ra là gì?', code: 'console.log(true && false);', answer: 'false' },
      { question: 'Kết quả in ra là gì?', code: 'console.log(true || false);', answer: 'true' },
    ],
  },
  {
    maxLesson: 5, // Mảng và vòng lặp
    questions: [
      { question: 'Kết quả in ra là gì?', code: 'const arr = [10, 20, 30];\nconsole.log(arr[1]);', answer: '20' },
      { question: 'Kết quả in ra là gì?', code: 'const arr = [1, 2, 3];\nconsole.log(arr.length);', answer: '3' },
      { question: 'Kết quả in ra là gì?', code: 'const arr = [1, 2, 3];\narr.push(4);\nconsole.log(arr.length);', answer: '4' },
      { question: 'Phần tử đầu tiên của mảng có chỉ số (index) bằng bao nhiêu?', answer: '0' },
      { question: 'Kết quả in ra là gì?', code: 'console.log([5, 10, 15].includes(10));', answer: 'true' },
    ],
  },
  {
    maxLesson: 6, // Object
    questions: [
      { question: 'Kết quả in ra là gì?', code: 'const p = { name: "An", age: 25 };\nconsole.log(p.name);', answer: 'An' },
      { question: 'Kết quả in ra là gì?', code: 'const p = { x: 10, y: 20 };\nconsole.log(p.x + p.y);', answer: '30' },
      { question: 'Dấu gì ngăn cách key và value trong object?', answer: ':', hint: 'Dấu hai chấm' },
    ],
  },
  {
    maxLesson: 7, // Function
    questions: [
      { question: 'Kết quả in ra là gì?', code: 'function add(a: number, b: number) {\n  return a + b;\n}\nconsole.log(add(3, 7));', answer: '10' },
      { question: 'Từ khóa nào dùng để trả về giá trị từ hàm?', answer: 'return' },
      { question: 'Từ khóa nào dùng để khai báo hàm?', answer: 'function' },
    ],
  },
  {
    maxLesson: 8, // Arrow Function
    questions: [
      { question: 'Kết quả in ra là gì?', code: 'const double = (n: number) => n * 2;\nconsole.log(double(5));', answer: '10' },
      { question: 'Ký hiệu nào là "mũi tên" trong arrow function?', answer: '=>' },
      { question: 'Kết quả in ra là gì?', code: 'const greet = () => "Xin chào";\nconsole.log(greet());', answer: 'Xin chào' },
    ],
  },
  {
    maxLesson: 9, // Destructuring
    questions: [
      { question: 'Kết quả in ra là gì?', code: 'const { name } = { name: "An", age: 25 };\nconsole.log(name);', answer: 'An' },
      { question: 'Kết quả in ra là gì?', code: 'const [a, b] = [10, 20];\nconsole.log(a + b);', answer: '30' },
    ],
  },
  {
    maxLesson: 10, // async/await
    questions: [
      { question: 'Từ khóa nào đặt trước function để đánh dấu bất đồng bộ?', answer: 'async' },
      { question: 'Từ khóa nào dùng để chờ Promise hoàn thành?', answer: 'await', hint: 'Đi kèm với async' },
    ],
  },
  {
    maxLesson: 11, // try/catch
    questions: [
      { question: 'Khối nào dùng để bắt lỗi?', answer: 'catch', hint: 'Đi sau try' },
      { question: 'Từ khóa nào dùng để ném ra lỗi?', answer: 'throw' },
    ],
  },
  {
    maxLesson: 13, // import/export + mini project
    questions: [
      { question: 'Từ khóa nào dùng để nhập module?', answer: 'import' },
      { question: 'Từ khóa nào dùng để xuất module?', answer: 'export' },
    ],
  },
]

function getQuestionsForLesson(lessonId: number): Challenge[] {
  const available: Challenge[] = []
  for (const level of questionsByLevel) {
    if (level.maxLesson <= lessonId) {
      available.push(...level.questions)
    }
  }
  // Always have at least lesson 1 questions
  return available.length > 0 ? available : questionsByLevel[0].questions
}

function pickRandom(lessonId: number): Challenge {
  const pool = getQuestionsForLesson(lessonId)
  return pool[Math.floor(Math.random() * pool.length)]
}

function ChallengeDialog({ open, title, lessonId, onConfirm, onCancel }: ChallengeDialogProps) {
  const [challenge, setChallenge] = useState<Challenge>(() => pickRandom(lessonId))
  const [input, setInput] = useState('')
  const [error, setError] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (open) {
      setChallenge(pickRandom(lessonId))
      setInput('')
      setError(false)
      setTimeout(() => inputRef.current?.focus(), 100)
    }
  }, [open, lessonId])

  const handleSubmit = useCallback(() => {
    const trimmed = input.trim().toLowerCase()
    const expected = challenge.answer.trim().toLowerCase()
    if (trimmed === expected) {
      onConfirm()
    } else {
      setError(true)
      setChallenge(pickRandom(lessonId))
      setInput('')
      setTimeout(() => inputRef.current?.focus(), 50)
    }
  }, [input, challenge, onConfirm, lessonId])

  if (!open) return null

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60" onClick={onCancel}>
      <div
        className="bg-gray-800 border border-gray-600 rounded-xl p-6 w-96 shadow-2xl animate-fade-in"
        onClick={e => e.stopPropagation()}
      >
        <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-1">{title}</h3>
        <p className="text-xs text-gray-500 mb-4">Trả lời câu hỏi để tiếp tục (ôn bài luôn 😄)</p>

        <div className="bg-gray-900 rounded-lg p-4 mb-4">
          <p className="text-sm text-gray-300 mb-2">{challenge.question}</p>
          {challenge.code && (
            <pre className="bg-gray-950 rounded p-3 mt-2 overflow-x-auto">
              <code className="text-sm text-green-300 whitespace-pre" style={{ fontVariantLigatures: 'none', fontFamily: 'Consolas, monospace' }}>
                {challenge.code}
              </code>
            </pre>
          )}
          {challenge.hint && (
            <p className="text-xs text-gray-500 mt-2 italic">Gợi ý: {challenge.hint}</p>
          )}
        </div>

        {error && (
          <p className="text-xs text-red-400 mb-2 text-center">❌ Sai rồi! Thử câu khác nhé.</p>
        )}

        <input
          ref={inputRef}
          type="text"
          value={input}
          onChange={e => { setInput(e.target.value); setError(false) }}
          onKeyDown={e => e.key === 'Enter' && handleSubmit()}
          placeholder="Nhập đáp án..."
          className="w-full bg-gray-900 border border-gray-600 rounded-lg px-3 py-2 text-white text-center text-lg focus:outline-none focus:border-blue-500 mb-4"
          style={{ fontVariantLigatures: 'none', fontFamily: 'Consolas, monospace' }}
        />

        <div className="flex gap-2">
          <button
            onClick={onCancel}
            className="flex-1 px-3 py-2 text-sm bg-gray-700 hover:bg-gray-600 text-gray-300 rounded-lg transition-colors"
          >
            Thôi, tự làm tiếp
          </button>
          <button
            onClick={handleSubmit}
            disabled={!input.trim()}
            className={`flex-1 px-3 py-2 text-sm rounded-lg transition-colors font-semibold ${
              input.trim()
                ? 'bg-blue-600 hover:bg-blue-500 text-white'
                : 'bg-gray-700 text-gray-500 cursor-not-allowed'
            }`}
          >
            Xác nhận
          </button>
        </div>
      </div>
    </div>
  )
}

export default ChallengeDialog
