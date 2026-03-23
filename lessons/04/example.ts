// ============================
// BÀI 3: if / else + toán tử so sánh
// ============================

// --- 1. if đơn giản ---
const nhietDo: number = 38;
if (nhietDo > 37) {
  console.log("Cảnh báo: Sốt!");
}

// --- 2. if...else ---
const tuoi: number = 16;
if (tuoi >= 18) {
  console.log("Đủ tuổi đăng ký tài khoản");
} else {
  console.log("Chưa đủ tuổi đăng ký tài khoản");
}

// --- 3. if...else if...else — Xếp loại học lực ---
const diemTB: number = 7.5;
let xepLoai: string;

if (diemTB >= 9) {
  xepLoai = "Xuất sắc";
} else if (diemTB >= 8) {
  xepLoai = "Giỏi";
} else if (diemTB >= 6.5) {
  xepLoai = "Khá";
} else if (diemTB >= 5) {
  xepLoai = "Trung bình";
} else {
  xepLoai = "Yếu";
}
console.log(`Điểm: ${diemTB} - Xếp loại: ${xepLoai}`);

// --- 4. Toán tử logic && (AND) ---
const diem: number = 7;
const chuyenCan: boolean = true;
if (diem >= 5 && chuyenCan) {
  console.log("Đạt yêu cầu khóa học");
} else {
  console.log("Không đạt yêu cầu");
}

// --- 5. Toán tử logic || (OR) ---
const laVIP: boolean = false;
const diemTichLuy: number = 1500;
if (laVIP || diemTichLuy >= 1000) {
  console.log("Được giảm giá 20%");
} else {
  console.log("Không có ưu đãi");
}

// --- 6. Toán tử ! (NOT) ---
const dangBaoTri: boolean = false;
if (!dangBaoTri) {
  console.log("Hệ thống hoạt động bình thường");
}

// --- 7. Toán tử 3 ngôi (Ternary) ---
const gioiTinh: string = "nam";
const danhXung: string = gioiTinh === "nam" ? "Anh" : "Chị";
console.log(`Xin chào ${danhXung}!`);

// --- 8. Kết hợp nhiều điều kiện ---
const gio: number = 14;
let buoi: string;
if (gio >= 5 && gio < 12) {
  buoi = "sáng";
} else if (gio >= 12 && gio < 18) {
  buoi = "chiều";
} else {
  buoi = "tối";
}
console.log(`Bây giờ là buổi ${buoi} (${gio}h)`);