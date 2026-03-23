// Hàm hỗ trợ - mô phỏng chờ đợi
function cho(ms: number): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, ms));
}

// Bài 1: Kiểm tra kho
async function kiemTraKho(tenSP: string): Promise<string> {
  // Dùng await để chờ 200ms, sau đó trả về chuỗi thông báo còn hàng
  await cho(200);
  return tenSP + " còn hàng";
}

// Bài 2: Đặt hàng
async function datHang(tenSP: string, soLuong: number): Promise<string> {
  // Dùng await để chờ 300ms, sau đó trả về chuỗi xác nhận đặt hàng
  await cho(300);
  return "Đã đặt " + soLuong + " " + tenSP;
}

// Bài 3: Thanh toán
async function thanhToan(soTien: number): Promise<string> {
  // Dùng await để chờ 200ms, sau đó trả về chuỗi xác nhận thanh toán
  await cho(200);
  return "Thanh toán " + soTien + "đ thành công";
}

// Bài 4: Quy trình mua hàng
async function quyTrinhMuaHang(): Promise<void> {
  console.log("=== BẮT ĐẦU MUA HÀNG ===");

  // Gọi kiemTraKho("Laptop") và in kết quả
  const kq1 = await kiemTraKho("Laptop");
  console.log(kq1);

  // Gọi datHang("Laptop", 2) và in kết quả
  const kq2 = await datHang("Laptop", 2);
  console.log(kq2);

  // Gọi thanhToan(30000000) và in kết quả
  const kq3 = await thanhToan(30000000);
  console.log(kq3);

  console.log("=== HOÀN TẤT ===");
}

quyTrinhMuaHang();
