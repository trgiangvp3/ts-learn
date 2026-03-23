// ============================================
// BÀI 8: DESTRUCTURING — BÀI TẬP
// ============================================

// === Bài 1: Object Destructuring ===
// Destructure object 'hoSo' để lấy ten, tuoi, email thành các biến riêng
const hoSo = { ten: "Minh", tuoi: 25, email: "minh@test.com", role: "Tester" };

// Dùng destructuring để tách các thuộc tính ten, tuoi, email từ object hoSo
const { ten, tuoi, email } = hoSo;

console.log("=== Object Destructuring ===");
console.log(`Tên: ${ten}, Tuổi: ${tuoi}, Email: ${email}`);

// === Bài 2: Array Destructuring ===
// Destructure array 'toaDo' để lấy x, y, z
const toaDo = [10, 20, 30];

// Dùng destructuring mảng để gán từng phần tử vào biến x, y, z
const [x, y, z] = toaDo;

console.log("=== Array Destructuring ===");
console.log(`X: ${x}, Y: ${y}, Z: ${z}`);

// === Bài 3: Function Parameter Destructuring ===
// Viết function inThongTin nhận object destructured { ten, role }
// và in ra: "Nhân viên: [ten] - Role: [role]"

interface ThongTinNV {
  ten: string;
  role: string;
}

// Dùng destructuring ngay trong tham số hàm để lấy ten và role
function inThongTin({ ten, role }: ThongTinNV): void {
  console.log(`Nhân viên: ${ten} - Role: ${role}`);
}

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

// Dùng destructuring kiểu Playwright: tách page và expect từ tham số
const chayTest = ({ page, expect }: TestFixtures) => {
  page.goto("https://example.com");
  expect.toBe("Title", "Example Page");
};

console.log("=== Playwright-style Destructuring ===");
chayTest(testFixtures);

// === Bài 5: Rest Operator ===
// Dùng rest operator để tách phần tử đầu và phần còn lại
const mangSo = [1, 2, 3, 4, 5];

// Dùng destructuring kết hợp rest operator (...) để lấy phần tử đầu và mảng còn lại
const [dau, ...conLai] = mangSo;

console.log("=== Rest Operator ===");
console.log(`Phần tử đầu: ${dau}`);
console.log(`Phần còn lại: ${conLai}`);
