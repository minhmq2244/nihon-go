# DESIGN SYSTEM — BẢNG SO SÁNH NGỮ PHÁP DỄ LẪN ĐẶT NGAY TẠI CHỖ

- **Mã dự án:** NIHON-APP-GRAMMAR-INLINE-CMP-2026
- **Giai đoạn:** Ca 2 (UI / UX) — Chờ User DUYỆT (Chốt chặn 2)
- **Ngày lập:** 16/12/2026

---

## 1. Bảng màu & Token (`src/theme.css`)

Giữ nguyên 100% token màu Light/Dark hiện tại (`--bg`, `--surface`, `--surface2`, `--text`, `--dim`, `--border`, `--accent`, `--peach`, `--teal`).

---

## 2. Vị trí & Cơ chế gắn Bảng So sánh trong `5. Ngữ pháp` (`GrammarSection`)

1. **Không gom chung một khối ở đầu hoặc cuối trang:** Xóa hoàn toàn `<details>Bảng so sánh mẫu dễ nhầm</details>` tách rời.
2. **Gắn ngay tại chỗ mẫu đang học:**
   - Khi duyệt danh sách mẫu ngữ pháp đang hiển thị (`items`, đã lọc theo `Ưu tiên 1/2/3`, `★`, `Chỉ mục Mới`), mỗi bảng so sánh (`GrammarComparisonTable`) được chèn **trực tiếp ngay sau mẫu cuối cùng đang hiển thị thuộc nhóm mẫu đó** (dựa theo `anchorPatterns`).
   - Nhờ vậy, khi người học đọc xong `〜ので` và `〜から` là thấy ngay bảng phân biệt chi tiết `ので / から` ở bên dưới cặp đó; tương tự cho `けど / のに / ても`, `たら / ば / と / なら`, `てもいい / てはいけない / なければなりません / たほうがいい`, `たい / たくない / がほしい`, `と思う / と言いました`, `てから / あとで / まえに`, `は / が`, `に / で / へ`, `てみる / ておく / てしまう`, `そう / よう / みたい / らしい`, `あげる / くれる / もらう`.
   - Nếu đang lọc sao (`★`) mà không có mẫu nào trong nhóm hiển thị, bảng tương ứng tự động ẩn theo để không gây nhiễu.

---

## 3. Giao diện Bảng So sánh Chi tiết (`InlineComparisonCard`)

- **Khung ngoài:** Khối bo góc đồng bộ thẻ ngữ pháp với viền nổi bật nhẹ (`rounded-[var(--radius)] border border-[var(--teal)]/40 bg-[var(--surface)] overflow-hidden`), đầu khối có nhãn nhỏ `SO SÁNH MẪU DỄ LẪN` (màu `--teal`) + tiêu đề bảng rõ ràng (`text-base font-bold text-[var(--accent)]`).
- **Desktop (`>= 768px`) — Bảng 5 cột rõ ràng:**
  1. `Mẫu` (`~13%`, chữ Nhật màu `--peach`, đậm)
  2. `Cách chia chi tiết` (`~20%`, ghi rõ chia với `V / いA / なA / N`)
  3. `Dùng khi nào & tình huống` (`~22%`, tình huống giao tiếp thực tế)
  4. `Khác nhau & lỗi hay sai` (`~23%`, điểm khác cốt lõi + tránh nhầm)
  5. `Ví dụ` (`~22%`, câu JP có Furigana + nghĩa Việt + nút loa `<SpeakBtn />`)
- **Mobile (`< 768px`) — Thẻ dọc gọn không tràn ngang:**
  - Mỗi mẫu trong nhóm là một khối viền mảnh (`divide-y`) bên trong khung `SO SÁNH MẪU DỄ LẪN`, xếp dọc 4 dòng dễ quét bằng mắt:
    - Dòng 1: Tên mẫu (`--peach`) + Nút loa ví dụ
    - Dòng 2: `Cách chia:` (`V / いA / なA / N`)
    - Dòng 3: `Dùng khi nào:` & `Khác nhau / tránh nhầm:`
    - Dòng 4: Câu ví dụ (`<Furi />`) + nghĩa Việt
