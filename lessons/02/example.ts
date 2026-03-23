// ============================
// BÀI 2: Phép tính và toán tử
// ============================

// --- 1. Phép tính cơ bản ---
const a: number = 15;
const b: number = 4;

console.log("=== Phép tính cơ bản ===");
console.log(a, "+", b, "=", a + b);   // 19
console.log(a, "-", b, "=", a - b);   // 11
console.log(a, "*", b, "=", a * b);   // 60
console.log(a, "/", b, "=", a / b);   // 3.75

// --- 2. Phép chia lấy dư ---
console.log("\n=== Phép chia lấy dư ===");
console.log(a, "%", b, "=", a % b);   // 3
console.log("10 % 3 =", 10 % 3);      // 1
console.log("8 là số", 8 % 2 === 0 ? "chẵn" : "lẻ"); // chẵn
console.log("7 là số", 7 % 2 === 0 ? "chẵn" : "lẻ"); // lẻ

// --- 3. Toán tử tăng giảm ---
console.log("\n=== Tăng giảm giá trị ===");
let dem: number = 0;
console.log("Ban đầu:", dem);    // 0
dem++;
console.log("Sau ++:", dem);     // 1
dem += 5;
console.log("Sau += 5:", dem);   // 6
dem -= 2;
console.log("Sau -= 2:", dem);   // 4
dem *= 3;
console.log("Sau *= 3:", dem);   // 12
dem /= 4;
console.log("Sau /= 4:", dem);   // 3

// --- 4. Thứ tự phép tính ---
console.log("\n=== Thứ tự phép tính ===");
console.log("2 + 3 * 4 =", 2 + 3 * 4);     // 14
console.log("(2 + 3) * 4 =", (2 + 3) * 4);  // 20

// --- 5. Nối chuỗi ---
console.log("\n=== Nối chuỗi ===");
const ho: string = "Nguyễn";
const ten: string = "Bình";
console.log("Họ tên: " + ho + " " + ten);      // Nguyễn Bình
console.log("Tuổi: " + 30);                      // Tuổi: 30
console.log("'5' + 3 =", "5" + 3);               // 53 (nối chuỗi)
console.log("5 + 3 =", 5 + 3);                   // 8 (cộng số)

// --- 6. Chuyển đổi kiểu dữ liệu ---
console.log("\n=== Chuyển đổi kiểu ===");
console.log("Number('42') =", Number("42"));            // 42
console.log("String(100) =", String(100));               // "100"
console.log("parseInt('250px') =", parseInt("250px"));   // 250
console.log("parseFloat('3.14m') =", parseFloat("3.14m")); // 3.14
console.log("Number('abc') =", Number("abc"));           // NaN

// --- 7. Hàm toán học ---
console.log("\n=== Hàm toán học ===");
console.log("Math.round(4.5) =", Math.round(4.5));     // 5
console.log("Math.floor(4.9) =", Math.floor(4.9));     // 4
console.log("Math.ceil(4.1) =", Math.ceil(4.1));       // 5
console.log("Math.max(3, 7, 2) =", Math.max(3, 7, 2)); // 7
console.log("Math.min(3, 7, 2) =", Math.min(3, 7, 2)); // 2

// --- 8. Ví dụ tổng hợp: Tính hóa đơn ---
console.log("\n=== Hóa đơn nhà hàng ===");
const giaMonAn: number = 150000;
const giaDoUong: number = 35000;
const soNguoi: number = 4;

const tongMonAn: number = giaMonAn * soNguoi;
const tongDoUong: number = giaDoUong * soNguoi;
const tamTinh: number = tongMonAn + tongDoUong;
const thueVAT: number = Math.round(tamTinh * 0.1);
const tongCong: number = tamTinh + thueVAT;
const moiNguoiTra: number = Math.round(tongCong / soNguoi);

console.log("Tổng món ăn:", tongMonAn);
console.log("Tổng đồ uống:", tongDoUong);
console.log("Tạm tính:", tamTinh);
console.log("Thuế VAT (10%):", thueVAT);
console.log("Tổng cộng:", tongCong);
console.log("Mỗi người trả:", moiNguoiTra);
