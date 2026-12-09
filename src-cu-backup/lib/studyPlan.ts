export type StudyBlockKind = 'new' | 'listening' | 'speaking' | 'review' | 'light'

export interface DailyBlock {
  session: number
  minutes: number
  durationLabel: string
  title: string
  detail: string
  kind: StudyBlockKind
}

export interface StudyDay {
  day: number
  dayLabel: string
  isLightConsolidation?: boolean
  title: string
  review: string
  newLesson: string
  conversation: string
  checkpoint: string
}

export interface WeekPlan {
  week: number
  dateRange: string
  title: string
  focus: string
  outcome: string
  days: StudyDay[]
}

/** 5 phiên tập trung mỗi ngày = 360 phút (6 giờ/ngày), 7 ngày/tuần = 42 giờ/tuần. */
export const DAILY_BLOCKS: DailyBlock[] = [
  {
    session: 1,
    minutes: 90,
    durationLabel: '90 phút · Phiên 1',
    title: 'Kiến thức mới (Từ vựng · Kanji · Ngữ pháp trọn cụm)',
    detail: 'Học từ vựng tình huống, Kanji thực tiễn và cụm ngữ pháp + động từ kết hợp trợ từ.',
    kind: 'new',
  },
  {
    session: 2,
    minutes: 90,
    durationLabel: '90 phút · Phiên 2',
    title: 'Luyện nghe đa lượt',
    detail: 'Nghe có transcript → tắt furigana/dịch → nghe ẩn transcript → đối chiếu câu nghe chưa kịp.',
    kind: 'listening',
  },
  {
    session: 3,
    minutes: 90,
    durationLabel: '90 phút · Phiên 3',
    title: 'Shadowing & Hội thoại theo vai',
    detail: 'Đọc đuổi theo chế độ Học → Thử thách tự thay thế thông tin → đóng vai A/B trong 6 đoạn hội thoại.',
    kind: 'speaking',
  },
  {
    session: 4,
    minutes: 60,
    durationLabel: '60 phút · Phiên 4',
    title: 'Flashcard & Tham chiếu học lại',
    detail: 'Lật thẻ Từ vựng/Kanji đánh dấu 4 trạng thái và ôn lại kiến thức Dekiru 1–11 ngay trong câu mới.',
    kind: 'review',
  },
  {
    session: 5,
    minutes: 30,
    durationLabel: '30 phút · Phiên 5',
    title: 'Ôn nhẹ & Chuẩn bị bài kế tiếp',
    detail: 'Xem Danh sách nội dung cần học lại (chưa nhớ / đang học), đọc lại ghi chú lỗi sai và chốt phiên.',
    kind: 'light',
  },
]

const day = (
  dayNumber: number,
  dayLabel: string,
  title: string,
  review: string,
  newLesson: string,
  conversation: string,
  checkpoint: string,
  isLightConsolidation = false,
): StudyDay => ({
  day: dayNumber,
  dayLabel,
  isLightConsolidation,
  title,
  review,
  newLesson,
  conversation,
  checkpoint,
})

