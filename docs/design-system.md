# DESIGN SYSTEM — HOÀN THIỆN BÀI 2–16 NGANG CHUẨN BÀI 1

- **Mã dự án:** NIHON-APP-L2-L16-UPGRADE-2026
- **Giai đoạn:** Ca 2 (UI / UX) — Chờ User DUYỆT (Chốt chặn 2)
- **Ngày lập:** 16/12/2026

---

## 1. Bảng màu & Hệ thống giao diện cốt lõi (Giữ nguyên)
- Light mode: `#123a5c` (navy), `#0e7c7b` (teal), `#e8930c` (amber), nền `#eef3f7`, header gradient `linear-gradient(135deg,#0d2f4d,#14507e 60%,#0e7c7b)`.
- Dark mode: nền `#0b1c2c`, thẻ `#12293f`, chữ `#e8f1f8`, amber `#f5a623`, teal `#3ec6c2`, nút tròn góc phải trên.
- Layout & tương tác giữ nguyên: sticky TOC mỗi mục một trang, `VocabSection` dạng bảng mặc định + `Dạng thẻ`, `GrammarSection` thẻ 4 dòng + `InlineComparisonCard` tại chỗ, Flashcard `Space` + mũi tên, Furigana bật/tắt lưu `localStorage`.

---

## 2. Quy chuẩn Hình phim minh họa Hội thoại (Áp dụng đồng bộ Bài 1–16)
- **Cấu trúc khung hình (`DialogueFilmPlayer.tsx` & `dialogue-film.css`):**
  - Toàn bộ Bài 1–16 chạy cùng chế độ `.dlg-player.film-mode` với nguồn ảnh `public/assets/film/bai-XX-canh-1..4.webp` (tỷ lệ nguồn `16:9`, khung hiển thị `16:10`, phần trên `11%` là nền mờ chuyển tiếp mượt).
  - Bỏ fallback sân khấu SVG ở runtime chính (`SceneSvgStage` chỉ giữ dự phòng nội bộ nếu lỗi file), bảo đảm 100% 64 cảnh của 16 bài hiển thị ảnh minh họa vẽ theo phong cách thống nhất Bài 1.
- **Vùng an toàn chống che mặt & phong cách nhân vật:**
  - **Yui:** nữ sinh tóc nâu dài, băng-đô/tóc tự nhiên, áo thủy thủ màu kem cổ xanh đậm + nơ đỏ (hoặc trang phục bối cảnh phù hợp khi đi làm thêm/du lịch nhưng giữ nguyên khuôn mặt & mái tóc đặc trưng Bài 1).
  - **Ren:** nam sinh tóc đen ngắn, áo blazer nâu ấm, sơ mi trắng, quần dài kem.
  - **Bố cục an toàn:** Hai nhân vật đặt ở **60% vùng giữa–dưới khung hình**, vùng **35–40% phía trên** là bầu trời, trần nhà, bảng hiệu hoặc tường thoáng để `.dlg-bubble` (`top: 1.8%`, đáy `<= 39%`) hiển thị gọn gàng mà **không che mặt bất kỳ nhân vật nào** trên cả Desktop (`1280×800`) và Mobile (`390×844`).
  - Không thêm hoạt ảnh mấp máy miệng; giữ nguyên nút `Dịch / Không dịch`, cụm bấm giải thích, danh sách script bên dưới không tự cuộn.

---

## 3. Quy chuẩn Phát âm ưu tiên Audio thu sẵn (`src/speech.ts`)
- Mọi lời thoại hội thoại dùng **chỉ file `.mp3` thật** (`public/assets/dialogue-audio/bai-XX/canh-Y-cau-ZZ.mp3`), không bao giờ gọi `speechSynthesis`.
- Nút loa ngoài hội thoại (`<SpeakBtn />` ở Từ vựng, Động từ, Kanji, Ngữ pháp, Flashcard): kiểm tra bảng tra cứu audio thu sẵn (`src/tts-manifest.json` -> `/assets/tts/<id>.mp3`) trước; nếu có sẵn thì phát trực tiếp qua `HTMLAudioElement` (độ rõ cao và nhất quán mọi trình duyệt), chỉ fallback sang `window.speechSynthesis` cho các câu/mục chưa có MP3 thu sẵn.

---

