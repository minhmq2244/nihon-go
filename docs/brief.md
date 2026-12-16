# TÀI LIỆU ĐẶC TẢ NGHIỆP VỤ (PROJECT BRIEF)
## Dự án: Nihon-App — Bảng so sánh chi tiết các mẫu Ngữ pháp dễ lẫn / giống nhau đặt ngay tại chỗ

- **Mã dự án:** NIHON-APP-GRAMMAR-INLINE-CMP-2026
- **Giai đoạn:** Ca 1 (BA / PM) — Chờ User DUYỆT (Chốt chặn 1)
- **Ngày lập:** 16/12/2026

---

## 1. Mục tiêu & Phạm vi

Khắc phục việc gom toàn bộ bảng so sánh ngữ pháp thành một khối riêng (bên trên hoặc bên dưới), thay bằng việc **đặt bảng so sánh chi tiết trực tiếp ngay tại chỗ của từng nhóm mẫu ngữ pháp dễ lẫn / giống nhau**, đồng thời chỉ lập bảng cho các nhóm dễ nhầm (giữ các mẫu đơn lẻ ở dạng 4 dòng gọn).

### Trong phạm vi (In-Scope)
1. **Chỉ lập bảng cho các nhóm mẫu dễ lẫn / giống nhau:**
   - Các mẫu ngữ pháp đơn lẻ giữ nguyên thẻ 4 dòng (`Tên mẫu`, `Công thức`, `Dùng để`, `2 ví dụ`) cùng nút lọc `Ưu tiên 1 / 2 / 3`, `★`, `Chỉ mục Mới`.
   - Không gom tất cả bảng so sánh vào một khối chung tách rời khỏi danh sách mẫu.
2. **Đặt bảng ngay tại vị trí mẫu dễ lẫn trong danh sách (`GrammarSection`):**
   - Mỗi bảng so sánh (như `ので / から`, `けど / のに / ても`, `たら / ば / と / なら`, `てから / あとで / まえに`, `てもいい / てはいけない / なければなりません / たほうがいい`, `は / が`, `に / で / へ`, `てみる / ておく / てしまう`, `そう / よう / みたい / らしい`, `あげる / くれる / もらう`) được gắn trực tiếp ngay bên dưới mẫu/cụm mẫu tương ứng trong luồng học.
   - Bổ sung thêm các nhóm dễ lẫn hay gặp khác nếu cần (ví dụ: `〜たい / 〜たくない / 〜がほしい`, `〜と思う / 〜と言いました`) ở đúng chỗ học.
3. **Làm rõ cách sử dụng chi tiết ngay trong bảng:**
   - Mỗi hàng trong bảng hiển thị đầy đủ, trực diện, dễ nhìn:
     1. **Mẫu**
     2. **Cách chia chi tiết** (ghi rõ từng loại `V / いA / なA / N`)
     3. **Dùng khi nào & tình huống thực tế**
     4. **Khác nhau & lỗi hay sai** (điểm phân biệt cốt lõi + tránh nhầm lẫn)
     5. **Ví dụ đối chiếu** (JP có Furigana + nghĩa Việt + nút loa nghe)

### Ngoài phạm vi (Out-of-Scope)
- Giữ nguyên phần Từ vựng dạng bảng (`1. Từ vựng lõi`, `2. Tham khảo`), Hội thoại, Audio, Flashcard, `Sổ từ của tôi` và `localStorage` cũ.

---

## 2. Tiêu chí nghiệm thu (Acceptance Criteria)
1. `npm run typecheck`, `npm run build`, `git diff --check` PASS.
2. Mở `5. Ngữ pháp` ở Bài 1, Bài 2, Bài 6, Bài 16 trên trình duyệt thật (Desktop `1280×800` & Mobile `390×844`):
   - Không còn khối `<details>Bảng so sánh mẫu dễ nhầm</details>` dồn chung một cục.
   - Mỗi bảng so sánh xuất hiện đúng ngay vị trí của mẫu dễ lẫn tương ứng (kể cả khi lọc `Ưu tiên 1/2/3`), hiển thị rõ cách chia V/Aい/Aな/N, tình huống dùng, khác biệt/lỗi hay sai, ví dụ + nút loa, và không tràn ngang trên Mobile.
