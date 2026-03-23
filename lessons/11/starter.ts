// Bài 1: Kiểm tra email
function kiemTraEmail(email: string): string {
  // Nếu email không chứa '@' → throw Error
  // Nếu email không chứa '.' → throw Error
  // Nếu hợp lệ → return "Email hợp lệ: " + email

}

// Bài 2: Kiểm tra điểm số
function kiemTraDiemSo(diem: number): string {
  // Nếu diem < 0 → throw Error
  // Nếu diem > 10 → throw Error
  // >= 8: "Giỏi", >= 6.5: "Khá", >= 5: "Trung bình", < 5: "Yếu"

}

// Bài 3: Test với try/catch
// Test email hợp lệ
try {
  console.log(kiemTraEmail("test@gmail.com"));
} catch (error) {
  if (error instanceof Error) console.log("Lỗi: " + error.message);
}

// Test email thiếu @
try {
  console.log(kiemTraEmail("testgmail.com"));
} catch (error) {
  if (error instanceof Error) console.log("Lỗi: " + error.message);
}

// Test điểm hợp lệ
try {
  console.log("Điểm 8.5: " + kiemTraDiemSo(8.5));
} catch (error) {
  if (error instanceof Error) console.log("Lỗi: " + error.message);
}

// Test điểm âm
try {
  console.log("Điểm -3: " + kiemTraDiemSo(-3));
} catch (error) {
  if (error instanceof Error) console.log("Lỗi: " + error.message);
}