## 4. Quy chuẩn UI bổ sung (17/12/2026) — Thanh thao tác `Flashcard` (`Bỏ đánh dấu` & `Xóa hết`)
- **Thanh công cụ trên (`Trộn thẻ`, `Nhật → Việt`, đếm thẻ):**
  - Khi đang chọn 1 trong các nguồn `Từ đã chọn` (`selectedVocab`), `Kanji đã chọn` (`selectedKanji`), `Chưa nhớ` (`unknown`), hoặc `Chưa nhớ toàn web` (`webUnknown`) và có thẻ (`deckBase.length > 0`), hiển thị thêm nút pill **`Xóa hết`** với icon `Trash2` (`size={15}`):
    - Trạng thái mặc định: `rounded-full border border-[var(--bad)]/35 bg-[var(--surface)] px-3.5 py-2 text-sm font-semibold text-[var(--bad)]` (nổi bật cảnh báo nhẹ, đồng nhất Light/Dark mode).
    - Trạng thái xác nhận lần 2 (sau khi bấm lần 1, tự hoàn về mặc định sau 3,5 giây hoặc khi chuyển tab): chuyển thành `bg-[var(--bad)] text-white`, nhãn **`Xác nhận xóa hết (N)?`**.
- **Dòng trạng thái & thao tác dưới thẻ (`Chưa đánh dấu · Bỏ đánh dấu`):**
  - Khi ở tab `Từ đã chọn` hoặc `Kanji đã chọn`:
    - Hiển thị nút **`Bỏ khỏi đã chọn`** (gọi `toggleSelectedVocab` / `toggleSelectedKanjiChar`, luôn hoạt động tức thì và chuyển/cập nhật thẻ ngay).
    - Nếu thẻ đồng thời đang được đánh dấu `Đã nhớ` hoặc `Chưa nhớ` (`marks[current.id]` tồn tại), hiển thị thêm nút **`· Bỏ đánh dấu nhớ`**.
  - Khi ở các tab còn lại (`Tất cả`, `Lõi`, `Tham khảo`, `Chưa nhớ`, `toàn web`):
    - Hiển thị **`Bỏ đánh dấu`**: chỉ bật (`underline cursor-pointer`) khi thẻ thật sự có đánh dấu (`marks[current.id]` là `"known"` hoặc `"unknown"`); khi thẻ đang `"Chưa đánh dấu"`, disable (`disabled opacity-45 no-underline cursor-not-allowed`) để người dùng nhận biết rõ không có đánh dấu để xóa.

---

## 5. Quy chuẩn UI bổ sung (19/12/2026) — Pill `Động từ đã chọn` trong `8. Flashcard`
- **Thứ tự hàng nút chọn nguồn thẻ (`sourceButtons`):**
  1. `Tất cả (N)`
  2. `Lõi (N)`
  3. `Tham khảo (N)`
  4. `Từ đã chọn (N)` *(chỉ gồm từ vựng đã chọn)*
  5. **`Động từ đã chọn (N)`** *(mục mới đứng ngay cạnh `Từ đã chọn` và trước `Kanji đã chọn`, giữ đúng style pill `bg-[var(--accent)] text-[var(--on-accent)]` khi đang chọn và `bg-[var(--surface)] text-[var(--text)]` khi không chọn)*
  6. `Kanji đã chọn (N)`
  7. `Chưa nhớ (N)`
  8. *(Bài 16 giữ nguyên thêm các tab toàn web ở cuối)*
- **Hành vi tương tác trên tab `Động từ đã chọn`:**
  - Khi `selectedVerbCount === 0`: hiển thị hộp trống chuẩn `Chưa chọn động từ nào. Vào Động từ bấm ＋ Flashcard để thêm.`
  - Thanh công cụ hiện đủ `Trộn thẻ`, `Nhật → Việt`, `{deck.length} thẻ`, và nút `Xóa hết` (xác nhận 2 bước).
  - Chân thẻ hiện trạng thái nhớ + `Bỏ khỏi đã chọn` (+ `Bỏ đánh dấu nhớ` nếu có nhãn).

---

## 6. Quy chuẩn UI bổ sung (19/12/2026 - lần 2) — Ôn `Chưa nhớ` ngay trong từng mục đã chọn
- **Thanh nguồn thẻ (`sourceButtons` trong `8. Flashcard`):**
  1. `Tất cả (N)` · `Lõi (N)` · `Tham khảo (N)` · `Từ đã chọn (N)` · `Động từ đã chọn (N)` · `Kanji đã chọn (N)` *(gỡ bỏ hoàn toàn nút `Chưa nhớ (N)` và `Chưa nhớ toàn web (N)`)*
