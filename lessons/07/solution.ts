// Hàm hỗ trợ cho async (có sẵn, không cần sửa)
const cho = (ms: number): Promise<void> => new Promise(resolve => setTimeout(resolve, ms));

// === Bài 1: Chuyển function thường thành arrow function ===
// Chuyển từ function declaration sang arrow function gán cho const
const tinhThueSuat = (thuNhap: number, thueSuat: number = 10): number => thuNhap * thueSuat / 100;

console.log("Thuế 10% của 15000000: " + tinhThueSuat(15000000));
console.log("Thuế 20% của 30000000: " + tinhThueSuat(30000000, 20));

// === Bài 2: Arrow function với filter và map ===
const diemSo = [3, 7, 5, 9, 2, 8, 6];

// Dùng filter để lọc điểm >= 5, sau đó map để tạo chuỗi "Điểm: X", rồi join bằng ", "
console.log("Điểm đậu: " + diemSo.filter(d => d >= 5).map(d => `Điểm: ${d}`).join(", "));

// === Bài 3: Async arrow function ===
// Viết async arrow function: đợi 100ms rồi trả về chuỗi thông báo đã tải xong
const layDuLieu = async (ten: string): Promise<string> => {
  await cho(100);
  return "Dữ liệu của " + ten + " đã tải xong";
};

const main = async () => {
  // Gọi layDuLieu và in kết quả ra console
  const ketQua = await layDuLieu("Playwright");
  console.log(ketQua);
};

main();
