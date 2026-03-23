// Bài tập: Hệ thống tính phí gửi xe

const loaiXe: string = "oto";
const soGio: number = 3;
const laVIP: boolean = true;

// Tính phí theo loại xe
let phiMoiGio: number = 0;

if (loaiXe === ___) {
  phiMoiGio = 3000;
} else if (loaiXe === ___) {
  phiMoiGio = ___;
} else if (___ === "oto") {
  phiMoiGio = ___;
} else {
  console.log("Loại xe không hợp lệ");
}

// Tính tổng phí
let tongPhi: number = ___ * ___;

// Giảm giá cho VIP
if (___) {
  tongPhi = tongPhi * ___;
}

// In kết quả
console.log(`Loại xe: ${___}`);
console.log(`Số giờ: ${___}`);
console.log(`VIP: ${___ ? "Có" : "Không"}`);
console.log(`Tổng phí: ${___} VNĐ`);