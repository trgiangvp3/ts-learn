// === GIẢ LẬP PLAYWRIGHT TEST ===

// Bước 1: Tạo các hàm giả lập
async function goto(url: string): Promise<void> {
  console.log(`🌐 Truy cập: ${url}`);
  await new Promise(r => setTimeout(r, 50));
}

// Hàm giả lập nhập dữ liệu vào ô input theo selector
async function fill(selector: string, value: string): Promise<void> {
  console.log(`✏️ Nhập "${value}" vào ${selector}`);
  await new Promise(r => setTimeout(r, 50));
}

// Hàm giả lập click vào phần tử theo selector
async function click(selector: string): Promise<void> {
  console.log(`🖱️ Click: ${selector}`);
  await new Promise(r => setTimeout(r, 50));
}

function expect(actual: string, expected: string): void {
  if (actual === expected) {
    console.log(`✅ PASS: "${actual}" === "${expected}"`);
  } else {
    throw new Error(`❌ FAIL: "${actual}" !== "${expected}"`);
  }
}

// Bước 2: Viết test cases
async function testTimKiem(): Promise<void> {
  console.log('\n📋 Test: Tìm kiếm sản phẩm');
  console.log('─'.repeat(40));

  // Truy cập trang tìm kiếm
  await goto("https://shop.com/search");
  // Nhập từ khóa "laptop" vào ô tìm kiếm
  await fill("#search-input", "laptop");
  // Bấm nút tìm kiếm
  await click("#btn-search");
  // Kiểm tra kết quả tìm kiếm
  expect("Tìm thấy 5 sản phẩm", "Tìm thấy 5 sản phẩm");
  console.log("🎉 Test PASSED!");
}

async function testThemGioHang(): Promise<void> {
  console.log('\n📋 Test: Thêm vào giỏ hàng');
  console.log('─'.repeat(40));

  // Truy cập trang sản phẩm
  await goto("https://shop.com/product/1");
  // Bấm nút thêm vào giỏ hàng
  await click("#btn-add-cart");
  // Kiểm tra thông báo thành công
  expect("Đã thêm vào giỏ hàng", "Đã thêm vào giỏ hàng");
  console.log("🎉 Test PASSED!");
}

// Bước 3: Chạy tất cả tests
async function runAllTests(): Promise<void> {
  console.log('🎭 BẮT ĐẦU CHẠY PLAYWRIGHT TESTS');
  console.log('='.repeat(40));

  // Mảng chứa các test case với tên và hàm tương ứng
  const tests = [
    { name: "Tìm kiếm sản phẩm", fn: testTimKiem },
    { name: "Thêm vào giỏ hàng", fn: testThemGioHang },
  ];

  // Biến đếm số test đạt
  let passed = 0;

  // Chạy từng test và đếm kết quả
  for (const test of tests) {
    try {
      await test.fn();
      passed++;
    } catch (error) {
      if (error instanceof Error) {
        console.log(error.message);
      }
    }
  }

  console.log('\n' + '='.repeat(40));
  console.log(`📊 Kết quả: ${passed}/${tests.length} tests passed`);
}

runAllTests();
