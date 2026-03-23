// ============================
// BÀI 4: Array + for loop
// ============================

// --- 1. Tạo array và truy cập ---
const danhSachMon: string[] = ["Toán", "Lý", "Hóa", "Anh", "Văn"];
console.log("Môn đầu tiên:", danhSachMon[0]);
console.log("Môn cuối cùng:", danhSachMon[danhSachMon.length - 1]);
console.log("Tổng số môn:", danhSachMon.length);

// --- 2. Thêm và xóa phần tử ---
const giohang: string[] = ["Áo", "Quần"];
giohang.push("Giày");
console.log("\nGiỏ hàng sau khi thêm:", giohang);
giohang.pop();
console.log("Giỏ hàng sau khi xóa cuối:", giohang);

// --- 3. Duyệt mảng bằng for ---
const diemSo: number[] = [8, 6.5, 9, 7, 10];
console.log("\n--- Bảng điểm ---");
for (let i = 0; i < diemSo.length; i++) {
  console.log(`Môn ${danhSachMon[i]}: ${diemSo[i]}`);
}

// --- 4. Tính tổng và trung bình ---
let tongDiem: number = 0;
for (let i = 0; i < diemSo.length; i++) {
  tongDiem += diemSo[i];
}
const diemTB: number = tongDiem / diemSo.length;
console.log(`\nTổng điểm: ${tongDiem}`);
console.log(`Điểm trung bình: ${diemTB}`);

// --- 5. for...of ---
console.log("\n--- Duyệt bằng for...of ---");
for (const mon of danhSachMon) {
  console.log(`- ${mon}`);
}

// --- 6. filter - Lọc điểm giỏi ---
const diemGioi: number[] = diemSo.filter(d => d >= 8);
console.log("\nĐiểm giỏi (>= 8):", diemGioi);

// --- 7. map - Cộng thêm điểm ---
const diemCong: number[] = diemSo.map(d => d + 0.5);
console.log("Điểm sau khi cộng 0.5:", diemCong);

// --- 8. includes và indexOf ---
console.log("\nCó môn Toán không?", danhSachMon.includes("Toán"));
console.log("Vị trí môn Hóa:", danhSachMon.indexOf("Hóa"));

// --- 9. join ---
console.log("Danh sách môn:", danhSachMon.join(", "));