- **Thanh công cụ khi mở `Từ đã chọn` / `Động từ đã chọn` / `Kanji đã chọn`:**
  - Bổ sung nút pill **`Chỉ chưa nhớ (K)`** (hiện khi `K > 0`; bấm để lọc riêng các thẻ đang `marks[id] === "unknown"` ngay trong mục đó, style bật: `bg-[var(--bad)] text-white`, tắt: `bg-[var(--surface)] text-[var(--text)]`).
  - Nút **`Xóa hết`** xóa sạch toàn bộ thẻ đang nằm trong mục đó (gỡ cả chọn lẫn nhãn `"unknown"` tương ứng).
- **Trong `3. Kanji` (`KanjiCard`):**
  - Thêm cụm `<MarkBtns wordId={kjId} />` (`✓ Đã nhớ / ✕ Chưa nhớ`) vào từng dòng từ ghép bên cạnh `＋ Flashcard` và `<SpeakBtn />`, bọc `flex-wrap` để không tràn ngang trên Mobile (`390×844`).

---

## 7. Quy chuẩn UI bổ sung (21/12/2026) — Phím tắt ngầm `R` trong `DialogueFilmPlayer`
- **Giao diện hiển thị:** **Không thay đổi UI.** Không thêm nút bấm, badge hay dòng hướng dẫn phím tắt `R` trên sân khấu, thanh điều khiển hay danh sách script của hội thoại.
- **Tương tác ngầm (`keydown`):** Khi người dùng nhấn phím `R` (không kèm `Ctrl/Meta/Alt`, không gõ trong input/textarea/select) lúc hội thoại đang nói (hoặc tạm dừng câu hiện tại), âm thanh lập tức phát lại từ đầu câu đó trên mọi bài `1–16`.

---

## 8. Quy chuẩn UI bổ sung (22/12/2026) — Flashcard Ngữ pháp trong `8. Flashcard`
- **Hàng nút chọn nguồn thẻ (`sourceButtons`):**
  1. `Tất cả (N)` · `Lõi (N)` · `Tham khảo (N)` · `Ngữ pháp (N)` · `Từ đã chọn (N)` · `Động từ đã chọn (N)` · `Kanji đã chọn (N)` · `Ngữ pháp đã chọn (N)`
  2. Ở Bài 16 bổ sung cuối hàng: `Hỗn hợp toàn web (N)` · `Kanji toàn web (N)` · **`Ngữ pháp toàn web (N)`** · `Đã gắn sao toàn web (N)`.
- **Thanh lọc phụ khi mở nguồn Ngữ pháp (`grammar`, `selectedGrammar`, `webGrammar`):**
  - Ngay dưới hàng nút nguồn thẻ (trên thanh công cụ `Trộn thẻ`, `Nhật → Việt`), hiện hàng pill nhỏ gọn lọc theo mức ưu tiên: **`Tất cả (N)`**, **`Ưu tiên 1 (N)`**, **`Ưu tiên 2 (N)`**, **`Ưu tiên 3 (N)`** (chỉ hiện các mức có > 0 thẻ).
