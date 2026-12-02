# KẾ HOẠCH TRIỂN KHAI (IMPLEMENTATION PLAN)
## Dự án: Nihon-App — Tổng ôn Bài 1–11 & Giáo trình Nghe – Phản xạ Chuẩn Sách Giáo Khoa

- **Giai đoạn:** Ca 1 (BA / PM)
- **Ngày lập:** 02/12/2026
- **Trạng thái:** Chờ User duyệt (Chốt chặn 1)

---

## 1. Chiến lược Nhánh & Quản lý Nguồn Dữ liệu
- Phát triển trên nhánh tính năng sạch tách từ `main` hiện tại (`3468a00` + fix `FocusDeck.tsx`), chỉ merge/push lên `main` sau khi Ca 4 QA/QC đạt 100%.
- Tận dụng pipeline biên dịch sẵn có (`scripts/build-content.ts` + `content/source/` + `content/generated/` + `scripts/content/coverage.ts`) kết hợp schema mở rộng cho dữ liệu hội thoại khẩu ngữ & nghe giảng trên lớp để:
  - Không làm vỡ dữ liệu hay tiến độ `localStorage` của Bài 1–11.
  - Tự động hóa kiểm tra **100% từ mới trong bài nghe/hội thoại có mặt trong Từ vựng của bài**.

---

## 2. Các Giai đoạn Thực hiện

### Ca 1 (BA / PM — Hiện tại)
- Hoàn thiện `docs/brief.md` và `docs/plan.md`.
- **Chốt chặn 1:** Chờ User gõ **"DUYỆT"**.

### Ca 2 (UI / UX)
- Lập `docs/design-system.md` quy định chi tiết:
  - Giao diện chuẩn sách giáo khoa cho `Tổng ôn Bài 1–11` (3 tab: Ngữ pháp sơ đồ, Kanji 120 thẻ, Từ vựng tìm kiếm/lọc).
  - Bố cục `Home` & `Units` chia 2 phần rõ ràng (Phần 1: Nền tảng & Tổng ôn; Phần 2: `Bài 1: Trường học & Lớp học`, `Bài 2: Konbini`, `Bài 3: Mua sắm` và các bài tiếp theo).
  - Trình nghe hội thoại 3 nấc, đánh dấu khẩu ngữ/thể ngắn vs lịch sự, popup tra từ trực tiếp từ kho Từ vựng của bài, và chế độ Phản xạ Nghe-Đáp ngay trong `UnitPage`.
- **Chốt chặn 2:** Chờ User gõ **"DUYỆT"**.

### Ca 3 (Dev) — Chia 4 Milestone rõ ràng
1. **Milestone 1 — Dữ liệu & Công cụ Kiểm tra Từ vựng (Content & Pipeline):**
   - Mở rộng `src/types.ts` và `scripts/content/` (nếu cần) để hỗ trợ: (a) bài nghe giảng trên lớp / thông báo 1 chiều, (b) thẻ khẩu ngữ/sắc thái (`nuanceNotes`, `casualForm` / `politeForm`), (c) script/test kiểm định **100% từ vựng trong hội thoại & bài nghe đều tồn tại trong Từ vựng của bài**.
   - Bổ sung & chuẩn hóa dữ liệu **Đợt 1** theo thứ tự ưu tiên ngầm:
     - **Bài 1: Trường học & Lớp học** (ưu tiên 1: nghe thầy cô giảng bài, giao bài tập, thông báo lịch thi, hỏi bài thầy cô + nói chuyện bạn bè với `そっか`, `そうなんだ`, thể ngắn).
     - **Bài 2: Konbini & Cửa hàng tiện lợi** (kính ngữ quầy thu ngân, thanh toán, hâm đồ, khẩu ngữ bạn đi cùng).
     - **Bài 3: Mua sắm & Siêu thị** (hỏi vị trí/size, đồ giảm giá, đổi trả, thanh toán).
   - Đồng bộ toàn bộ từ mới từ các bài nghe/hội thoại trên vào Từ vựng của từng bài.
2. **Milestone 2 — Khu Tổng ôn Bài 1–11 (`/tong-on`):**
   - Xây dựng trang tổng hợp 3 tab (Sơ đồ Ngữ pháp Bài 1–11 theo nhóm chức năng, 120 Kanji kèm lật thẻ, 765 Từ vựng có tìm kiếm & lọc).
3. **Milestone 3 — Nâng cấp Cấu trúc `Units`, `Home` & `Layout`:**
   - Cập nhật `Units.tsx` và `Home.tsx` theo phong cách chuẩn sách giáo khoa: nổi bật **Tổng ôn Bài 1–11** + danh sách Bài 1–11 ở Phần 1, và lộ trình sau Bài 11 bắt đầu bằng `Bài 1: Trường học & Lớp học`, `Bài 2: Konbini & Cửa hàng tiện lợi`, `Bài 3: Mua sắm & Siêu thị` ở Phần 2 (giữ các bài N4 tiếp theo ở phía sau).
4. **Milestone 4 — Nâng cấp Trải nghiệm Nghe – Hội thoại 3 nấc – Phản xạ trong `UnitPage`:**
   - Nâng cấp `ListeningTab` / `DialogueTab` (và giữ nguyên đầy đủ 9 phần học của bài) với tốc độ đọc `0.85x / 1.0x / 1.15x`, chế độ ẩn/hiện chữ 3 nấc, highlight khẩu ngữ, chạm từ xem nghĩa lấy trực tiếp từ Từ vựng của bài, và luyện phản xạ Nghe-Đáp 3–5 giây.

### Ca 4 (QA / QC)
- Chạy test kiểm định **100% Vocabulary Coverage** cho toàn bộ hội thoại & bài nghe Đợt 1.
- Chạy `npm run lint`, `npx tsc -b`, `npm test`, `npm run build`.
- Kiểm thử trình duyệt thực tế các luồng: Tổng ôn Bài 1–11, Học theo bài, Bài 1 Trường học (Nghe giảng + Hội thoại + Phản xạ + Chạm tra từ), Bài 2 Konbini, Bài 3 Mua sắm trên Desktop & Mobile.
