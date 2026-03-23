// ============================
// BÀI 5: Object
// ============================

// --- 1. Tạo object đơn giản ---
const dienThoai = {
  ten: "Samsung Galaxy S24",
  gia: 22000000,
  mau: "Tím",
  conHang: true
};

console.log("=== THÔNG TIN SẢN PHẨM ===");
console.log(`Tên: ${dienThoai.ten}`);
console.log(`Giá: ${dienThoai.gia.toLocaleString()} VNĐ`);
console.log(`Màu: ${dienThoai.mau}`);
console.log(`Còn hàng: ${dienThoai.conHang ? "Có" : "Hết"}`);

// --- 2. Object với interface ---
interface NhanVien {
  maNV: string;
  hoTen: string;
  phongBan: string;
  luong: number;
  laQuanLy: boolean;
}

const nv: NhanVien = {
  maNV: "NV001",
  hoTen: "Lê Thị Hương",
  phongBan: "Kỹ thuật",
  luong: 20000000,
  laQuanLy: false
};

console.log(`\n=== NHÂN VIÊN ===`);
console.log(`${nv.maNV} - ${nv.hoTen}`);
console.log(`Phòng: ${nv.phongBan}`);
console.log(`Chức vụ: ${nv.laQuanLy ? "Quản lý" : "Nhân viên"}`);

// --- 3. Object lồng nhau ---
interface DonHang {
  maDon: string;
  khachHang: {
    ten: string;
    sdt: string;
  };
  sanPham: string;
  soLuong: number;
  donGia: number;
}

const donHang: DonHang = {
  maDon: "DH2024001",
  khachHang: {
    ten: "Nguyễn Minh Tuấn",
    sdt: "0912345678"
  },
  sanPham: "Tai nghe Bluetooth",
  soLuong: 2,
  donGia: 450000
};

console.log(`\n=== ĐƠN HÀNG ===`);
console.log(`Mã đơn: ${donHang.maDon}`);
console.log(`Khách: ${donHang.khachHang.ten} (${donHang.khachHang.sdt})`);
console.log(`SP: ${donHang.sanPham} x${donHang.soLuong}`);
console.log(`Thành tiền: ${donHang.soLuong * donHang.donGia} VNĐ`);

// --- 4. Destructuring ---
const { maDon, sanPham, soLuong, donGia } = donHang;
const { ten: tenKH, sdt } = donHang.khachHang;
console.log(`\n--- Sau destructuring ---`);
console.log(`Đơn ${maDon}: ${tenKH} mua ${sanPham}`);

// --- 5. Mảng các object ---
interface MonAn {
  ten: string;
  gia: number;
  loai: string;
}

const thucDon: MonAn[] = [
  { ten: "Phở bò", gia: 45000, loai: "Món chính" },
  { ten: "Gỏi cuốn", gia: 25000, loai: "Khai vị" },
  { ten: "Chè đậu", gia: 15000, loai: "Tráng miệng" },
  { ten: "Bún chả", gia: 40000, loai: "Món chính" }
];

console.log(`\n=== THỰC ĐƠN ===`);
for (const mon of thucDon) {
  console.log(`${mon.ten} (${mon.loai}): ${mon.gia} VNĐ`);
}

// Lọc món chính
const monChinh = thucDon.filter(m => m.loai === "Món chính");
console.log(`\nSố món chính: ${monChinh.length}`);