// ============================
// BÀI 1: let / const — string, number, boolean
// ============================

// --- 1. Khai báo biến với let (có thể thay đổi) ---
let hoTen: string = "Nguyễn Văn An";
let tuoi: number = 22;
let laSinhVien: boolean = true;

console.log("Họ tên:", hoTen);
console.log("Tuổi:", tuoi);
console.log("Là sinh viên:", laSinhVien);

// Thay đổi giá trị của let
hoTen = "Trần Thị Bình";
tuoi = 23;
laSinhVien = false;

console.log("\n--- Sau khi thay đổi ---");
console.log("Họ tên:", hoTen);
console.log("Tuổi:", tuoi);
console.log("Là sinh viên:", laSinhVien);

// --- 2. Khai báo hằng số với const (không thể thay đổi) ---
const THUE_VAT: number = 0.1; // 10%
const TEN_CONG_TY: string = "FPT Software";
const DA_KICH_HOAT: boolean = true;

console.log("\n--- Hằng số ---");
console.log("Thuế VAT:", THUE_VAT);
console.log("Công ty:", TEN_CONG_TY);
console.log("Đã kích hoạt:", DA_KICH_HOAT);

// --- 3. Type Inference - TypeScript tự nhận biết kiểu ---
let thanhPho = "Hồ Chí Minh"; // TypeScript hiểu đây là string
let soDienThoai = 0901234567;   // TypeScript hiểu đây là number
let coXe = true;                // TypeScript hiểu đây là boolean

console.log("\n--- Type Inference ---");
console.log("Thành phố:", thanhPho);
console.log("Số điện thoại:", soDienThoai);
console.log("Có xe:", coXe);

// --- 4. Tính toán với number ---
const giaSanPham: number = 500000;
const soLuong: number = 3;
const tongTien: number = giaSanPham * soLuong;
const tienThue: number = tongTien * THUE_VAT;
const tongThanhToan: number = tongTien + tienThue;

console.log("\n--- Tính toán ---");
console.log("Giá sản phẩm:", giaSanPham);
console.log("Số lượng:", soLuong);
console.log("Tổng tiền:", tongTien);
console.log("Tiền thuế:", tienThue);
console.log("Tổng thanh toán:", tongThanhToan);