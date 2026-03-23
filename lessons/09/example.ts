// ============================================
// BÀI 8: DESTRUCTURING — VÍ DỤ HOÀN CHỈNH
// ============================================

// --- 1. Object Destructuring cơ bản ---
console.log("=== Object Destructuring ===");
const sinhVien = { ten: "Lan", tuoi: 22, nganh: "CNTT", diem: 8.5 };

// Destructure: lấy ten, tuoi, nganh từ object
const { ten, tuoi, nganh } = sinhVien;
console.log(`Sinh viên: ${ten}, ${tuoi} tuổi, ngành ${nganh}`);

// Rename: đổi tên biến khi destructure
const { ten: hoTen, diem: diemTB } = sinhVien;
console.log(`${hoTen} có điểm TB: ${diemTB}`);

// Default value: giá trị mặc định
const { ten: name, quocTich = "Việt Nam" } = sinhVien;
console.log(`${name} đến từ ${quocTich}`);

// --- 2. Array Destructuring ---
console.log("\n=== Array Destructuring ===");
const diemSo = [9, 7.5, 8, 6.5, 10];

// Lấy 3 phần tử đầu
const [diem1, diem2, diem3] = diemSo;
console.log(`3 điểm đầu: ${diem1}, ${diem2}, ${diem3}`);

// Skip phần tử: bỏ qua phần tử thứ 2, 3
const [cao, , , , caonhat] = diemSo;
console.log(`Điểm đầu: ${cao}, Điểm cuối: ${caonhat}`);

// Swap values: hoán đổi giá trị
let a = "Hello";
let b = "World";
[a, b] = [b, a];
console.log(`Sau swap: a = ${a}, b = ${b}`);

// --- 3. Function Parameter Destructuring ---
console.log("\n=== Function Parameter Destructuring ===");

interface NhanVien {
  ten: string;
  phongBan: string;
  luong: number;
}

// Destructure ngay trong tham số hàm
function inNhanVien({ ten, phongBan, luong }: NhanVien): void {
  console.log(`${ten} - ${phongBan} - Lương: ${luong.toLocaleString()}đ`);
}

inNhanVien({ ten: "Hùng", phongBan: "QA", luong: 15000000 });
inNhanVien({ ten: "Mai", phongBan: "Dev", luong: 20000000 });

// --- 4. Nested Destructuring ---
console.log("\n=== Nested Destructuring ===");
const congTy = {
  tenCongTy: "TestPro",
  diaChi: {
    thanhPho: "Hồ Chí Minh",
    quan: "Quận 1",
    duong: "Nguyễn Huệ"
  },
  soNhanVien: 50
};

const { tenCongTy, diaChi: { thanhPho, quan } } = congTy;
console.log(`${tenCongTy} tại ${quan}, ${thanhPho}`);

// --- 5. Playwright-style Destructuring ---
console.log("\n=== Playwright-style Destructuring ===");

// Giả lập kiểu TestFixtures giống Playwright
interface TestFixtures {
  page: {
    goto: (url: string) => void;
    click: (selector: string) => void;
    title: () => string;
  };
  expect: {
    toBe: (actual: string, expected: string) => void;
  };
  request: {
    get: (url: string) => void;
  };
}

// Tạo object giả lập fixtures
const fixtures: TestFixtures = {
  page: {
    goto: (url: string) => console.log(`  page.goto("${url}")`),
    click: (selector: string) => console.log(`  page.click("${selector}")`),
    title: () => "Example Page"
  },
  expect: {
    toBe: (actual: string, expected: string) =>
      console.log(`  expect "${actual}" toBe "${expected}" → ${actual === expected ? "PASS ✓" : "FAIL ✗"}`)
  },
  request: {
    get: (url: string) => console.log(`  request.get("${url}")`)
  }
};

// Pattern giống Playwright: destructure { page, expect } từ fixtures
const runTest = ({ page, expect }: TestFixtures) => {
  page.goto("https://example.com");
  page.click("#login-button");
  const title = page.title();
  expect.toBe(title, "Example Page");
};

console.log("Chạy test với destructured fixtures:");
runTest(fixtures);

// Chỉ lấy request — giống khi viết test API trong Playwright
const runAPITest = ({ request }: TestFixtures) => {
  request.get("https://api.example.com/users");
};

console.log("Chạy API test:");
runAPITest(fixtures);

// --- 6. Rest Operator ---
console.log("\n=== Rest Operator ===");

// Rest với array
const danhSach = [1, 2, 3, 4, 5];
const [phanTuDau, ...conLai] = danhSach;
console.log(`Phần tử đầu: ${phanTuDau}`);
console.log(`Phần còn lại: [${conLai}]`);

// Rest với object
const { tenCongTy: tenCT, ...thongTinKhac } = congTy;
console.log(`Công ty: ${tenCT}`);
console.log(`Thông tin khác:`, thongTinKhac);
