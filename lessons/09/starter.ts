// ============================================
// BÀI 8: DESTRUCTURING — BÀI TẬP
// ============================================

// === Bài 1: Object Destructuring ===
// Destructure object 'hoSo' để lấy ten, tuoi, email thành các biến riêng
const hoSo = { ten: "Minh", tuoi: 25, email: "minh@test.com", role: "Tester" };

// TODO: Destructure hoSo để lấy ten, tuoi, email

console.log("=== Object Destructuring ===");
console.log(`Tên: ${ten}, Tuổi: ${tuoi}, Email: ${email}`);

// === Bài 2: Array Destructuring ===
// Destructure array 'toaDo' để lấy x, y, z
const toaDo = [10, 20, 30];

// TODO: Destructure toaDo để lấy x, y, z

console.log("=== Array Destructuring ===");
console.log(`X: ${x}, Y: ${y}, Z: ${z}`);

// === Bài 3: Function Parameter Destructuring ===
// Viết function inThongTin nhận object destructured { ten, role }
// và in ra: "Nhân viên: [ten] - Role: [role]"

interface ThongTinNV {
  ten: string;
  role: string;
}

// TODO: Viết function inThongTin dùng destructuring trong tham số
// function inThongTin(???) { ... }

console.log("=== Function Destructuring ===");
inThongTin({ ten: "Minh", role: "Tester" });

// === Bài 4: Playwright-style Destructuring ===
// Viết function giống cách Playwright dùng: ({ page, expect }) => { ... }

interface TestFixtures {
  page: {
    goto: (url: string) => void;
  };
  expect: {
    toBe: (actual: string, expected: string) => void;
  };
}

const testFixtures: TestFixtures = {
  page: {
    goto: (url: string) => console.log(`Navigating to: ${url}`)
  },
  expect: {
    toBe: (actual: string, expected: string) =>
      console.log(`Expect: ${actual} equals ${expected}`)
  }
};

// TODO: Viết arrow function 'chayTest' nhận destructured { page, expect }
//       Bên trong gọi: page.goto("https://example.com")
//       Và gọi: expect.toBe("Title", "Example Page")
// const chayTest = (???) => { ... };

console.log("=== Playwright-style Destructuring ===");
chayTest(testFixtures);

// === Bài 5: Rest Operator ===
// Dùng rest operator để tách phần tử đầu và phần còn lại
const mangSo = [1, 2, 3, 4, 5];

// TODO: Dùng destructuring + rest operator để lấy phần tử đầu (dau)
//       và phần còn lại (conLai)

console.log("=== Rest Operator ===");
console.log(`Phần tử đầu: ${dau}`);
console.log(`Phần còn lại: ${conLai}`);