- **Thiết kế thẻ Flashcard Ngữ pháp (`flip-scene`, chiều cao tối ưu `min-h-[24rem]` hoặc giữ `h-[24rem]` cân đối mobile/desktop để đọc đủ công thức & ví dụ không bị chật):**
  - **Chiều `Nhật → Việt`:**
    - *Mặt trước:* Hàng badge gọn trên cùng (`Ưu tiên 1/2/3` + `Bài X` nếu ở chế độ toàn web); chính giữa là **Tên cấu trúc** (`text-2xl sm:text-3xl font-bold text-[var(--accent)]`, dùng `<Furi>`) và hộp **Công thức nối** (`rounded-[var(--radius)] bg-[var(--surface2)] px-3.5 py-2 text-sm font-semibold jp`).
    - *Mặt sau:* Ý nghĩa **Dùng để** (`text-lg font-bold`), nhắc gọn **Tên mẫu + Công thức**, khối **Ví dụ (tối đa 2 câu)** với `<Furi>` + nghĩa Việt + `<SpeakBtn>` bên cạnh mỗi ví dụ, và hộp **Phân biệt nhanh** (nền nhấn nhẹ `border-[var(--teal)]/35 bg-[var(--surface)]`) nếu mẫu có trong bảng so sánh dễ nhầm.
  - **Chiều `Việt → Nhật`:**
    - *Mặt trước:* Hàng badge gọn trên cùng (`Ưu tiên 1/2/3` + nhãn `Đoán cấu trúc tiếng Nhật`); chính giữa là **Gợi ý cách dùng tiếng Việt** đã làm sạch tiếng Nhật (`text-xl sm:text-2xl font-bold leading-snug`), kèm một khung phụ bên dưới hiện **Ví dụ gợi ý (chỉ tiếng Việt)** giúp người học hình dung tình huống tự nhiên để nhớ ra mẫu Nhật.
    - *Mặt sau:* Đáp án lớn (**Tên cấu trúc** + **Công thức nối**), nhắc lại `Dùng để`, tối đa 2 **Ví dụ tiếng Nhật có Furigana + `<SpeakBtn>`**, và hộp **Phân biệt nhanh** (nếu có).
- **Trên thẻ mẫu trong `5. Ngữ pháp` (`GrammarSection`):**
  - Cụm thao tác góc phải header từng mẫu gồm: nút **`★ / ☆`**, **`<MarkBtns>` (`✓` / `✕`)**, và nút **`＋ Flashcard` / `Đã thêm`** (cùng style pill `bg-[var(--teal)] text-white` khi đã chọn, `bg-[var(--surface2)]` khi chưa chọn — đồng nhất 100% với `1. Từ vựng` và `4. Động từ`).
- **Màu sắc & Dark mode:** Giữ nguyên hệ màu `--accent` (`#123a5c` / `#f5a623`), `--teal` (`#0e7c7b` / `#3ec6c2`), `--surface`, `--surface2`, `--border`; không thêm chữ rườm rà.

---

## 9. Quy chuẩn UI bổ sung (24/12/2026) — Trang “Ôn ngữ pháp” lý thuyết (16 bài)
- **Vị trí trên mục lục (`HOC_SECTIONS`):**
  - `5. Ngữ pháp` → **`6. Ôn ngữ pháp`** → `7. Đọc hiểu` → `8. Câu hỏi nhanh` → `9. Flashcard` → `10. Hội thoại`.
- **Cấu trúc đầu trang (tối giản, không chữ hướng dẫn dài):**
  - `<SectionTitle no="6" title="Ôn ngữ pháp" />`
  - Khối tiến độ nhỏ gọn: nhãn **`Đã nhớ X/Y câu`** + thanh progress nền `--surface2`, lấp đầy `--good`.
  - Thanh điều khiển:
    1. Ô tìm kiếm theo tên mẫu ngữ pháp (`placeholder="Tìm theo tên mẫu ngữ pháp..."`, nút xóa `X` khi có text).
    2. Nút **`Tráo câu hỏi`** (pill `bg-[var(--surface)] border border-[var(--border)]`, icon `Shuffle`).
    3. Nút **`Hiện tất cả đáp án`** / **`Ẩn tất cả đáp án`** (toggle rõ ràng).
