// === TRY / CATCH — XỬ LÝ LỖI ===

// === Ví dụ 1: Try/catch cơ bản ===
console.log("=== VÍ DỤ 1: Cơ bản ===");

function chia(a: number, b: number): number {
  if (b === 0) {
    throw new Error("Không thể chia cho 0!");
  }
  return a / b;
}

try {
  console.log("10 / 2 = " + chia(10, 2));
  console.log("10 / 0 = " + chia(10, 0)); // Lỗi ở đây!
  console.log("Dòng này không bao giờ chạy");
} catch (error) {
  if (error instanceof Error) {
    console.log("Bắt lỗi: " + error.message);
  }
}

// === Ví dụ 2: Finally luôn chạy ===
console.log("\n=== VÍ DỤ 2: Finally ===");

function kiemTraTuoi(tuoi: number): string {
  if (tuoi < 0) throw new Error("Tuổi không thể âm!");
  if (tuoi > 150) throw new Error("Tuổi không hợp lệ!");
  return tuoi >= 18 ? "Đủ tuổi" : "Chưa đủ tuổi";
}

try {
  console.log(kiemTraTuoi(25));
  console.log(kiemTraTuoi(-5));
} catch (error) {
  if (error instanceof Error) {
    console.log("Lỗi: " + error.message);
  }
} finally {
  console.log("Kiểm tra hoàn tất.");
}

// === Ví dụ 3: Xử lý nhiều tình huống lỗi ===
console.log("\n=== VÍ DỤ 3: Validation ===");

function dangKyTaiKhoan(username: string, password: string): string {
  if (username.length < 3) {
    throw new Error("Username phải có ít nhất 3 ký tự");
  }
  if (password.length < 6) {
    throw new Error("Password phải có ít nhất 6 ký tự");
  }
  return "Đăng ký thành công: " + username;
}

// Thử đăng ký hợp lệ
try {
  const kq1 = dangKyTaiKhoan("admin", "123456");
  console.log(kq1);
} catch (error) {
  if (error instanceof Error) console.log("Lỗi: " + error.message);
}

// Thử đăng ký với password ngắn
try {
  const kq2 = dangKyTaiKhoan("admin", "123");
  console.log(kq2);
} catch (error) {
  if (error instanceof Error) console.log("Lỗi: " + error.message);
}

// Thử đăng ký với username ngắn
try {
  const kq3 = dangKyTaiKhoan("ab", "123456");
  console.log(kq3);
} catch (error) {
  if (error instanceof Error) console.log("Lỗi: " + error.message);
}