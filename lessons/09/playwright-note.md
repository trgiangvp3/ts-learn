# Destructuring trong Playwright — Pattern quan trọng nhất

## Tại sao bài này cực kỳ quan trọng?

Destructuring là **CÚ PHÁP XUẤT HIỆN NHIỀU NHẤT** trong code Playwright. Nếu bạn không hiểu destructuring, bạn sẽ không đọc được bất kỳ test Playwright nào.

## Pattern #1: Test function — `({ page }) => {}`

```typescript
test('login test', async ({ page }) => {
  await page.goto('https://example.com');
  await page.fill('#username', 'admin');
  await page.click('#login');
});
```

Phần `({ page })` chính là destructuring! Playwright truyền vào một object chứa nhiều fixtures, và bạn **destructure** để lấy ra `page`. Tương đương với:

```typescript
test('login test', async (fixtures) => {
  const page = fixtures.page;
  await page.goto('https://example.com');
});
```

## Pattern #2: Lấy nhiều fixtures cùng lúc

```typescript
// Destructure nhiều fixtures từ cùng một object
test('api test', async ({ page, request, context }) => {
  const response = await request.get('/api/users');
  await page.goto('/users');
});
```

Bạn có thể lấy bao nhiêu fixtures tùy thích — chỉ cần liệt kê trong `{ }`.

## Pattern #3: Destructure từ kết quả trả về

```typescript
// Destructure response từ API call
const { status, statusText } = await request.get('/api/users');
console.log(status); // 200

// Destructure context options
const { baseURL, timeout } = config.use;

// Destructure từ browser.newContext()
const { request, context } = await browser.newContext();
```

## Pattern #4: Config destructuring

```typescript
// playwright.config.ts thường dùng destructuring
const { BASE_URL, API_KEY } = process.env;

export default defineConfig({
  use: {
    baseURL: BASE_URL,
  },
});
```

## Pattern #5: Destructuring trong expect

```typescript
test('check user', async ({ page }) => {
  const user = await page.evaluate(() => {
    return { name: 'An', role: 'admin' };
  });

  // Destructure kết quả
  const { name, role } = user;
  expect(name).toBe('An');
  expect(role).toBe('admin');
});
```

## Tóm tắt

| Pattern | Ví dụ | Giải thích |
|---------|-------|------------|
| Test fixtures | `async ({ page }) => {}` | Lấy `page` từ fixtures object |
| Nhiều fixtures | `async ({ page, request }) => {}` | Lấy nhiều fixtures cùng lúc |
| API response | `const { status } = response` | Lấy `status` từ response object |
| Config | `const { baseURL } = config` | Lấy config values |
| Environment | `const { BASE_URL } = process.env` | Lấy biến môi trường |

**Quy tắc vàng:** Mỗi khi thấy `{ }` bên trái dấu `=` hoặc trong tham số hàm `({ })`, đó là destructuring. Đây là cú pháp bạn sẽ dùng trong MỌI file test Playwright.
