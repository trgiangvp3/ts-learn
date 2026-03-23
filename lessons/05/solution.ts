// Bài tập: Quản lý danh sách học sinh và điểm

// 1. Tạo mảng tên học sinh - điền 4 tên: "An", "Bình", "Cường", "Dung"
const hocSinh: string[] = ["An", "Bình", "Cường", "Dung"];

// 2. Tạo mảng điểm thi tương ứng - điền 4 điểm: 8.5, 4, 9, 6.5
const diemThi: number[] = [8.5, 4, 9, 6.5];

// 3. In bảng điểm - dùng thuộc tính length để lấy độ dài mảng
console.log("=== BẢNG ĐIỂM ===");
for (let i = 0; i < hocSinh.length; i++) {
  // Điền tên mảng hocSinh và diemThi để truy cập phần tử theo chỉ số
  console.log(`${i + 1}. ${hocSinh[i]}: ${diemThi[i]} điểm`);
}

// 4. Tính điểm trung bình - cộng dồn từng phần tử diemThi
let tongDiem: number = 0;
for (let i = 0; i < diemThi.length; i++) {
  tongDiem += diemThi[i];
}
// Chia tổng điểm cho số lượng phần tử (dùng thuộc tính length)
const diemTB: number = tongDiem / diemThi.length;
console.log(`\nĐiểm trung bình: ${diemTB}`);

// 5. Lọc học sinh đạt (điểm >= 5) - ngưỡng đạt là 5
const diemDat: number[] = diemThi.filter(d => d >= 5);

// 6. In kết quả - dùng thuộc tính length để đếm số phần tử
console.log(`Số học sinh đạt: ${diemDat.length}/${hocSinh.length}`);