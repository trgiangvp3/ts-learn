# Prompt: Web App Học TypeScript Tương Tác

```
Tạo một web app học TypeScript tương tác — playground học code ngay trên trình duyệt,
kiểu như codecademy hay learntypescript.com nhưng nội dung tiếng Việt.

## Đối tượng người học
- Từng học lập trình nhưng bỏ 10 năm, gần như quên hết
- Tiếng Anh kém — toàn bộ nội dung phải bằng tiếng Việt
- Mục tiêu cuối: đọc hiểu và sửa được Playwright test script

## Stack kỹ thuật

- **Backend**: Node.js + Express — nhận code từ frontend, chạy bằng tsx,
  trả về stdout/stderr
- **Frontend**: React + Vite — component hóa cho dễ maintain,
  build ra static files serve luôn qua Express
- **Code editor**: Monaco Editor (npm package) — cùng engine với VS Code,
  có syntax highlight TypeScript sẵn
- **Styling**: Tailwind CSS
- **Cấu trúc thư mục**:

```
/
├── server.js
├── lessons/
│   ├── 01.json
│   ├── 02.json
│   └── ...              # Mỗi bài là 1 file JSON — dễ thêm bài sau
└── client/
    ├── src/
    │   ├── App.tsx
    │   ├── components/
    │   │   ├── Sidebar.tsx
    │   │   ├── TheoryPanel.tsx
    │   │   ├── CodeEditor.tsx
    │   │   └── OutputPanel.tsx
    │   └── main.tsx
    └── vite.config.ts
```

- **Dev**: chạy đồng thời Express (port 3000) và Vite dev server (port 5173),
  Vite proxy /api → Express
- **Production**: `vite build` ra dist, Express serve luôn — 1 lệnh `node server.js`

## Cấu trúc mỗi file bài học (JSON)

```json
{
  "id": 1,
  "title": "Biến và kiểu dữ liệu",
  "theory": "...",          // HTML, giải thích tiếng Việt
  "example": "...",         // Code mẫu có comment tiếng Việt
  "exercise": "...",        // Đề bài tiếng Việt
  "starterCode": "...",     // Code khung sẵn cho người học điền vào
  "hint": "...",            // Gợi ý ẩn
  "expectedOutput": "...",  // Kết quả expected để validate
  "playwrightNote": "..."   // Cái này dùng để làm gì trong Playwright
}
```

## Danh sách bài học — 10 bài mặc định

Bài 1:  let / const — string, number, boolean
Bài 2:  console.log + template string
Bài 3:  if / else + toán tử so sánh
Bài 4:  Array + vòng lặp for
Bài 5:  Object
Bài 6:  Function
Bài 7:  async / await ← quan trọng nhất, giải thích kỹ, dùng ví von "gọi món nhà hàng"
Bài 8:  try / catch
Bài 9:  import / export
Bài 10: Mini project — script giả lập flow Playwright hoàn chỉnh

## Giao diện — layout 3 panel

```
┌─────────────┬─────────────────────┬──────────────────────┐
│  Sidebar    │  Lý thuyết          │  Code Editor         │
│  Bài 1-10   │  + Ví dụ mẫu        │  (Monaco Editor)     │
│             │  + Đề bài           ├──────────────────────┤
│  ✅ Bài 1   │  + Playwright note  │  Output / Console    │
│  ▶ Bài 2   │                     │                      │
│  ...        │                     │  [Chạy] [Reset]      │
└─────────────┴─────────────────────┴──────────────────────┘
```

## Tính năng

- Nút **Chạy code** → gửi lên server → chạy bằng tsx → hiển thị stdout hoặc stderr
- Nút **Xem gợi ý** → hiện hint (ẩn mặc định)
- Nút **Xem đáp án** → hiện starterCode hoàn chỉnh
- Nút **Reset** → về lại starterCode ban đầu
- **Validate output** → so sánh output thực tế với expectedOutput, hiện ✅ nếu khớp
- **Lưu tiến độ** bằng localStorage — refresh không mất
- Sidebar đánh dấu ✅ bài đã hoàn thành

## Yêu cầu nội dung

- Toàn bộ giải thích, đề bài, gợi ý phải bằng **tiếng Việt**
- Chỉ dùng tiếng Anh trong phần code
- Lỗi runtime hiển thị rõ ràng, thêm giải thích tiếng Việt cho lỗi phổ biến:
  ví dụ "Cannot find name 'x'" → thêm dòng "👉 Biến chưa được khai báo"
- Mỗi bài phải có phần **"Dùng trong Playwright"** — liên hệ kiến thức vừa học
  với Playwright thực tế (trừ bài 1-2)

## Mở rộng

- Dễ thêm bài mới: chỉ cần tạo file JSON mới trong /lessons/,
  server tự đọc và load theo thứ tự id
- Không hard-code danh sách bài trong code

## Khởi động sau khi tạo xong

Development:
  cd client && npm run dev   # Vite dev server
  node server.js             # Express backend

Production:
  cd client && npm run build
  node server.js             # Serve cả frontend lẫn backend
  Mở trình duyệt: http://localhost:3000
```
