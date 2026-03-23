const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json({ limit: '1mb' }));

// Serve static frontend files (production)
const clientDist = path.join(__dirname, 'client', 'dist');
if (fs.existsSync(clientDist)) {
  app.use(express.static(clientDist));
}

// Load a lesson from a folder
function loadLesson(lessonDir) {
  const metaPath = path.join(lessonDir, 'meta.json');
  if (!fs.existsSync(metaPath)) return null;

  const meta = JSON.parse(fs.readFileSync(metaPath, 'utf-8'));

  const readFile = (name) => {
    const p = path.join(lessonDir, name);
    return fs.existsSync(p) ? fs.readFileSync(p, 'utf-8') : '';
  };

  return {
    id: meta.id,
    title: meta.title,
    overview: readFile('overview.html'),
    theory: readFile('theory.html'),
    example: readFile('example.ts'),
    exercise: meta.exercise || '',
    starterCode: readFile('starter.ts'),
    solution: readFile('solution.ts'),
    hint: meta.hint || '',
    expectedOutput: meta.expectedOutput || '',
    playwrightNote: readFile('playwright-note.md'),
  };
}

// API: Get all lessons
app.get('/api/lessons', (req, res) => {
  const lessonsDir = path.join(__dirname, 'lessons');
  const dirs = fs.readdirSync(lessonsDir, { withFileTypes: true })
    .filter(d => d.isDirectory())
    .map(d => d.name)
    .sort();

  const lessons = dirs
    .map(d => loadLesson(path.join(lessonsDir, d)))
    .filter(Boolean);

  lessons.sort((a, b) => a.id - b.id);
  res.json(lessons);
});

// API: Get single lesson
app.get('/api/lessons/:id', (req, res) => {
  const lessonsDir = path.join(__dirname, 'lessons');
  const dirs = fs.readdirSync(lessonsDir, { withFileTypes: true })
    .filter(d => d.isDirectory());

  for (const d of dirs) {
    const lesson = loadLesson(path.join(lessonsDir, d.name));
    if (lesson && lesson.id === parseInt(req.params.id)) {
      return res.json(lesson);
    }
  }

  res.status(404).json({ error: 'Lesson not found' });
});

// Common TypeScript/runtime error explanations in Vietnamese
const errorExplanations = [
  { pattern: /Cannot find name '(\w+)'/g, explain: (m, name) => `👉 Biến '${name}' chưa được khai báo. Hãy dùng let hoặc const để khai báo trước khi sử dụng.` },
  { pattern: /Property '(\w+)' does not exist/g, explain: (m, prop) => `👉 Thuộc tính '${prop}' không tồn tại trên object này.` },
  { pattern: /Type '(\w+)' is not assignable to type '(\w+)'/g, explain: (m, t1, t2) => `👉 Không thể gán kiểu '${t1}' cho kiểu '${t2}'. Kiểm tra lại kiểu dữ liệu.` },
  { pattern: /Unexpected token/g, explain: () => `👉 Lỗi cú pháp — kiểm tra lại dấu ngoặc, dấu chấm phẩy, hoặc dấu phẩy.` },
  { pattern: /is not a function/g, explain: () => `👉 Bạn đang gọi một thứ không phải là hàm. Kiểm tra lại tên hàm.` },
  { pattern: /Cannot read properties of (undefined|null)/g, explain: (m, val) => `👉 Đang cố đọc thuộc tính của ${val}. Biến chưa được gán giá trị.` },
  { pattern: /SyntaxError/g, explain: () => `👉 Lỗi cú pháp — kiểm tra lại code, có thể thiếu dấu ngoặc hoặc viết sai cú pháp.` },
];

function addVietnameseExplanation(errorText) {
  let result = errorText;
  for (const { pattern, explain } of errorExplanations) {
    pattern.lastIndex = 0;
    const match = pattern.exec(errorText);
    if (match) {
      result += '\n' + explain(...match);
    }
  }
  return result;
}

// API: Run TypeScript code
app.post('/api/run', (req, res) => {
  const { code } = req.body;

  if (!code || typeof code !== 'string') {
    return res.status(400).json({ error: 'No code provided' });
  }

  // Security: basic checks
  const forbidden = ['require(', 'child_process', 'fs.', 'process.exit', 'eval(', 'execSync', 'exec(', 'spawn('];
  for (const f of forbidden) {
    if (code.includes(f)) {
      return res.json({
        output: '',
        error: `⚠️ Không được phép sử dụng "${f}" vì lý do bảo mật.`,
        success: false
      });
    }
  }

  // Write code to temp file and run with tsx
  const tmpDir = path.join(__dirname, 'tmp');
  if (!fs.existsSync(tmpDir)) {
    fs.mkdirSync(tmpDir, { recursive: true });
  }

  const tmpFile = path.join(tmpDir, `run_${Date.now()}.ts`);

  try {
    fs.writeFileSync(tmpFile, code, 'utf-8');

    const tsxPath = path.join(__dirname, 'node_modules', '.bin', 'tsx');
    const output = execSync(`"${tsxPath}" "${tmpFile}"`, {
      timeout: 10000,
      encoding: 'utf-8',
      stdio: ['pipe', 'pipe', 'pipe'],
      cwd: __dirname
    });

    res.json({
      output: output.trim(),
      error: '',
      success: true
    });
  } catch (err) {
    const stderr = err.stderr ? err.stderr.toString() : err.message;
    // Clean up error message - remove file paths
    let cleanError = stderr
      .replace(new RegExp(tmpFile.replace(/\\/g, '\\\\'), 'g'), 'code.ts')
      .replace(new RegExp(tmpFile.replace(/\\/g, '/'), 'g'), 'code.ts')
      .replace(/file:\/\/\/.*?run_\d+\.ts/g, 'code.ts');

    cleanError = addVietnameseExplanation(cleanError);

    res.json({
      output: err.stdout ? err.stdout.toString().trim() : '',
      error: cleanError.trim(),
      success: false
    });
  } finally {
    // Clean up temp file
    try { fs.unlinkSync(tmpFile); } catch {}
  }
});

// SPA fallback for production
if (fs.existsSync(clientDist)) {
  app.get('*', (req, res) => {
    res.sendFile(path.join(clientDist, 'index.html'));
  });
}

app.listen(PORT, () => {
  console.log(`🚀 Server đang chạy tại http://localhost:${PORT}`);
  console.log(`📁 Lessons directory: ${path.join(__dirname, 'lessons')}`);
});
