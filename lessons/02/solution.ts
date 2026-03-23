// Bài tập: Tính hóa đơn mua hàng

// Thuế VAT 10%
const THUE_VAT: number = 0.1;

// Sản phẩm 1: Áo thun - thành tiền = giá nhân số lượng
const giaSP1: number = 150000;
const soLuongSP1: number = 2;
const thanhTienSP1: number = giaSP1 * soLuongSP1;

// Sản phẩm 2: Quần jeans - kiểu dữ liệu là number, tính thành tiền
const giaSP2: number = 350000;
const soLuongSP2: number = 1;
const thanhTienSP2: number = giaSP2 * soLuongSP2;

// Sản phẩm 3: Giày thể thao - số lượng là 1, tính thành tiền
const giaSP3: number = 500000;
const soLuongSP3: number = 1;
const thanhTienSP3: number = giaSP3 * soLuongSP3;

// Tính tổng tiền hàng (cộng thành tiền 3 sản phẩm)
const tongTienHang: number = thanhTienSP1 + thanhTienSP2 + thanhTienSP3;

// Tính thuế VAT - nhân tổng tiền hàng với thuế suất
const tienThue: number = tongTienHang * THUE_VAT;

// Giảm giá
const giamGia: number = 50000;

// Tính tổng thanh toán = tổng tiền hàng + thuế - giảm giá
const tongThanhToan: number = tongTienHang + tienThue - giamGia;

// Tính trung bình mỗi sản phẩm (tổng số lượng = 2 + 1 + 1 = 4)
const tongSoLuong: number = soLuongSP1 + soLuongSP2 + soLuongSP3;
const trungBinhMoiSP: number = Math.round(tongTienHang / tongSoLuong);

// In hóa đơn - điền đúng tên biến vào từng dòng
console.log("=== HÓA ĐƠN MUA HÀNG ===");
console.log("SP1 - Áo thun:", giaSP1, "x", soLuongSP1, "=", thanhTienSP1);
console.log("SP2 - Quần jeans:", giaSP2, "x", soLuongSP2, "=", thanhTienSP2);
console.log("SP3 - Giày thể thao:", giaSP3, "x", soLuongSP3, "=", thanhTienSP3);
console.log("--- Tính toán ---");
console.log("Tổng tiền hàng:", tongTienHang);
console.log("Thuế VAT (10%):", tienThue);
console.log("Giảm giá:", giamGia);
console.log("Tổng thanh toán:", tongThanhToan);
console.log("Trung bình mỗi sản phẩm:", trungBinhMoiSP);