- **Thiết kế thẻ câu hỏi lý thuyết (mỗi câu 1 thẻ riêng biệt):**
  - Nền thẻ: mặc định `bg-[var(--surface)] border border-[var(--border)]`; trạng thái **`Chưa nhớ`**: viền amber nổi bật (`border-2 border-[var(--peach)]`); trạng thái **`Đã nhớ`**: làm mờ nhẹ (`opacity-60`) nhưng giữ nguyên trong danh sách. Thẻ đang chọn bằng bàn phím/bấm có viền nhấn nhẹ `ring-2 ring-[var(--accent)]/40`.
  - Phần đầu thẻ (luôn hiển thị):
    - Hàng nhãn trên: **`Câu {idx + 1}`**, badge **`Ưu tiên 1/2/3`**, tên mẫu ngữ pháp (`text-xs font-semibold text-[var(--dim)]`), nhãn trạng thái nếu có (`Chưa nhớ` màu `--peach` / `Đã nhớ` màu `--good`).
    - Nội dung câu hỏi chữ đậm rõ nét (`text-base sm:text-lg font-bold`).
    - Hàng nút hành động góc phải/dưới gọn gàng (bọc `flex-wrap` không tràn mobile): nút **`Hiện đáp án` / `Ẩn đáp án`**, nút **`Đã nhớ`**, nút **`Chưa nhớ`**. Bấm trực tiếp vào vùng thẻ (trừ nút bấm) cũng bật/tắt đáp án.
  - Phần đáp án (chỉ hiển thị khi mở):
    - Khối nền phân tách `border-t border-[var(--border)] bg-[var(--surface2)]/65 p-4` tùy theo dạng câu:
      - *Cách dùng:* câu trả lời tiếng Việt ngắn gọn.
      - *Thể đi kèm & Cách chia:* lưới/danh sách 4 dòng gọn gàng (`Động từ`, `Tính từ い`, `Tính từ な`, `Danh từ`), ghi rõ dạng khẳng định/phủ định/hiện tại/quá khứ hoặc **`không dùng`**.
      - *Ví dụ:* đúng 2 câu ví dụ ngắn, `<Furi>` theo công tắc chung, dịch tiếng Việt ngay dưới; chỉ hiện nút nghe nếu có MP3 thu sẵn thật.
      - *Dễ nhầm:* 1–2 câu nêu điểm khác cốt lõi với mẫu dễ nhầm.

---

## 10. Quy chuẩn UI bổ sung (24/12/2026 - lần 2) — Chạm đúp khoảng trắng bong bóng hội thoại để đọc lại câu
- **Phạm vi tương tác trên `.dlg-bubble` (`DialogueFilmPlayer.tsx`):**
  - Toàn bộ vùng nền trắng bên trong bong bóng thoại (vùng đệm, thanh `YUI / REN`, khoảng trống cạnh câu JP và dòng dịch `.vi`), **trừ các nút cụm từ `.chunk`**, phản hồi cử chỉ **nhấp đúp chuột (`dblclick`)** hoặc **chạm hai lần (`double-tap`)** bằng cách phát lại chính câu thoại hiện tại từ `0.0s`.
- **Giữ sạch giao diện:** Không thêm nút hay chữ hướng dẫn rườm rà; bổ sung `user-select: none` / `touch-action: manipulation` trên `.dlg-bubble` để thao tác chạm/nhấp đúp mượt mà trên cả điện thoại lẫn máy tính.

---

## 11. Quy chuẩn UI bổ sung (27/12/2026) — Hàng nút bộ thẻ `9. Flashcard`
- **Thứ tự hàng nút nguồn thẻ (`sourceButtons`):**
  1. `Tất cả (N)`
  2. **`Danh từ (N)`** *(mặc định chọn sẵn khi mở `9. Flashcard`)*
  3. **`Tính từ (N)`**
  4. **`Trạng từ (N)`**
  5. **`Câu nói ngắn hay dùng (N)`**
  6. **`Động từ (N)`**
  7. `Tham khảo (N)` · `Ngữ pháp (N)` · `Từ đã chọn (N)` · `Động từ đã chọn (N)` · `Kanji đã chọn (N)` · `Ngữ pháp đã chọn (N)`
  8. *(Bài 16 giữ nguyên thêm `Hỗn hợp toàn web`, `Kanji toàn web`, `Ngữ pháp toàn web`, `Đã gắn sao toàn web` ở cuối)*
- **Phong cách:** Giữ nguyên pill `rounded-full px-3.5 py-2 text-sm font-semibold`, tự động xuống dòng bằng `flex-wrap gap-2`, không tràn ngang trên Mobile `390×844`.

---

## 12. Quy chuẩn UI bổ sung (27/12/2026 - lần 2) — Tham chiếu chéo 2 chiều `Từ vựng ↔ Đọc hiểu / Hội thoại`
- **Trong `7. Đọc hiểu` (`ReadingSection`):**
  - Các từ/động từ thuộc bài học nằm trong đoạn văn đọc hiểu được đánh dấu bằng **gạch chân nét đứt màu `--teal`** (`border-b border-dashed border-[var(--teal)]/75 cursor-pointer hover:bg-[var(--teal-soft)] rounded px-0.5`), giữ nguyên hiển thị `<Furi>` trên từng chữ kanji.
  - Khi bấm vào 1 từ được gạch chân, mở **Thẻ tra cứu nhanh** ngay bên dưới đoạn văn (`rounded-[var(--radius)] border border-[var(--teal)]/45 bg-[var(--surface2)] p-3.5`): hiển thị chữ Nhật + Furigana, nghĩa tiếng Việt màu `--peach`, badge loại (`Từ vựng lõi` / `Tham khảo` / `Động từ`), `<SpeakBtn>`, `<MarkBtns>` và nút `＋ Flashcard` / `Đã thêm`, nút đóng `X`.
