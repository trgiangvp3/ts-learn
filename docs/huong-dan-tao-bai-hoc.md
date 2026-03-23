# Hướng dẫn tạo bài học mới cho AI

## Tổng quan

App có 2 phần cần cập nhật khi thêm bài học:
1. **Lesson folder** — nội dung bài học (trong `lessons/`)
2. **Challenge questions** — câu hỏi ôn tập khi xem gợi ý/đáp án (trong `client/src/components/ChallengeDialog.tsx`)

---

## Phần 1: Tạo folder bài học

### Bước 1: Xác định vị trí và đánh lại số

Bài học được sắp xếp theo thứ tự folder: `lessons/01/`, `lessons/02/`, ...

- Nếu **chèn giữa**: đổi tên các folder phía sau để tạo chỗ trống, rồi cập nhật `id` trong `meta.json` của từng bài bị dịch chuyển.
- Nếu **thêm cuối**: tạo folder mới với số tiếp theo.

### Bước 2: Tạo folder và 6 files

Mỗi bài học là **1 folder** chứa đúng 7 files:

```
lessons/XX/
├── meta.json           # Metadata + bài tập + gợi ý + expected output
├── overview.html       # Tổng quan ngắn gọn (2 đoạn)
├── theory.html         # Lý thuyết chi tiết (HTML)
├── example.ts          # Code mẫu chạy được (minh họa lý thuyết)
├── starter.ts          # Code khung cho bài tập (có ___ và TODO)
├── solution.ts         # Đáp án bài tập (starter.ts đã điền đúng)
└── playwright-note.md  # Liên hệ Playwright
```

**Lưu ý:** `example.ts` và `solution.ts` là 2 file khác nhau:
- `example.ts` = ví dụ minh họa lý thuyết (hiện ở phần "Ví dụ mẫu")
- `solution.ts` = đáp án bài tập (hiện khi bấm "Xem đáp án")

---

### File 1: `meta.json`

```json
{
  "id": <số thứ tự>,
  "title": "<Tên tiếng Việt> — <Keyword tiếng Anh>",
  "exercise": "<Mô tả bài tập bằng tiếng Việt, dùng \\n để xuống dòng>",
  "hint": "<Gợi ý giải bài tập, tiếng Việt>",
  "expectedOutput": "<Output chính xác khi bài tập được giải đúng, dùng \\n cho xuống dòng>"
}
```

**Quy tắc:**
- `title`: Tiếng Việt trước, keyword tiếng Anh sau. VD: `"Hàm mũi tên — Arrow Function"`
- `expectedOutput`: Phải khớp **chính xác** với output khi chạy starter.ts đã điền đúng
- `exercise`: Mô tả rõ ràng từng bước, đánh số

---

### File 2: `overview.html`

Tổng quan ngắn gọn, 2 đoạn văn HTML:
- Đoạn 1: Bài này học gì, tại sao quan trọng
- Đoạn 2: Liên hệ thực tế hoặc Playwright

```html
<p>Trong bài này, bạn sẽ học cách <strong>khai báo biến</strong> — bước đầu tiên
của mọi chương trình. Bạn sẽ hiểu sự khác nhau giữa <code>let</code> và
<code>const</code>.</p>
<p>Đây là nền tảng quan trọng nhất — mọi chương trình đều bắt đầu từ việc
lưu trữ dữ liệu vào biến.</p>
```

**Quy tắc:**
- Dùng `<p>`, `<strong>`, `<code>`, `<em>` tags
- Ký tự `<` và `>` trong inline `<code>` phải escape: `&lt;`, `&gt;`
- Tiếng Việt có dấu đầy đủ

---

### File 3: `theory.html`

Lý thuyết chi tiết, chia thành nhiều section bằng `<h3>`:

```html
<h3>1. Biến (Variable) là gì?</h3>
<p>Hãy tưởng tượng biến giống như một <strong>chiếc hộp có dán nhãn</strong>...</p>

<pre><code>let tuoi: number = 25;
console.log("Tuổi:", tuoi); // 25</code></pre>

<h3>2. let — Biến có thể thay đổi giá trị</h3>
<p>...</p>
```

**Quy tắc CỰC KỲ QUAN TRỌNG:**

1. **Mọi `<pre><code>` block phải chạy được** và có `console.log()` để thấy kết quả.
   Người học sẽ bấm nút "▶ Chạy" trên mỗi code block.

2. **Mỗi code block phải tự đủ (self-contained)** — khai báo mọi biến nó dùng,
   không phụ thuộc code block khác.

3. **Tiếng Việt có dấu** — cả trong text HTML, comments (`//`), và string literals
   (`console.log("Tuổi:", tuoi)` chứ không phải `"tuoi:"`).
   Tên biến thì KHÔNG có dấu (vì là code).

4. **Ký tự `<` và `>` trong inline `<code>`** (ngoài `<pre>`) phải escape:
   `<code>&lt;</code>`, `<code>&gt;=</code>`. Trong `<pre><code>` thì KHÔNG cần escape.

5. **Headings `<h3>` đánh số**: `1. Tên mục`, `2. Tên mục`, ...
   Sidebar tự trích xuất h3 làm mục lục.

