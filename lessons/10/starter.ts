// Hàm hỗ trợ - mô phỏng chờ đợi
function cho(ms: number): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, ms));
}

// Bài 1: Kiểm tra kho
async function kiemTraKho(tenSP: string): Promise<string> {
  // await cho(200) rồi return tenSP + " còn hàng"

}

// Bài 2: Đặt hàng
async function datHang(tenSP: string, soLuong: number): Promise<string> {
  // await cho(300) rồi return "Đã đặt " + soLuong + " " + tenSP

}

// Bài 3: Thanh toán
async function thanhToan(soTien: number): Promise<string> {
  // await cho(200) rồi return "Thanh toán " + soTien + "đ thành công"

}

// Bài 4: Quy trình mua hàng
async function quyTrinhMuaHang(): Promise<void> {
  console.log("=== BẮT ĐẦU MUA HÀNG ===");

  // Gọi kiemTraKho("Laptop") và in kết quả

  // Gọi datHang("Laptop", 2) và in kết quả

  // Gọi thanhToan(30000000) và in kết quả

  console.log("=== HOÀN TẤT ===");
}

quyTrinhMuaHang();