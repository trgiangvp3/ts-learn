// Bài tập: Tạo hóa đơn mua hàng

// 1. Thông tin cửa hàng - điền tên "Siêu thị MiniMart"
const tenCuaHang: string = "Siêu thị MiniMart";

// 2. Thông tin sản phẩm - điền tên, đơn giá và số lượng
const sanPham: string = "Sữa tươi";
const donGia: number = 32000;
const soLuong: number = 5;

// 3. Tính toán - tổng tiền bằng đơn giá nhân số lượng, giảm giá 5%, thanh toán sau giảm
const tongTien: number = donGia * soLuong;
const giamGia: number = tongTien * 0.05;
const thanhToan: number = tongTien - giamGia;

// 4. In hóa đơn bằng template string - chèn biến vào vị trí ${___}
console.log(`============================`);
console.log(`   ${tenCuaHang}`);
console.log(`============================`);
console.log(`Sản phẩm: ${sanPham}`);
console.log(`Đơn giá: ${donGia} VNĐ`);
console.log(`Số lượng: ${soLuong}`);
console.log(`----------------------------`);
console.log(`Tổng tiền: ${tongTien} VNĐ`);
console.log(`Giảm giá (5%): ${giamGia} VNĐ`);
console.log(`Thanh toán: ${thanhToan} VNĐ`);
console.log(`============================`);
console.log(`Cảm ơn quý khách!`);