6. **Giải thích cho người không biết lập trình** — dùng ví von, so sánh đời thực.
   VD: biến = chiếc hộp, async/await = gọi món nhà hàng.

7. **Tags cho phép dùng**: `h3`, `p`, `pre`, `code`, `strong`, `em`, `ul`, `ol`, `li`,
   `table`, `th`, `td`, `tr`, `blockquote`, `hr`, `a`

---

### File 4: `example.ts`

Code mẫu TypeScript hoàn chỉnh, chạy được:

```typescript
// ============================
// BÀI X: Tên bài
// ============================

// --- 1. Phần đầu ---
let hoTen: string = "Nguyễn Văn An";
console.log("Họ tên:", hoTen);

// --- 2. Phần tiếp ---
// ...
```

**Quy tắc:**
- Phải chạy được và in ra kết quả rõ ràng
- Comments tiếng Việt có dấu
- String literals tiếng Việt có dấu
- Tên biến/hàm KHÔNG có dấu (là code)
- Bao quát mọi khái niệm trong bài

---

### File 5: `starter.ts`

Code khung cho bài tập, chỗ trống dùng `___`:

```typescript
// Bài tập: Tên bài tập

// 1. Khai báo biến tên
const TEN: string = ___;

// 2. Khai báo biến tuổi
const TUOI: ___ = 25;

// TODO: Tính tổng
let tong = ___;

console.log("Tên:", TEN);
console.log("Tuổi:", TUOI);
console.log("Tổng:", tong);
```

**Quy tắc:**
- Dùng `___` cho chỗ trống (3 gạch dưới)
- Hoặc dùng `// TODO:` cho phần cần viết code
- Khi điền đúng, output phải khớp chính xác với `expectedOutput` trong meta.json
- Bài tập nên thực tế (tính hóa đơn, quản lý thông tin, xử lý dữ liệu...)

---

### File 6: `playwright-note.md`

Text thuần (không phải HTML), giải thích liên hệ với Playwright:

```
Trong Playwright, bạn sẽ dùng biến để lưu selectors, URLs, và dữ liệu test.
Ví dụ: const loginUrl = "https://myapp.com/login";
```

---

## Phần 2: Thêm Challenge Questions

File: `client/src/components/ChallengeDialog.tsx`

Tìm mảng `questionsByLevel` và thêm entry mới:

```typescript
{
  maxLesson: <số bài>, // Câu hỏi này dành cho học viên đang ở bài này trở đi
  questions: [
    {
      question: 'Kết quả in ra là gì?',
      code: 'console.log(5 + 3);',
      answer: '8'
    },
    {
      question: 'Từ khóa nào dùng để...?',
      answer: 'let',
      hint: 'Gợi ý gì đó'  // optional
    },
  ],
},
```

**Quy tắc:**
- `maxLesson`: chỉ hỏi kiến thức đã học ĐẾN bài này (không hỏi trước)
- Câu hỏi có `code`: hiện code snippet, hỏi output
- Câu hỏi không có `code`: hỏi kiến thức lý thuyết
- `answer`: so khớp case-insensitive, trim whitespace
- `hint`: optional, hiện dưới câu hỏi

---

## Phần 3: Build lại

Sau khi tạo xong:

```bash
cd client && npm run build    # Build lại frontend
# Restart server nếu đang chạy
```

Server tự đọc folder `lessons/` — không cần sửa code server.
Challenge questions nằm trong frontend nên cần build lại.

---

## Checklist trước khi hoàn tất

- [ ] `meta.json` có id đúng thứ tự, title tiếng Việt trước
- [ ] `overview.html` có 2 đoạn, tiếng Việt có dấu
- [ ] `theory.html` — mọi `<pre><code>` chạy được, có console.log, tự đủ
- [ ] `theory.html` — `<` `>` trong inline `<code>` đã escape
- [ ] `theory.html` — tiếng Việt có dấu (cả trong code comments và strings)
- [ ] `example.ts` chạy được, in output rõ ràng
- [ ] `starter.ts` có `___` hoặc TODO, output khi đúng khớp expectedOutput
- [ ] `playwright-note.md` có liên hệ Playwright
- [ ] Challenge questions chỉ hỏi kiến thức đã học
- [ ] Đã đánh lại id nếu chèn giữa
- [ ] Đã build lại frontend

---

## Prompt mẫu để yêu cầu AI tạo bài học

```
Tạo bài học mới cho app TypeScript Learning (trong thư mục lessons/).

Bài XX: "<Tên bài>"
Vị trí: sau bài <số> (cần đánh lại số các bài phía sau)

Đối tượng: người không biết lập trình, tiếng Anh kém.
Mục tiêu cuối: đọc hiểu Playwright test script.

Yêu cầu:
1. Tạo folder lessons/XX/ với 6 files: meta.json, overview.html, theory.html,
   example.ts, starter.ts, playwright-note.md
2. Đánh lại id cho các bài bị dịch chuyển
3. Thêm challenge questions vào ChallengeDialog.tsx
4. Đọc file docs/huong-dan-tao-bai-hoc.md để biết format chi tiết
5. Build lại frontend sau khi xong

Nội dung bài:
- <mô tả nội dung cần dạy>
- <các khái niệm cần cover>
- <liên hệ Playwright>
```
