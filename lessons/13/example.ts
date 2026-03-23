// === GIẢ LẬP PLAYWRIGHT TEST ===

// Giả lập các hàm Playwright
async function goto(url: string): Promise<void> {
  console.log(`🌐 Truy cập: ${url}`);
  await new Promise(r => setTimeout(r, 100));
}

async function fill(selector: string, value: string): Promise<void> {
  console.log(`✏️ Nhập "${value}" vào ${selector}`);
  await new Promise(r => setTimeout(r, 50));
}

async function click(selector: string): Promise<void> {
  console.log(`🖱️ Click: ${selector}`);
  await new Promise(r => setTimeout(r, 50));
}

function expect(actual: string, expected: string): void {
  if (actual === expected) {
    console.log(`✅ PASS: "${actual}" === "${expected}"`);
  } else {
    console.log(`❌ FAIL: "${actual}" !== "${expected}"`);
  }
}

// Test: Đăng nhập thành công
async function testDangNhap(): Promise<void> {
  console.log('\n📋 Test: Đăng nhập thành công');
  console.log('─'.repeat(40));

  try {
    await goto('https://myapp.com/login');
    await fill('#username', 'admin');
    await fill('#password', 'secret123');
    await click('#btn-login');

    // Giả lập kết quả
    const welcomeText = 'Xin chào, admin!';
    expect(welcomeText, 'Xin chào, admin!');

    console.log('🎉 Test PASSED!');
  } catch (error) {
    console.log(`💥 Test FAILED: ${error}`);
  }
}

// Test: Đăng nhập thất bại
async function testDangNhapThatBai(): Promise<void> {
  console.log('\n📋 Test: Đăng nhập thất bại');
  console.log('─'.repeat(40));

  try {
    await goto('https://myapp.com/login');
    await fill('#username', 'wrong');
    await fill('#password', 'wrong');
    await click('#btn-login');

    const errorMsg = 'Sai tên đăng nhập hoặc mật khẩu';
    expect(errorMsg, 'Sai tên đăng nhập hoặc mật khẩu');

    console.log('🎉 Test PASSED!');
  } catch (error) {
    console.log(`💥 Test FAILED: ${error}`);
  }
}

// Chạy tất cả tests
async function runAllTests(): Promise<void> {
  console.log('🎭 BẮT ĐẦU CHẠY PLAYWRIGHT TESTS');
  console.log('='.repeat(40));

  const tests = [
    { name: 'Đăng nhập thành công', fn: testDangNhap },
    { name: 'Đăng nhập thất bại', fn: testDangNhapThatBai },
  ];

  let passed = 0;
  for (const test of tests) {
    await test.fn();
    passed++;
  }

  console.log('\n' + '='.repeat(40));
  console.log(`📊 Kết quả: ${passed}/${tests.length} tests passed`);
}

runAllTests();