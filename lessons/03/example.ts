// ============================
// BÀI 2: console.log + template string
// ============================

// --- 1. console.log cơ bản ---
console.log("Xin chào TypeScript!");
console.log(2024);
console.log(true);

// --- 2. In nhiều giá trị ---
const monHoc: string = "TypeScript";
const soBuoi: number = 10;
console.log("Môn học:", monHoc, "- Số buổi:", soBuoi);

// --- 3. Nối chuỗi bằng dấu + (cách cũ) ---
const hoTen: string = "Phạm Minh Đức";
const lop: string = "12A1";
console.log("Học sinh " + hoTen + " thuộc lớp " + lop + ".");

// --- 4. Template string (cách mới - NÊN DÙNG) ---
console.log(`Học sinh ${hoTen} thuộc lớp ${lop}.`);

// --- 5. Biểu thức trong ${} ---
const giaBan: number = 350000;
const soLuong: number = 4;
console.log(`Đơn giá: ${giaBan} VNĐ`);
console.log(`Số lượng: ${soLuong}`);
console.log(`Tổng tiền: ${giaBan * soLuong} VNĐ`);
console.log(`Giảm 10%: ${giaBan * soLuong * 0.9} VNĐ`);

// --- 6. Gọi method trong ${} ---
const thanhPho: string = "hà nội";
console.log(`Thành phố: ${thanhPho.toUpperCase()}`);

// --- 7. Điều kiện trong ${} (ternary) ---
const nhietDo: number = 35;
console.log(`Thời tiết: ${nhietDo > 30 ? "Nóng" : "Mát"} (${nhietDo}°C)`);

// --- 8. Chuỗi nhiều dòng ---
const thongTin: string = `
===== THÔNG TIN =====
Họ tên: ${hoTen}
Lớp: ${lop}
Môn: ${monHoc}
=====================`;
console.log(thongTin);