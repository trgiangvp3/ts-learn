// ============================================
// MODULE: userUtils.ts
// export { taoUser, formatUser };
// ============================================
function taoUser(ten: string, tuoi: number): { ten: string; tuoi: number; role: string } {
  // return object { ten, tuoi, role: "user" }

}

function formatUser(user: { ten: string; tuoi: number; role: string }): string {
  // return "[ten] - [tuoi] tuổi - [role]"

}

// ============================================
// MODULE: arrayUtils.ts
// export { timMax, tinhTrungBinh };
// ============================================
function timMax(mang: number[]): number {
  // Tìm số lớn nhất trong mảng

}

function tinhTrungBinh(mang: number[]): number {
  // Tính trung bình cộng

}

// ============================================
// MAIN: app.ts
// import { taoUser, formatUser } from './userUtils';
// import { timMax, tinhTrungBinh } from './arrayUtils';
// ============================================
console.log("=== User Utils ===");
const user1 = taoUser("Minh", 25);
console.log(formatUser(user1));

const user2 = taoUser("Lan", 30);
console.log(formatUser(user2));

console.log("\n=== Array Utils ===");
const diemSo: number[] = [7, 9, 5, 8, 10];
console.log("Điểm cao nhất: " + timMax(diemSo));
console.log("Điểm trung bình: " + tinhTrungBinh(diemSo));