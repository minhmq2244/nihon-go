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
