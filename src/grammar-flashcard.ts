import type { GrammarComparisonTable, GrammarItem } from "./data";
import { grammarCanonicalKey } from "./lessons";

export interface GrammarComparisonHint {
  tableTitle: string;
  peers: string[];
  whenToUse: string;
  difference: string;
}

/**
 * Bản gợi ý tiếng Việt sạch (không chứa ký tự tiếng Nhật gây lộ đáp án)
 * dành cho mặt trước chiều Việt -> Nhật của những mẫu có chú thích kana/kanji trong useVi.
 */
const CLEAN_VI_PROMPTS: Record<string, string> = {
  "l1-p1-takunai": "Cách nói bản thân không muốn làm hành động gì đó (phủ định mong muốn).",
  "l1-p1-futsuu": "Cách chia động từ, tính từ, danh từ sang dạng ngắn thân mật với bạn bè hoặc đứng trước mẫu nối.",
  "l1-g-08": "Phân biệt hai trợ từ: nêu chủ đề đang nói và nhấn mạnh chủ thể hoặc từ để hỏi.",
  "l1-g-14": "Bộ ba trợ từ đặt cuối câu để hỏi, tìm sự đồng tình hoặc thông báo điều mới.",
  "l1-g-53": "Quy tắc nối động từ, tính từ hoặc danh từ trước từ chỉ thời điểm 'khi...'.",
  "l1-g-39": "Phân biệt trợ từ khi hành động hướng về một phía và khi hai bên cùng gặp gỡ, trao đổi.",
  "l1-g-42": "Phân biệt trợ từ đi với phương tiện di chuyển và trợ từ dùng cho hành động bước lên xe.",
  "l1-g-45": "Phân biệt trợ từ liệt kê hết toàn bộ và trợ từ liệt kê vài ví dụ tiêu biểu.",
  "l1-g-49": "Phân biệt ba trợ từ cuối câu: xác nhận đồng cảm, nhấn thông tin mới và kiểm tra lại cho chắc.",
  "l3-g-10": "Cách ước chừng thời gian, giá cả hay số lượng ('khoảng...') bằng biến âm mềm.",
  "l4-g-1": "Phân biệt hai loại động từ: hành động có người tác động trực tiếp và sự việc tự diễn ra hay trạng thái.",
  "l9-g-1": "Thể diễn tả ai đó có khả năng hoặc đủ điều kiện thực hiện một việc.",
  "l13-g-5": "Cách nói trang trọng hơn để diễn tả không làm việc này mà làm việc kia hoặc vẫn giữ nguyên.",
  "l15-g-6": "Cách nói dự định cá nhân vững chắc so với lịch trình đã lên kế hoạch sẵn.",
  "l16-g-3": "Dạng nói rút gọn thân mật mang nghĩa 'làm sẵn trước một việc'.",
  "l16-g-4": "Dạng nói rút gọn thân mật mang nghĩa 'đang làm hoặc đang ở trạng thái...'.",
  "l16-g-7": "Dạng nói rút gọn thân mật mang nghĩa 'có lẽ / biết đâu'.",
  "l16-g-8": "Dạng nói rút gọn thân mật thay cho trích dẫn ('nghe nói / tên là / bảo là').",
  "l16-g-9": "Dạng nói rút gọn thân mật dùng để ví von ('giống như là').",
  "l16-g-15": "Hậu tố gắn sau danh từ chỉ đang trong quá trình diễn ra việc gì hoặc khắp khoảng không gian, thời gian.",
  "l16-g-29": "Cách ước chừng thời gian, giá cả hay số lượng ('khoảng...') bằng biến âm mềm.",
  "l16-g-31": "Cách nói trong hội thoại thân mật dùng để nêu ví dụ đại khái ('...hay gì đó') hoặc tỏ ý nhẹ nhàng.",
};

const JP_CHAR_RE = /[\u3040-\u30ff\u4e00-\u9faf〜・]+/g;

export function getGrammarViPrompt(g: GrammarItem): string {
  const mapped = CLEAN_VI_PROMPTS[g.id];
  if (mapped) return mapped;

  let text = g.useVi.trim();
  if (JP_CHAR_RE.test(text)) {
    text = text
      .replace(/\([^)]*[\u3040-\u30ff\u4e00-\u9faf〜][^)]*\)/g, "")
      .replace(JP_CHAR_RE, "...")
      .replace(/\s+/g, " ")
      .replace(/\s+([,.;:!?])/g, "$1")
      .trim();
  }
  return text || "Nhớ lại cấu trúc tiếng Nhật diễn tả tình huống bên dưới.";
}

function matchesComparisonTarget(patternOrAnchor: string, grammarTitle: string): boolean {
  const cleanTitle = grammarTitle.replace(/[\s　]/g, "").toLowerCase();
  const cleanPat = patternOrAnchor.replace(/[\s　]/g, "").toLowerCase();
  const canonTitle = grammarCanonicalKey(grammarTitle);
  const canonPat = grammarCanonicalKey(patternOrAnchor);
  return (
    canonTitle === canonPat ||
    cleanTitle === cleanPat ||
    cleanTitle.includes(cleanPat) ||
    cleanPat.includes(cleanTitle)
  );
}

export function getGrammarComparisonHint(
  g: GrammarItem,
  comparisonTables?: GrammarComparisonTable[],
): GrammarComparisonHint | null {
  if (!comparisonTables?.length) return null;
  for (const tbl of comparisonTables) {
    const matchedIdx = tbl.rows.findIndex((row) => matchesComparisonTarget(row.pattern, g.title));
    if (matchedIdx < 0) continue;
    const matchedRow = tbl.rows[matchedIdx]!;
    const peers = tbl.rows
      .filter((_, i) => i !== matchedIdx)
      .map((r) => r.pattern);
    return {
      tableTitle: tbl.title,
      peers,
      whenToUse: matchedRow.whenToUse,
      difference: matchedRow.difference,
    };
  }
  return null;
}
