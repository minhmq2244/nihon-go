# KẾ HOẠCH TRIỂN KHAI (IMPLEMENTATION PLAN)
## Dự án: Nihon-App — Tách `cd00` thành Bài 12, 13, 14, 15 Độc lập

- **Giai đoạn:** Ca 1 (BA / PM)
- **Ngày lập:** 02/12/2026
- **Trạng thái:** Chờ User duyệt (Chốt chặn 1)

---

## Các Bước Thực hiện
1. **Ca 1 (BA/PM — Hiện tại):** Hoàn thiện `docs/brief.md` & `docs/plan.md` → **Chờ User gõ "DUYỆT" (Chốt 1)**.
2. **Ca 2 (UI/UX):** Cập nhật `docs/design-system.md` mô tả hiển thị 4 card `Bài 12`, `Bài 13`, `Bài 14`, `Bài 15` trong `Review.tsx` → **Chờ User gõ "DUYỆT" (Chốt 2)**.
3. **Ca 3 (Dev):**
   - Tạo module `scripts/content/splitN5Bridge.ts`: nhận dữ liệu biên dịch của `cd00` (unit + kaiwa) và tách chuẩn xác thành 4 `Unit` độc lập `b12`, `b13`, `b14`, `b15` (`kind: 'bai'`, `num: 12..15`, `vol: 3` hoặc gắn nhóm Ôn tập `Bài 12–15`, rebuild lại `practice` cho từng bài).
   - Tích hợp `splitN5Bridge.ts` vào `scripts/build-content.ts`: ghi `public/data/unit/b12.json`..`b15.json` và đưa `b12..b15` vào `index.json` thay cho `cd00`.
   - Cập nhật `src/pages/Review.tsx`: thay khối `bridgeUnit` 1 card bằng lưới 4 card `Bài 12`, `Bài 13`, `Bài 14`, `Bài 15` dưới tiêu đề **`Hoàn tất N5 (Bài 12–15)`**.
   - Cập nhật `src/pages/UnitPage.tsx` & `src/pages/Home.tsx`: mọi bài `kind === 'bai'` (`b01..b15`) khi bấm quay lại đều dẫn về `/review` (`← Ôn tập N5 (Bài 1–15)`).
4. **Ca 4 (QA/QC):**
   - Bổ sung unit test xác minh `b12..b15` được sinh đầy đủ các phần (`vocab`, `kanji`, `grammarPoints`, `readings`, `listenings`, `dialogues`, `speaking`, `practice`).
   - Chạy `npm run lint`, `npx tsc -b`, `npm test`, `npm run build`, commit và push lên `origin/main`.
