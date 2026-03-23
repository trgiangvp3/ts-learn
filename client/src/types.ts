export interface Lesson {
  id: number
  title: string
  overview: string
  theory: string
  example: string
  exercise: string
  starterCode: string
  solution: string
  hint: string
  expectedOutput: string
  playwrightNote: string
}

export interface TocItem {
  id: string
  text: string
}

export interface RunResult {
  output: string
  error: string
  success: boolean
}
