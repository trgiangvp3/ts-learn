// Bài 1: Kiểm tra email
function kiemTraEmail(email: string): string {
  // Kiểm tra email có chứa ký tự '@' không, nếu không thì ném lỗi
  if (!email.includes('@')) {
    throw new Error("Email phải chứa @");
  }
  // Kiểm tra email có chứa dấu '.' không, nếu không thì ném lỗi
  if (!email.includes('.')) {
    throw new Error("Email phải chứa tên miền");
  }
  // Nếu hợp lệ thì trả về chuỗi xác nhận
  return "Email hợp lệ: " + email;
}

// Bài 2: Kiểm tra điểm số
function kiemTraDiemSo(diem: number): string {
  // Kiểm tra điểm âm, ném lỗi nếu nhỏ hơn 0
  if (diem < 0) {
    throw new Error("Điểm không thể âm");
  }
  // Kiểm tra điểm quá lớn, ném lỗi nếu lớn hơn 10
  if (diem > 10) {
    throw new Error("Điểm không thể lớn hơn 10");
  }
  // Phân loại xếp hạng dựa trên điểm số
  if (diem >= 8) return "Giỏi";
  if (diem >= 6.5) return "Khá";
  if (diem >= 5) return "Trung bình";
  return "Yếu";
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
