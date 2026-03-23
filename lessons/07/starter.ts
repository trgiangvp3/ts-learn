// Bài 1: Function tính giảm giá (default parameter)
function tinhGiamGia(gia: number, phanTramGiam: number = 10): number {
  // Tính giá sau khi giảm
  // Công thức: gia - (gia * phanTramGiam / 100)

}

console.log("Giá gốc 200000, giảm mặc định: " + tinhGiamGia(200000));
console.log("Giá gốc 500000, giảm 20%: " + tinhGiamGia(500000, 20));

// Bài 2: Arrow function format tên
const formatTen = (ho: string, ten: string): string => {
  // Trả về "Họ Tên" (viết hoa chữ đầu)

};

console.log("Tên: " + formatTen("nguyen", "an"));

// Bài 3: Function in hóa đơn (optional parameter)
function inHoaDon(tenSP: string, soLuong: number, donGia: number, ghiChu?: string): void {
  // In ra: "HÓA ĐƠN: [tenSP] x[soLuong] = [thanhTien]đ"
  // Nếu có ghiChu, in thêm: "Ghi chú: [ghiChu]"

}

inHoaDon("Áo thun", 2, 150000);
inHoaDon("Quần jean", 1, 350000, "Giao nhanh");