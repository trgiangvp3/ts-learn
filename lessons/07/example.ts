// === FUNCTION TRONG TYPESCRIPT ===

// 1. Function Declaration - Khai báo function
function tinhDienTich(dai: number, rong: number): number {
  return dai * rong;
}
console.log("Diện tích: " + tinhDienTich(5, 3));

// 2. Arrow Function - Hàm mũi tên
const tinhChuVi = (dai: number, rong: number): number => (dai + rong) * 2;
console.log("Chu vi: " + tinhChuVi(5, 3));

// 3. Default Parameters - Tham số mặc định
function chaoHoi(ten: string, loiChao: string = "Xin chào"): string {
  return `${loiChao}, ${ten}!`;
}
console.log(chaoHoi("An"));
console.log(chaoHoi("Bình", "Hello"));

// 4. Optional Parameters - Tham số tùy chọn
function taoThongTin(hoTen: string, email?: string): string {
  if (email) {
    return `${hoTen} (${email})`;
  }
  return hoTen;
}
console.log(taoThongTin("Nguyễn Văn A"));
console.log(taoThongTin("Trần Thị B", "b@email.com"));

// 5. Rest Parameters - Tham số còn lại
function tongTatCa(...soHang: number[]): number {
  let tong = 0;
  for (const so of soHang) {
    tong += so;
  }
  return tong;
}
console.log("Tổng: " + tongTatCa(1, 2, 3, 4, 5));

// 6. Void function - Hàm không trả về
function inKetQua(tieuDe: string, ketQua: number): void {
  console.log(`[${tieuDe}]: ${ketQua}`);
}
inKetQua("Điểm TB", 8.5);

// 7. Callback function
function xuLySo(a: number, b: number, phepTinh: (x: number, y: number) => number): void {
  const ketQua = phepTinh(a, b);
  console.log("Kết quả callback: " + ketQua);
}
xuLySo(10, 3, (x, y) => x * y);