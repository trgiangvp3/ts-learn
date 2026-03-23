// === IMPORT / EXPORT — MODULE TRONG TYPESCRIPT ===
// (Mô phỏng trong một file — trong thực tế mỗi phần là một file riêng)

// ============================================
// FILE: mathUtils.ts (giả lập)
// ============================================
function cong(a: number, b: number): number { return a + b; }
function tru(a: number, b: number): number { return a - b; }
function nhan(a: number, b: number): number { return a * b; }
function chia(a: number, b: number): number { return a / b; }
const PI = 3.14159;
// Thực tế sẽ viết: export { cong, tru, nhan, chia, PI };

// ============================================
// FILE: stringUtils.ts (giả lập)
// ============================================
function vietHoa(str: string): string { return str.toUpperCase(); }
function vietThuong(str: string): string { return str.toLowerCase(); }
function demKyTu(str: string): number { return str.length; }
// Thực tế sẽ viết: export { vietHoa, vietThuong, demKyTu };

// ============================================
// FILE: validator.ts (giả lập)
// ============================================
function kiemTraEmail(email: string): boolean {
  return email.includes("@") && email.includes(".");
}
function kiemTraDoTuoi(tuoi: number): boolean {
  return tuoi >= 0 && tuoi <= 150;
}
// Thực tế sẽ viết: export { kiemTraEmail, kiemTraDoTuoi };

// ============================================
// FILE: main.ts (giả lập)
// ============================================
// Thực tế sẽ viết:
// import { cong, tru, PI } from './mathUtils';
// import { vietHoa, demKyTu } from './stringUtils';
// import { kiemTraEmail } from './validator';

console.log("=== Sử dụng mathUtils ===");
console.log("2 + 3 = " + cong(2, 3));
console.log("10 - 4 = " + tru(10, 4));
console.log("PI = " + PI);

console.log("\n=== Sử dụng stringUtils ===");
console.log(vietHoa("hello world"));
console.log("Độ dài: " + demKyTu("TypeScript"));

console.log("\n=== Sử dụng validator ===");
console.log("test@gmail.com hợp lệ? " + kiemTraEmail("test@gmail.com"));
console.log("testgmail hợp lệ? " + kiemTraEmail("testgmail"));

// === Cú pháp Playwright thực tế (để tham khảo) ===
console.log("\n=== Cú pháp import trong Playwright ===");
console.log("import { test, expect } from '@playwright/test';");
console.log("import { LoginPage } from '../pages/login.page';");
console.log("import { testData } from '../data/test.data';");