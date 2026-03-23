// Bài tập: Tính hóa đơn mua hàng

// Thuế VAT 10%
const THUE_VAT: number = 0.1;

// Sản phẩm 1: Áo thun
const giaSP1: number = 150000;
const soLuongSP1: number = 2;
const thanhTienSP1: number = ___ * ___;

// Sản phẩm 2: Quần jeans
const giaSP2: number = 350000;
const soLuongSP2: ___ = 1;
const thanhTienSP2: number = ___ * ___;

// Sản phẩm 3: Giày thể thao
const giaSP3: number = 500000;
const soLuongSP3: number = ___;
const thanhTienSP3: number = ___ * ___;

// Tính tổng tiền hàng (cộng thành tiền 3 sản phẩm)
const tongTienHang: number = ___ + ___ + ___;

// Tính thuế VAT
const tienThue: number = tongTienHang * ___;

// Giảm giá
const giamGia: number = 50000;

// Tính tổng thanh toán = tổng tiền hàng + thuế - giảm giá
const tongThanhToan: number = ___ + ___ - ___;

// Tính trung bình mỗi sản phẩm (tổng số lượng = 2 + 1 + 1 = 4)
const tongSoLuong: number = soLuongSP1 + soLuongSP2 + soLuongSP3;
const trungBinhMoiSP: number = Math.round(___ / ___);

// In hóa đơn
console.log("=== HÓA ĐƠN MUA HÀNG ===");
console.log("SP1 - Áo thun:", giaSP1, "x", soLuongSP1, "=", ___);
console.log("SP2 - Quần jeans:", giaSP2, "x", soLuongSP2, "=", ___);
console.log("SP3 - Giày thể thao:", giaSP3, "x", soLuongSP3, "=", ___);
console.log("--- Tính toán ---");
console.log("Tổng tiền hàng:", ___);
console.log("Thuế VAT (10%):", ___);
console.log("Giảm giá:", ___);
console.log("Tổng thanh toán:", ___);
console.log("Trung bình mỗi sản phẩm:", ___);
