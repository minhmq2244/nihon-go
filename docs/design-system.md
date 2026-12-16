# DESIGN SYSTEM — TỪ VỰNG DẠNG BẢNG (NIHON-APP)

- **Mã dự án:** NIHON-APP-VOCAB-TABLE-2026
- **Giai đoạn:** Ca 2 (UI / UX) — Chờ User DUYỆT (Chốt chặn 2)
- **Ngày lập:** 16/12/2026

---

## 1. Bảng màu & Token giữ nguyên (`src/theme.css`)

Không thêm màu ngoài bảng màu chuẩn của dự án:
- **Light mode:** `--bg: #eef3f7`, `--surface: #ffffff`, `--surface2: #e3edf4`, `--text: #16324a`, `--dim: #5b7488`, `--border: #cfdde8`, `--accent: #123a5c`, `--peach: #e8930c`, `--teal: #0e7c7b`.
- **Dark mode:** `--bg: #0b1c2c`, `--surface: #12293f`, `--surface2: #1a3653`, `--text: #e8f1f8`, `--dim: #a9c0d2`, `--border: #2b5070`, `--accent: #f5a623`, `--peach: #f5a623`, `--teal: #3ec6c2`.

---

## 2. Thanh công cụ Từ vựng (`VocabSection`)

Giữ nguyên thanh lọc loại từ sticky (`.word-type-bar`: `Tất cả`, `Danh từ`, `Tính từ`, `Trạng từ`, `Câu nói ngắn hay dùng`) và bổ sung gọn trên thanh điều khiển:
1. **Nút chuyển chế độ xem (`role="group"`):**
   - `Dạng bảng` (mặc định đang chọn: `bg-[var(--accent)] text-[var(--on-accent)]`)
   - `Dạng thẻ` (`bg-[var(--surface)] text-[var(--text)]`)
   - Lưu lựa chọn vào key mới `nihongo16-vocab-view` (mặc định `"table"`, không đụng key cũ).
2. **Các nút chức năng hiện tại (giữ nguyên 100%):**
   - `Ẩn từ`, `Ẩn nghĩa`, `☆ Chỉ học đã gắn sao (N)`, `Chỉ mục Mới (N)`.
3. **Ô tìm từ nhanh:**
   - `<input type="search">` bo tròn (`rounded-full border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2 text-sm`), placeholder `"Tìm từ, cách đọc, nghĩa..."`, kèm nút xóa nhanh khi có chữ. Lọc đồng thời theo `jp`, `reading`, `vi`.

---

## 3. Thiết kế Bảng Từ vựng (`VocabTable`)

Áp dụng cho cả **1. Từ vựng lõi** và từng `<details>` nhóm trong **2. Tham khảo**:

### A. Desktop (`md:` `>= 768px`) — Bảng HTML chuẩn (`<table className="w-full border-collapse text-left">`)
- **Khung bọc:** `overflow-x-auto rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)]`
- **Hàng tiêu đề (`<thead>`):** nền `bg-[var(--surface2)]`, chữ `text-xs font-bold uppercase tracking-wide text-[var(--dim)]`:
  1. `Từ vựng` (chiếm ~26%, không quá chật để hiển thị Furigana rõ ràng)
  2. `Nghĩa` (chiếm ~20%)
  3. `Ví dụ` (chiếm ~34%)
  4. `Thao tác` (chiếm ~20%, căn phải gọn)
- **Mỗi hàng từ (`<tr>`):**
  - Đường kẻ mảnh giữa hàng `border-t border-[var(--border)]`, hover nhẹ `hover:bg-[var(--surface2)]/45`.
  - **Ô 1 — Từ vựng:** Chữ Nhật + Furigana (`WordJp` / nút mở khi bật `Ẩn từ` hiện `・・・・`) + hàng badge nhỏ (`Mới`/`Ôn`, `N4`, `い`/`な`, `Câu cứu nguy`/`Nghe hiểu`).
  - **Ô 2 — Nghĩa:** `text-sm font-medium text-[var(--peach)]` (hoặc nút mở `・・・・・・` khi bật `Ẩn nghĩa`).
  - **Ô 3 — Ví dụ:** Khi có `item.ex`: câu JP (`<Furi text={item.ex} />`) + nghĩa Việt (`text-xs text-[var(--dim)]`) + nút loa `<SpeakBtn text={item.ex} size={15} />`. Nếu không có ví dụ thì hiển thị `—`.
  - **Ô 4 — Thao tác:** Hàng nút đồng nhất kích thước chạm thoải mái (`★/☆`, loa nghe từ `<SpeakBtn />`, `Đã nhớ ✓ / Chưa nhớ ✗` `<MarkBtns />`, `＋ Flashcard` / `Đã thêm`).

### B. Mobile (`< 768px`, ví dụ `390px`) — Hàng xếp dọc không tràn ngang (`<ul className="divide-y divide-[var(--border)] rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] md:hidden">`)
- Trên `< 768px`, cùng danh sách từ đó hiển thị thành các hàng bảng xếp dọc mảnh:
  - Dòng trên: **Từ vựng** + nhãn (`Mới`/`Ôn`, `N4`, `い`/`な`) ở trái, **Thao tác** (`★`, loa, `✓/✗`, `＋ Flashcard`) ở phải (tự xuống hàng gọn nếu dài).
  - Dòng giữa: **Nghĩa tiếng Việt** (`text-[var(--peach)]`, hỗ trợ `Ẩn nghĩa`).
  - Dòng dưới (có viền nét đứt nhẹ): **Ví dụ** + nghĩa Việt + nút loa ví dụ.
- Đảm bảo **0 tràn ngang**, nút chạm tối thiểu `36px–44px`, đồng bộ trạng thái ẩn/hiện/sao/flashcard tức thì khi xoay hoặc đổi `Dạng bảng` / `Dạng thẻ`.
