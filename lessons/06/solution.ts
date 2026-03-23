// Bài tập: Quản lý thông tin lớp học

// 1. Tạo interface
// Điền kiểu dữ liệu cho các thuộc tính: ten là string, tuoi và diem là number
interface HocSinh {
  ten: string;
  tuoi: number;
  diem: number;
}

// 2. Tạo mảng học sinh
// Điền tuổi và điểm cho từng học sinh theo đề bài
const dsHocSinh: HocSinh[] = [
  { ten: "Mai", tuoi: 16, diem: 8.5 },
  { ten: "Hùng", tuoi: 17, diem: 6 },
  { ten: "Lan", tuoi: 16, diem: 9.2 }
];

// 3. In thông tin từng học sinh
// Duyệt mảng dsHocSinh và truy cập các thuộc tính ten, tuoi, diem
console.log("=== DANH SÁCH LỚP ===");
for (const hs of dsHocSinh) {
  console.log(`${hs.ten} - ${hs.tuoi} tuổi - Điểm: ${hs.diem}`);
}

// 4. Tìm học sinh điểm cao nhất
// So sánh điểm của từng học sinh với học sinh giỏi nhất hiện tại
let hsGioiNhat: HocSinh = dsHocSinh[0];
for (const hs of dsHocSinh) {
  if (hs.diem > hsGioiNhat.diem) {
    hsGioiNhat = hs;
  }
}

// 5. Destructuring và in kết quả
// Dùng destructuring để tách các thuộc tính từ hsGioiNhat
const { ten, tuoi, diem } = hsGioiNhat;
console.log(`\nHọc sinh giỏi nhất: ${ten}, ${tuoi} tuổi, điểm ${diem}`);
