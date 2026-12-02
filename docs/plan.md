# KẾ HOẠCH TRIỂN KHAI (IMPLEMENTATION PLAN)
## Dự án: Nihon-App — Hội thoại ~30 Lượt Đối Qua Đối Lại (`cd01`, `cd02`)

- **Giai đoạn:** Ca 1 & Ca 2
- **Ngày lập:** 02/12/2026
- **Trạng thái:** Chờ User duyệt

---

## Các Bước Thực hiện
1. **Mở rộng `content/generated/cd01.md`:**
   - `L16`–`L19`: mỗi bài **12–15 câu** (bài giảng mở đầu tiết, chữa bài tập & ngữ pháp, dặn thi/tín chỉ/chuyên cần, nói chuyện giờ giải lao).
   - `D01` (Giờ ra chơi với bạn Nhật) & `D02` (Hỏi bài thầy giáo sau tiết học): mỗi hội thoại **30 lượt đối qua đối lại**, đủ câu hỏi, giải thích, xác nhận, đổi lịch/hẹn học nhóm, kèm `@@` dạng lịch sự và `### REFLEX`.
2. **Mở rộng `content/generated/cd02.md`:**
   - `L15`–`L17`: mỗi bài **12–15 câu** (Konbini, siêu thị buổi tối săn đồ giảm giá, thử đồ & đổi size).
   - `D01` (Đi Konbini cùng bạn & thanh toán quầy thu ngân) & `D02` (Siêu thị & đổi trả/sửa gấu quần áo): mỗi hội thoại **30 lượt đối qua đối lại**, kèm `@@` và `### REFLEX`.
3. **Đồng bộ 100% Từ vựng trong `content/source/tap4.md`:**
   - Bổ sung đầy đủ mọi từ mới phát sinh trong kịch bản 30 lượt vào mục `2.5` của `cd01` và `cd02`.
4. **QA/QC & Push:**
   - Cập nhật `scripts/content/dot1Coverage.test.ts` kiểm tra `lines.length >= 28` cho `D01`, `D02` và `>= 12` cho `L16..L19` / `L15..L17` + 100% vocab coverage.
   - Chạy `npm run content`, `npm run lint`, `npx tsc -b`, `npm test`, `npm run build` và push `origin/main`.
