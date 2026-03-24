## Arrow Function trong Playwright

Arrow function là cú pháp **mặc định** trong Playwright. Bạn không thể viết test Playwright mà không dùng arrow function. Dưới đây là những nơi arrow function xuất hiện:

### 1. Mỗi test case là một arrow function

```typescript
test('đăng nhập thành công', async ({ page }) => {
  await page.goto('/login');
  await page.fill('#username', 'admin');
  await page.fill('#password', '123456');
  await page.click('button[type="submit"]');
  await expect(page).toHaveURL('/dashboard');
});
```

Pattern `async ({ page }) => { ... }` là thứ bạn viết **mỗi ngày** khi làm automation test. Đây là arrow function nhận tham số destructured `{ page }` — bạn sẽ học destructuring ở bài sau.

### 2. Locator và filter dùng arrow function

```typescript
// Lọc element theo điều kiện
const row = page.locator('tr').filter({ hasText: 'Hoàn thành' });

// Xử lý danh sách element
const allItems = await page.locator('.item').all();
const texts = await Promise.all(
  allItems.map(item => item.textContent())
);
```

### 3. Helper function là arrow function

```typescript
// Helper function dùng lại trong nhiều test
const login = async (page: Page, user: string, pass: string) => {
  await page.goto('/login');
  await page.fill('#username', user);
  await page.fill('#password', pass);
  await page.click('#login-btn');
};

// beforeEach dùng arrow function
test.beforeEach(async ({ page }) => {
  await login(page, 'admin', '123456');
});
```

### 4. Mọi file test Playwright đều đầy arrow function

Mở bất kỳ file test Playwright nào, bạn sẽ thấy:
- `test('...', async ({ page }) => { })` — test case
- `test.describe('...', () => { })` — nhóm test
- `test.beforeEach(async ({ page }) => { })` — setup
- `test.afterEach(async ({ page }) => { })` — cleanup
- `expect(value).toSatisfy(v => v > 0)` — assertion tùy chỉnh

**Tóm lại**: Nắm vững arrow function = đọc hiểu được mọi file test Playwright. Đây là bước bắt buộc trước khi bạn bắt đầu viết automation test.