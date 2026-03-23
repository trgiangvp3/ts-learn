// === ASYNC / AWAIT - BÀI HỌC QUAN TRỌNG NHẤT ===

// Hàm mô phỏng tác vụ tốn thời gian (giống gọi API hoặc thao tác trình duyệt)
function moPhong(tenTacVu: string, ms: number): Promise<string> {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(tenTacVu + " - hoàn thành!");
    }, ms);
  });
}

// Hàm mô phỏng lỗi
function moPhongLoi(tenTacVu: string): Promise<string> {
  return new Promise((_, reject) => {
    setTimeout(() => {
      reject("Lỗi: " + tenTacVu + " thất bại!");
    }, 100);
  });
}

// === VÍ DỤ 1: Async/await cơ bản ===
async function viDu1() {
  console.log("=== VÍ DỤ 1: Cơ bản ===");
  console.log("Bắt đầu gọi món...");

  const mon1 = await moPhong("Nấu phở", 300);
  console.log(mon1);

  const mon2 = await moPhong("Pha trà đá", 100);
  console.log(mon2);

  console.log("Ăn xong!");
}

// === VÍ DỤ 2: Nhiều await liên tiếp (mô phỏng Playwright) ===
async function viDu2() {
  console.log("\n=== VÍ DỤ 2: Mô phỏng test Playwright ===");

  const b1 = await moPhong("Mở trình duyệt", 200);
  console.log("Bước 1: " + b1);

  const b2 = await moPhong("Vào trang login", 150);
  console.log("Bước 2: " + b2);

  const b3 = await moPhong("Nhập username", 100);
  console.log("Bước 3: " + b3);

  const b4 = await moPhong("Click đăng nhập", 100);
  console.log("Bước 4: " + b4);

  console.log("Test PASSED!");
}

// === VÍ DỤ 3: Xử lý lỗi async ===
async function viDu3() {
  console.log("\n=== VÍ DỤ 3: Xử lý lỗi ===");
  try {
    const ketQua = await moPhongLoi("Tìm nút Submit");
    console.log(ketQua);
  } catch (error) {
    console.log("Đã bắt lỗi: " + error);
    console.log("Thực hiện chụp screenshot để debug...");
  }
}

// Chạy tất cả ví dụ tuần tự
async function chayTatCa() {
  await viDu1();
  await viDu2();
  await viDu3();
  console.log("\nHoàn thành tất cả ví dụ!");
}

chayTatCa();