export const STUDY_PLAN: WeekPlan[] = [
  {
    week: 1,
    dateRange: '08/12 – 14/12/2026',
    title: 'Giai đoạn A (Phần 1) · Trường học nền tảng',
    focus: 'Bài 1 (11 phiên) + Bài 2 (12 phiên) · Gom Dekiru Bài 1–7 cũ',
    outcome: 'Giao tiếp mượt ngày đầu ở trường, hỏi phòng/giờ học, hỏi lại khi chưa rõ và xin phép lịch sự.',
    days: [
      day(1, 'Thứ 2', 'Bài 1 · Chào thầy cô & làm quen lớp', 'Dekiru Bài 1 (giới thiệu, の, も)', 'Bài 1: Từ vựng lớp học + Cụm 1–2', 'Hội thoại 1–2 (Gặp thầy cô & Bạn cùng lớp)', 'Đạt 3 trạng thái trở lên cho 50% từ vựng'),
      day(2, 'Thứ 3', 'Bài 1 · Hỏi phòng, giờ học & xin phép', 'Dekiru Bài 2, 3, 7, 10 (vị trí, giờ, xin phép)', 'Bài 1: Cụm 3–4 + Động từ kết hợp', 'Hội thoại 3–6 + Shadowing Thử thách', 'Nhập vai trôi chảy 6 đoạn hội thoại Bài 1'),
      day(3, 'Thứ 4', 'Chốt Bài 1 + Khởi đầu Bài 2', 'Danh sách cần học lại Bài 1', 'Bài 2: Hỏi bài tập, hạn nộp, mượn đồ', 'Hội thoại hỏi hạn nộp & giảng lại', 'Xong 10 phần Bài 1 · mở đầu Bài 2'),
      day(4, 'Thứ 5', 'Bài 2 · Thể thường & Nêu lý do', 'Dekiru Bài 4, 5 (đi lại, quá khứ, から)', 'Bài 2: 普通形 + 〜んです / 〜ので', 'Trò chuyện bạn bè vs hỏi lịch sự giáo viên', 'Phân biệt tự nhiên lịch sự ↔ thân mật'),
      day(5, 'Thứ 6', 'Bài 2 · Nhờ vả & Học nhóm', 'Dekiru Bài 6, 7 (rủ rê, so sánh, てから)', 'Bài 2: 〜てみる / 〜ておく / 〜ていただけませんか', 'Rủ bạn học nhóm & đi thư viện', 'Hoàn tất Bài 2 (12 phiên)'),
      day(6, 'Thứ 7', 'Khởi đầu Bài 3 · Thói quen & Năng lực', 'Tổng rà Dekiru Bài 1–7 trong ngữ cảnh', 'Bài 3: Thể khả năng & Kể thói quen', 'Nói về việc học và thích nghi ở Nhật', 'Nghe hiểu đoạn kể dài không dịch'),
      day(7, 'Chủ nhật', 'Ngày củng cố nhẹ Tuần 1', 'Flashcard toàn bộ mục Chưa nhớ / Đang học', 'Không nhồi mẫu nặng · nghe lại 6 hội thoại Bài 1', 'Shadowing nhẹ + tự thay thế thông tin', 'Giảm danh sách cần học lại xuống < 20%', true),
    ],
  },
  {
    week: 2,
    dateRange: '15/12 – 21/12/2026',
    title: 'Giai đoạn A (Xong) → Mở đầu Giai đoạn B',
    focus: 'Bài 3 (12 phiên · Chốt hết 11 bài cũ) + Bài 4 (Konbini 1)',
    outcome: 'Hoàn tất tái kích hoạt 100% Dekiru Bài 1–11 và xử lý tự tin khi vào cửa hàng tiện lợi.',
    days: [
      day(1, 'Thứ 2', 'Bài 3 · Biến đổi & Truyền đạt lời', 'Dekiru Bài 8, 9 (ています, khả năng, tần suất)', 'Bài 3: 〜ようになる / 〜ようにする / 〜てしまう', 'Xin tư vấn giáo viên về học lên & thi', 'Shadowing biến đổi thói quen'),
      day(2, 'Thứ 3', 'Bài 3 · Chỉ đường khuôn viên & Nội quy', 'Dekiru Bài 10, 11 (見えます/聞こえます, たり, だんだん)', 'Bài 3: 〜と言っていました / 〜そうです', 'Nghe thông báo trường & truyền đạt lại', 'Chốt hoàn toàn 11 bài Dekiru cũ'),
      day(3, 'Thứ 4', 'Củng cố Giai đoạn A · Trường học', 'Rà soát toàn bộ Danh sách cần học lại Bài 1–3', 'Không thêm bài mới · nối các tình huống trường học', 'Nhập vai liên hoàn 10 phút', 'Phản xạ trường học đạt ngưỡng tự tin'),
      day(4, 'Thứ 5', 'Bài 4 · Vào Konbini & Hỏi hàng', 'Ôn nhanh chỉ thị từ & số đếm tiền Yên', 'Bài 4: 〜すぎる / 〜やすい・にくい', 'Hỏi kệ hàng, kích cỡ, vị & hạn sử dụng', 'Nghe hiểu chỉ dẫn quầy hàng'),
      day(5, 'Thứ 6', 'Bài 4 · Chọn đồ & Hỏi lại nhân viên', 'Ôn cụm hỏi lại (もう一度 / ゆっくり)', 'Bài 4: Danh từ hóa 〜さ / 〜かどうか', 'Xử lý khi nhân viên nói nhanh ở siêu thị/konbini', 'Shadowing Bài 4 chế độ Thử thách'),
      day(6, 'Thứ 7', 'Mở đầu Bài 5 · Quầy thu ngân Konbini', 'Flashcard từ vựng Konbini Bài 4', 'Bài 5: Kính ngữ dịch vụ hay nghe ở quầy', 'Làm quen tốc độ nói của nhân viên thu ngân', 'Nhận diện đúng câu hỏi túi & thẻ điểm'),
      day(7, 'Chủ nhật', 'Ngày củng cố nhẹ Tuần 2', 'Ôn mục Đang học của Bài 3–4', 'Nghe lại hội thoại trường học & konbini', 'Flashcard + Shadowing không nhìn dịch', 'Giữ nhịp nhẹ chuẩn bị tuần Konbini', true),
    ],
  },
  {
    week: 3,
    dateRange: '22/12 – 28/12/2026',
    title: 'Giai đoạn B · Làm chủ Konbini & Mua sắm',
    focus: 'Bài 5 (10 phiên) + Bài 6 (10 phiên)',
    outcome: 'Phản xạ tức thì ở quầy thu ngân (túi, hâm nóng, đũa thìa, thanh toán) và xử lý dịch vụ gửi hàng/đổi trả.',
    days: [
      day(1, 'Thứ 2', 'Bài 5 · Túi, đũa, thìa & hâm nóng', 'Từ vựng đồ ăn & đồ dùng konbini', 'Bài 5: いらっしゃいませ / 〜ております / 〜でよろしいでしょうか', 'Đóng vai khách hàng đáp nhanh 6 câu liên tiếp', 'Không khựng khi nghe hỏi hâm nóng & túi'),
      day(2, 'Thứ 3', 'Bài 5 · Thanh toán, hóa đơn & giữ nguyên', 'Số đếm tiền & phương thức thanh toán', 'Bài 5: 〜まま / 〜ようにする + nối âm quầy thu ngân', 'Thanh toán tiền mặt / thẻ IC / PayPay / lấy biên lai', 'Hoàn thành Bài 5 (10 phiên)'),
      day(3, 'Thứ 4', 'Bài 6 · Câu điều kiện N4 trọn cụm', 'Ôn thể khả năng & nhờ vả Bài 2–3', 'Bài 6: 〜たら / 〜ば / 〜と / 〜なら', 'Hỏi điều kiện đổi trả hàng & bảo hành', 'Phân biệt được 4 mẫu điều kiện khi nói'),
      day(4, 'Thứ 5', 'Bài 6 · Gửi hàng, nhận hàng & máy in', 'Từ vựng dịch vụ konbini', 'Bài 6: 〜てあげる / 〜てもらう / 〜てくれる', 'Gửi bưu kiện Takkyubin & dùng máy in/vé', 'Nhập vai hoàn chỉnh 2 đoạn dịch vụ'),
      day(5, 'Thứ 6', 'Bài 6 · Mục đích & Đổi trả hàng lỗi', 'Flashcard mục yếu Bài 5–6', 'Bài 6: 〜ために / 〜ように', 'Xin đổi cỡ / báo hàng lỗi lịch sự', 'Hoàn thành Bài 6 (10 phiên)'),
      day(6, 'Thứ 7', 'Tổng hợp Giai đoạn A + B', 'Danh sách cần học lại toàn bộ Bài 1–6', 'Ghép tình huống: từ trường ghé konbini trước khi về ký túc xá', 'Nhập vai liên hoàn không nhìn transcript', 'Vững 100% 2 chủ đề ưu tiên trước khi bay'),
      day(7, 'Chủ nhật', 'Ngày củng cố nhẹ Tuần 3', 'Ôn Flashcard mục Chưa nhớ / Đang học', 'Nghe thụ động & shadowing tốc độ 1.0x–1.1x', 'Tự thay thế thông tin thực tế của bản thân', 'Sẵn sàng bước vào Giai đoạn C (N4)', true),
    ],
  },
  {
    week: 4,
    dateRange: '29/12 – 04/01/2027',
    title: 'Giai đoạn C (Phần 1) · Sinh tồn & N4 trước mốc 1/2027',
    focus: 'Bài 7 (Tàu điện) + Bài 8 (Nhà ở/Rác) + Bài 9 (Bệnh viện)',
    outcome: 'Xử lý trọn vẹn việc đi lại, nội quy nhà ở và đi khám bệnh cơ bản khi đặt chân sang Nhật.',
    days: [
      day(1, 'Thứ 2', 'Bài 7 · Tàu điện & Thể bị động', 'Ôn cách hỏi đường & giờ giấc', 'Bài 7: 受身形 (bị động) + 〜てある', 'Hỏi đổi tuyến, cổng ra và nạp thẻ IC', 'Đọc hiểu bảng chỉ dẫn ga tàu'),
      day(2, 'Thứ 3', 'Bài 7 · Báo trễ do sự cố tàu', 'Kết hợp lại Bài 1 (xin vào muộn)', 'Bài 7: 〜かもしれない / 〜はずです', 'Gọi/nhắn báo trường khi tàu dừng đột xuất', 'Hoàn thành Bài 7 (10 phiên)'),
      day(3, 'Thứ 4', 'Bài 8 · Nhà ở & Phân loại rác', 'Nội quy ký túc xá Bài 1–3', 'Bài 8: 使役形 (sai khiến) & 〜のに', 'Hỏi lịch đổ rác cháy được / không cháy / chai lọ', 'Nắm vững nội quy sinh hoạt khu ở'),
      day(4, 'Thứ 5', 'Bài 8 · Báo hỏng thiết bị & Quản lý', 'Ôn nhờ vả lịch sự', 'Bài 8: 使役受身 & Nghĩa vụ/không cần thiết', 'Nhờ quản lý sửa điều hòa/nước nóng', 'Hoàn thành Bài 8 (10 phiên)'),
      day(5, 'Thứ 6', 'Bài 9 · Bệnh viện & Hiệu thuốc', 'Xin nghỉ ốm Bài 1', 'Bài 9: 〜たばかり / 〜ところ / 〜らしい・ようだ', 'Mô tả sốt, ho, đau bụng & nghe dặn uống thuốc', 'Hiểu liều uống thuốc sáng/trưa/tối'),
      day(6, 'Thứ 7', 'Củng cố Bài 7–9 + Ôn A–B', 'Danh sách cần học lại Bài 1–9', 'Liên kết kiến thức: đi tàu → trường → konbini → phòng khám', 'Shadowing thử thách toàn cụm N4', 'Chốt chặng trước/đúng đầu tháng 1/2027'),
      day(7, 'Chủ nhật', 'Ngày củng cố nhẹ Tuần 4', 'Flashcard lọc mục chưa vững', 'Nghe lại hội thoại tốc độ tự nhiên', 'Ôn nhẹ ghi chú lỗi hay gặp', 'Chuẩn bị tuần cuối hoàn tất N4', true),
    ],
  },
  {
    week: 5,
    dateRange: '05/01 – 11/01/2027',
    title: 'Giai đoạn C (Hoàn tất) · Làm thêm & Đệm sang N3',
    focus: 'Bài 10 (Baito) + Bài 11 (Tổng hợp N4 & Phản xạ tự nhiên)',
    outcome: 'Hoàn tất độ phủ ngữ pháp/từ vựng JLPT N4 và sẵn sàng chuyển tiếp lên lộ trình N3.',
    days: [
      day(1, 'Thứ 2', 'Bài 10 · Phỏng vấn Baito & Kính ngữ', 'Ôn kính ngữ dịch vụ Konbini', 'Bài 10: 尊敬語・謙譲語 trọn cụm', 'Trả lời phỏng vấn lịch trình rảnh & kinh nghiệm', 'Phân biệt đúng Tôn kính ngữ vs Khiêm nhường ngữ'),
      day(2, 'Thứ 3', 'Bài 10 · Nhận ca & Giao tiếp nơi làm', 'Ôn xin phép & báo muộn', 'Bài 10: 〜てくださる / 〜ていただく / 〜てさしあげる', 'Xin đổi ca & nghe chỉ dẫn từ quản lý (店長)', 'Hoàn thành Bài 10 (11 phiên)'),
      day(3, 'Thứ 4', 'Bài 11 · Rà soát toàn bộ độ phủ N4', 'Danh sách cần học lại toàn khóa', 'Bài 11: Liên từ, phó từ N4 & nối câu dài', 'Kể một câu chuyện trọn vẹn 1–2 phút', 'Không còn lỗ hổng ngữ pháp N4 lớn'),
      day(4, 'Thứ 5', 'Bài 11 · Xử lý tình huống phát sinh', 'Ôn lại Trường học + Konbini', 'Bài 11: Chuyển đổi linh hoạt lịch sự ↔ thân mật', 'Xử lý mất đồ, hỏi nhầm đường, nhờ giúp gấp', 'Phản xạ nói không ngắt quãng dài'),
      day(5, 'Thứ 6', 'Tổng kiểm tra độ phủ N4 (không áp lực điểm)', 'Rà 100% Kanji & Từ vựng cốt lõi', 'Làm 1 đề mô phỏng N4 trên /exams để rà điểm yếu', 'Nghe lại các đoạn sai trong ngữ cảnh', 'Khoanh vùng chính xác mục cần mang sang N3'),
      day(6, 'Thứ 7', 'Hoàn thiện bộ câu cá nhân khi sang Nhật', 'Flashcard lọc toàn bộ thẻ còn Đang học', 'Tùy biến lại 10 mẫu câu tự giới thiệu/xin phép/konbini', 'Shadowing 1.0x–1.15x trọn bộ', 'Tất cả mục trọng tâm đạt Đã nhớ / Có thể sử dụng'),
      day(7, 'Chủ nhật', 'Ngày củng cố nhẹ · Chốt lộ trình N4 → N3', 'Xem lại Danh sách cần học lại cuối cùng', 'Nghe nhẹ toàn bộ hội thoại yêu thích', 'Tổng kết hành trang giao tiếp tại Nhật', 'Sẵn sàng bước vào N3!', true),
    ],
  },
]

export const getWeekPlan = (week: number) => STUDY_PLAN.find((item) => item.week === week) ?? STUDY_PLAN[0]!
