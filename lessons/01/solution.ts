// Bài tập: Quản lý thông tin nhân viên

// 1. Tạo hằng số tên công ty - điền chuỗi "Tech Vietnam"
const TEN_CONG_TY: string = "Tech Vietnam";

// 2. Tạo hằng số mã nhân viên - kiểu dữ liệu là number
const MA_NHAN_VIEN: number = 1001;

// 3. Tạo biến tên nhân viên - điền tên "Lê Văn Cường"
let tenNhanVien: string = "Lê Văn Cường";

// 4. Tạo biến lương cơ bản - điền số 15000000
let luongCoBan: number = 15000000;

// 5. Tạo biến trạng thái làm việc - kiểu dữ liệu là boolean
let dangLamViec: boolean = true;

// 6. Tạo hằng số thuế thu nhập (10%) - điền giá trị 0.1
const THUE_THU_NHAP: number = 0.1;

// 7. Tính lương thực nhận - lương cơ bản nhân với thuế thu nhập
const luongThucNhan: number = luongCoBan - (luongCoBan * THUE_THU_NHAP);

// 8. In ra thông tin - điền đúng tên biến tương ứng
console.log("Công ty:", TEN_CONG_TY);
console.log("Mã NV:", MA_NHAN_VIEN);
console.log("Tên NV:", tenNhanVien);
console.log("Lương cơ bản:", luongCoBan);
console.log("Đang làm việc:", dangLamViec);
console.log("Thuế thu nhập:", THUE_THU_NHAP);
console.log("Lương thực nhận:", luongThucNhan);