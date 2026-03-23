// === ARROW FUNCTION TRONG TYPESCRIPT ===

// 1. So sánh function thường và arrow function
function congThuong(a: number, b: number): number {
  return a + b;
}
const congArrow = (a: number, b: number): number => a + b;
console.log("Function thường: " + congThuong(3, 5));
console.log("Arrow function: " + congArrow(3, 5));

// 2. Implicit return — không cần dấu {} và return
const nhanDoi = (n: number): number => n * 2;
const chao = (ten: string): string => `Xin chào ${ten}!`;
console.log("Nhân đôi 7: " + nhanDoi(7));
console.log(chao("Playwright"));

// 3. Arrow function làm callback với mảng
const diem = [4, 8, 3, 9, 5, 7, 2, 6];
const diemDau = diem.filter(d => d >= 5);
const diemFormat = diemDau.map(d => `[${d}]`);
console.log("Điểm đậu: " + diemFormat.join(", "));

// Sắp xếp tăng dần
const sapXep = [...diem].sort((a, b) => a - b);
console.log("Sắp xếp: " + sapXep.join(", "));

// 4. Arrow function nhiều dòng
const tinhThue = (thuNhap: number, thueSuat: number = 10): string => {
  const tienThue = thuNhap * thueSuat / 100;
  return `Thu nhập ${thuNhap}, thuế ${thueSuat}%: nộp ${tienThue}`;
};
console.log(tinhThue(20000000));
console.log(tinhThue(50000000, 15));

// 5. Async arrow function
const cho = (ms: number): Promise<void> => new Promise(resolve => setTimeout(resolve, ms));

const layThongTin = async (ten: string): Promise<string> => {
  await cho(100);
  return `Đã tải thông tin của ${ten}`;
};

// 6. Mô phỏng Playwright-style test
const test = (tenTest: string, callback: () => Promise<void>): void => {
  console.log(`--- Test: ${tenTest} ---`);
  callback().then(() => {
    console.log(`--- PASSED ---`);
  });
};

// Đây chính là cách viết test trong Playwright!
const main = async () => {
  const kq = await layThongTin("An");
  console.log(kq);

  // Pattern giống Playwright
  test('kiểm tra arrow function', async () => {
    await cho(50);
    const items = [1, 2, 3].map(n => n * 10);
    console.log("Items: " + items.join(", "));
  });
};

main();