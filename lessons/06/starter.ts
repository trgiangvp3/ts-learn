// Bài tập: Quản lý thông tin lớp học

// 1. Tạo interface
interface HocSinh {
  ten: ___;
  tuoi: ___;
  diem: ___;
}

// 2. Tạo mảng học sinh
const dsHocSinh: HocSinh[] = [
  { ten: "Mai", tuoi: ___, diem: ___ },
  { ten: "Hùng", tuoi: ___, diem: ___ },
  { ten: "Lan", tuoi: ___, diem: ___ }
];

// 3. In thông tin từng học sinh
console.log("=== DANH SÁCH LỚP ===");
for (const hs of ___) {
  console.log(`${hs.___} - ${hs.___} tuổi - Điểm: ${hs.___}`);
}

// 4. Tìm học sinh điểm cao nhất
let hsGioiNhat: HocSinh = dsHocSinh[0];
for (const hs of dsHocSinh) {
  if (hs.___ > hsGioiNhat.___) {
    hsGioiNhat = ___;
  }
}

// 5. Destructuring và in kết quả
const { ten, tuoi, diem } = ___;
console.log(`\nHọc sinh giỏi nhất: ${___}, ${___} tuổi, điểm ${___}`);