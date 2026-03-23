// === GIẢ LẬP PLAYWRIGHT TEST ===

// Bước 1: Tạo các hàm giả lập
async function goto(url: string): Promise<void> {
  console.log(`🌐 Truy cập: ${url}`);
  await new Promise(r => setTimeout(r, 50));
}

// TODO: Tạo hàm fill(selector, value)


// TODO: Tạo hàm click(selector)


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

  // TODO: Viết các bước test
  // - goto trang search
  // - fill ô tìm kiếm với "laptop"
  // - click nút tìm kiếm
  // - expect kết quả
}

async function testThemGioHang(): Promise<void> {
  console.log('\n📋 Test: Thêm vào giỏ hàng');
  console.log('─'.repeat(40));

  // TODO: Viết các bước test
  // - goto trang sản phẩm
  // - click nút thêm giỏ hàng
  // - expect thông báo thành công
}

// Bước 3: Chạy tất cả tests
async function runAllTests(): Promise<void> {
  console.log('🎭 BẮT ĐẦU CHẠY PLAYWRIGHT TESTS');
  console.log('='.repeat(40));

  // TODO: Chạy từng test và đếm kết quả
}

runAllTests();