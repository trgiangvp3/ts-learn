// Bài 1: Function tính giảm giá (default parameter)
// Tính giá sau giảm bằng công thức: giá - (giá * phần trăm giảm / 100)
function tinhGiamGia(gia: number, phanTramGiam: number = 10): number {
  return gia - (gia * phanTramGiam / 100);
}

console.log("Giá gốc 200000, giảm mặc định: " + tinhGiamGia(200000));
console.log("Giá gốc 500000, giảm 20%: " + tinhGiamGia(500000, 20));

// Bài 2: Arrow function format tên
// Viết hoa chữ cái đầu mỗi từ bằng charAt(0).toUpperCase() + slice(1)
const formatTen = (ho: string, ten: string): string => {
  return ho.charAt(0).toUpperCase() + ho.slice(1) + " " + ten.charAt(0).toUpperCase() + ten.slice(1);
};

console.log("Tên: " + formatTen("nguyen", "an"));

// Bài 3: Function in hóa đơn (optional parameter)
// Tính thành tiền = số lượng * đơn giá, kiểm tra ghiChu có tồn tại không
function inHoaDon(tenSP: string, soLuong: number, donGia: number, ghiChu?: string): void {
  const thanhTien = soLuong * donGia;
  console.log(`HÓA ĐƠN: ${tenSP} x${soLuong} = ${thanhTien}đ`);
  if (ghiChu) {
    console.log(`Ghi chú: ${ghiChu}`);
  }
}

inHoaDon("Áo thun", 2, 150000);
inHoaDon("Quần jean", 1, 350000, "Giao nhanh");
