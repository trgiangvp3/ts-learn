// Bài tập: Hệ thống tính phí gửi xe

const loaiXe: string = "oto";
const soGio: number = 3;
const laVIP: boolean = true;

// Tính phí theo loại xe
let phiMoiGio: number = 0;

// Điền chuỗi so sánh: "xedap" cho xe đạp, "xemay" cho xe máy, "oto" cho ô tô
if (loaiXe === "xedap") {
  phiMoiGio = 3000;
} else if (loaiXe === "xemay") {
  // Xe máy phí 5000 đồng mỗi giờ
  phiMoiGio = 5000;
} else if (loaiXe === "oto") {
  // Ô tô phí 15000 đồng mỗi giờ
  phiMoiGio = 15000;
} else {
  console.log("Loại xe không hợp lệ");
}

// Tính tổng phí = phí mỗi giờ nhân số giờ
let tongPhi: number = phiMoiGio * soGio;

// Giảm giá cho VIP - nếu là VIP thì giảm 50% (nhân 0.5)
if (laVIP) {
  tongPhi = tongPhi * 0.5;
}

// In kết quả - điền đúng tên biến vào template string
console.log(`Loại xe: ${loaiXe}`);
console.log(`Số giờ: ${soGio}`);
console.log(`VIP: ${laVIP ? "Có" : "Không"}`);
console.log(`Tổng phí: ${tongPhi} VNĐ`);