- **Trong `1. Từ vựng lõi`, `2. Tham khảo`, `4. Động từ`:**
  - Trên mỗi dòng/thẻ từ có xuất hiện trong ngữ cảnh của bài, hiện các **chip tham chiếu nhỏ gọn** (`text-[11px] font-semibold rounded-full bg-[var(--surface2)] border border-[var(--border)] px-2 py-0.5`): ví dụ `Hội thoại #12` (màu `--teal`), `Bài đọc 4` (màu `--accent`).
  - Bấm chip mở khung xem nhanh câu ngữ cảnh ngay tại dòng đó (câu tiếng Nhật `<Furi>`, dịch Việt, nút nghe MP3 hội thoại thật hoặc `SpeakBtn`, và link nhỏ `Mở trong Đọc hiểu` / `Mở trong Hội thoại`).
- **Trong `10. Hội thoại` (`.dlg-explain`):**
  - Bổ sung dòng chip **`Từ trong bài học:`** ngay dưới lưới giải thích nếu cụm vừa bấm chứa từ vựng/động từ thuộc bài, cho phép bấm **`＋ Flashcard`** trực tiếp ngay tại khung giải thích.

---

## 13. Quy chuẩn UI bổ sung (29/12/2026) — Nút `Chưa nhớ (K)` trên thanh công cụ mọi nhóm `9. Flashcard`
- **Thanh công cụ (`Trộn thẻ`, `Nhật → Việt`, đếm thẻ):**
  - Luôn hiển thị nút pill **`Chưa nhớ (K)`** ngay cạnh `{deck.length} thẻ` ở **mọi nhóm thẻ** (`Danh từ`, `Tính từ`, `Trạng từ`, `Câu nói ngắn hay dùng`, `Động từ`, `Tham khảo`, `Ngữ pháp`, `Tất cả`, 4 tab `* đã chọn`, và các tab toàn web Bài 16):
    - Khi `K === 0`: `disabled opacity-45 cursor-not-allowed bg-[var(--surface)] text-[var(--dim)]` (cho thấy rõ nhóm thẻ luôn có mục Chưa nhớ riêng).
    - Khi `K > 0` và chưa bật lọc: `border border-[var(--peach)]/45 bg-[var(--surface)] text-[var(--peach)] hover:bg-[var(--surface2)]`.
    - Khi đang bật lọc `onlyUnknown`: `bg-[var(--bad)] text-white`.

---

## 14. Quy chuẩn UI bổ sung (31/12/2026) — Trạng thái tải & báo lỗi/nghe lại trong `10. Hội thoại`
- **Giữ nguyên bố cục khung phim, bong bóng thoại, thanh điều khiển, nút `Dịch/Không dịch`, bảng giải thích cụm và danh sách phụ đề không tự cuộn.**
- **Thanh trạng thái tải / thử lại / lỗi âm thanh (`.dlg-audio-note`):**
  - **Khi đang tải chậm (`audioState === "loading"`):** Hiện pill nhẹ ngay trên cụm mode với nhãn `"Đang tải âm thanh..."` (màu chữ `--dim`, không gây rung giật layout, không im lặng khiến người học tưởng treo).
  - **Khi đang tự thử lại (`audioState === "retrying"`):** Hiện thông báo rõ `"Đang kết nối lại âm thanh (lần X/2)..."`.
  - **Khi lỗi sau khi thử lại (`audioState === "error"`):** Hiện khung viền `--bad` (`bg-[var(--bad)]/10 border-[var(--bad)]/40 text-[var(--bad)]`) nêu rõ `"Không tải được file âm thanh câu này."` kèm nút pill **`Nghe lại`** bấm phát lại đúng câu đang đứng (tuyệt đối không fallback `speechSynthesis` hay tự nhảy câu).
  - **Phát ở tốc độ `0.5x – 1.5x`:** Thuộc tính `preservesPitch = true` trên `<audio>` giữ nguyên âm sắc/cao độ giọng gốc của Yui và Ren.
