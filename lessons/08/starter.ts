// Hàm hỗ trợ cho async (có sẵn, không cần sửa)
const cho = (ms: number): Promise<void> => new Promise(resolve => setTimeout(resolve, ms));

// === Bài 1: Chuyển function thường thành arrow function ===
// Chuyển function dưới đây thành arrow function (gán cho const)
// Giữ nguyên default parameter thueSuat = 10

// TODO: Chuyển thành arrow function
function tinhThueSuat(thuNhap: number, thueSuat: number = 10): number {
  return thuNhap * thueSuat / 100;
}

console.log("Thuế 10% của 15000000: " + tinhThueSuat(15000000));
console.log("Thuế 20% của 30000000: " + tinhThueSuat(30000000, 20));

// === Bài 2: Arrow function với filter và map ===
const diemSo = [3, 7, 5, 9, 2, 8, 6];

// TODO: Dùng .filter() với arrow function để lọc điểm >= 5
// TODO: Dùng .map() với arrow function để tạo mảng chuỗi "Điểm: X"
// Kết hợp thành 1 chuỗi cách nhau bởi ", "

console.log("Điểm đậu: " + /* TODO: điền kết quả filter + map + join */);

// === Bài 3: Async arrow function ===
// TODO: Viết async arrow function 'layDuLieu'
// - Nhận tham số: ten (string)
// - await cho(100) để mô phỏng tải dữ liệu
// - Trả về: "Dữ liệu của " + ten + " đã tải xong"

const main = async () => {
  // TODO: Gọi layDuLieu("Playwright") và in kết quả
};

main();