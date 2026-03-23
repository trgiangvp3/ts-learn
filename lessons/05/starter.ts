// Bài tập: Quản lý danh sách học sinh và điểm

// 1. Tạo mảng tên học sinh
const hocSinh: string[] = [___, ___, ___, ___];

// 2. Tạo mảng điểm thi tương ứng
const diemThi: number[] = [___, ___, ___, ___];

// 3. In bảng điểm
console.log("=== BẢNG ĐIỂM ===");
for (let i = 0; i < hocSinh.___; i++) {
  console.log(`${i + 1}. ${___[i]}: ${___[i]} điểm`);
}

// 4. Tính điểm trung bình
let tongDiem: number = 0;
for (let i = 0; i < diemThi.length; i++) {
  tongDiem += ___[i];
}
const diemTB: number = ___ / diemThi.___;
console.log(`\nĐiểm trung bình: ${___}`);

// 5. Lọc học sinh đạt (điểm >= 5)
const diemDat: number[] = diemThi.filter(d => d >= ___);

// 6. In kết quả
console.log(`Số học sinh đạt: ${diemDat.___}/${hocSinh.___}`);