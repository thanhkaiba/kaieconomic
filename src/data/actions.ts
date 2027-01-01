import type { ToolId } from './types'

// "Việc làm ngay": mỗi bài một việc nhỏ, làm được trong 5–15 phút, để kiến thức thành hành động.

export interface LessonAction {
  text: string
  /** Công cụ trong app giúp làm việc này */
  tool?: ToolId
}

export const actions: Record<string, LessonAction> = {
  // Chương: Kinh tế quanh ta
  'tien-la-gi': { text: 'Ghi ra bạn đang giữ tiền ở những dạng nào: tiền mặt, tài khoản thanh toán, sổ tiết kiệm, ví điện tử. Mỗi dạng bao nhiêu?' },
  'lam-phat': { text: 'Nhớ lại giá một món bạn mua thường xuyên cách đây 5 năm và hôm nay, rồi xem sức mua của 10 triệu thay đổi ra sao.', tool: 'lam-phat' },
  'lai-suat': { text: 'Mở ứng dụng ngân hàng, xem lãi suất tiết kiệm kỳ hạn 12 tháng và lãi suất khoản vay bạn đang có (nếu có).' },
  'cung-cau': { text: 'Chọn một món bạn thấy vừa tăng hoặc giảm giá gần đây và tự giải thích: cung thay đổi hay cầu thay đổi?' },
  'chu-ky-kinh-te': { text: 'Viết câu trả lời cho câu hỏi: nếu mất thu nhập 3 tháng trong một đợt suy thoái, mình sống bằng gì?' },
  'ty-gia': { text: 'Liệt kê 3 khoản chi của bạn chịu ảnh hưởng của giá đô la: xăng, đồ điện tử, du lịch nước ngoài...' },

  // Chương: Dòng tiền cá nhân
  'dong-tien-la-gi': { text: 'Cộng tổng tiền vào và tổng tiền ra của tháng vừa rồi. Dòng tiền của bạn dương hay âm?', tool: 'suc-khoe-tai-chinh' },
  'tai-san-tieu-san': { text: 'Liệt kê 5 món giá trị nhất bạn sở hữu và đánh dấu: món nào bỏ tiền vào ví, món nào lấy tiền ra.' },
  'gia-tri-rong': { text: 'Tính tài sản ròng hôm nay: tổng những gì bạn có trừ tổng những gì bạn nợ. Ghi lại để so sau 6 tháng.', tool: 'suc-khoe-tai-chinh' },
  'cac-loai-thu-nhap': { text: 'Viết ra một nguồn thu nhập thứ hai bạn có thể thử trong 3 tháng tới, dù nhỏ.' },

  // Chương: Quản lý tiền
  'ngan-sach': { text: 'Nhập thu nhập của bạn vào công cụ chia ngân sách và so với chi tiêu thực tế tháng trước.', tool: 'ngan-sach' },
  'tra-cho-minh-truoc': { text: 'Đặt lệnh chuyển tiền tự động sang tài khoản tiết kiệm vào đúng ngày nhận lương, dù chỉ 5% thu nhập.' },
  'quy-khan-cap': { text: 'Tính quỹ khẩn cấp bạn cần và mở một tài khoản riêng cho nó ngay hôm nay.', tool: 'quy-khan-cap' },
  'no-tot-no-xau': { text: 'Liệt kê mọi khoản nợ kèm lãi suất mỗi năm. Khoản lãi cao nhất là khoản cần trả trước.', tool: 'khoan-vay' },
  'bao-hiem': { text: 'Kiểm tra thẻ bảo hiểm y tế của bạn và người thân còn hạn không. Nếu có hợp đồng bảo hiểm khác, đọc lại phần quyền lợi và loại trừ.' },

  // Chương: Đầu tư cơ bản
  'lai-kep': { text: 'Nhập số tiền bạn có thể góp mỗi tháng vào công cụ lãi kép và xem con số sau 20 năm.', tool: 'lai-kep' },
  'rui-ro-loi-nhuan': { text: 'Viết ra: nếu khoản đầu tư giảm 30% trong một năm, mình sẽ làm gì? Câu trả lời cho biết mức rủi ro hợp với bạn.' },
  'tiet-kiem-trai-phieu': { text: 'So sánh lãi suất tiết kiệm 12 tháng ở 3 ngân hàng, và kiểm tra tiền gửi của bạn ở mỗi nơi có vượt hạn mức bảo hiểm tiền gửi không.' },
  'co-phieu': { text: 'Chọn một công ty bạn dùng sản phẩm hằng ngày, tìm xem nó có niêm yết không và kiếm tiền bằng cách nào. Chưa cần mua.' },
  'quy-etf': { text: 'Tìm một quỹ chỉ số hoặc ETF đang có ở Việt Nam và đọc trang thông tin: phí quản lý bao nhiêu, bám theo chỉ số nào?' },
  'vang-bds-crypto': { text: 'Với mỗi tài sản bạn đang có hoặc định mua, viết một câu: nó sinh ra dòng tiền gì, hay chỉ trông vào giá tăng?' },
  'da-dang-hoa': { text: 'Vẽ chiếc bánh tài sản của bạn: bao nhiêu phần trăm tiền mặt, tiết kiệm, cổ phiếu hay quỹ, vàng, nhà đất?' },
  dca: { text: 'Chọn một số tiền bạn chắc chắn góp được mỗi tháng trong 5 năm tới và ghi lại ngày sẽ góp.', tool: 'lai-kep' },

  // Chương: Tâm lý và cạm bẫy
  'bay-tam-ly': { text: 'Nhớ lại một quyết định tiền bạc bạn từng hối tiếc và gọi tên cái bẫy tâm lý đứng sau nó.' },
  'lua-dao': { text: 'Kể các dấu hiệu lừa đảo trong bài cho một người thân lớn tuổi.' },
  'don-bay': { text: 'Nếu bạn đang vay: tính xem khoản trả nợ hằng tháng chiếm bao nhiêu phần trăm thu nhập.', tool: 'khoan-vay' },
  'lam-phat-loi-song': { text: 'Viết quy tắc cho lần tăng lương tới: bao nhiêu phần trăm phần tăng sẽ chuyển thẳng vào tiết kiệm?' },

  // Chương: Bắt tay đầu tư
  'san-sang-dau-tu': { text: 'Tự kiểm tra bốn điều kiện: nợ lãi cao, quỹ khẩn cấp, bảo hiểm y tế, tiền chưa cần trong 5 năm. Ghi lại điều còn thiếu.', tool: 'suc-khoe-tai-chinh' },
  'mo-tai-khoan': { text: 'Tra tên một công ty quản lý quỹ hoặc công ty chứng khoán trên ssc.gov.vn. Nếu có tên, mở tài khoản (chưa cần nạp tiền).' },
  'mua-lan-dau': { text: 'Đọc bản thông tin tóm tắt của một quỹ và ghi ra ba con số: phí mua, phí bán, phí quản lý. Nếu đã sẵn sàng, đặt lệnh đầu tiên với số tiền nhỏ.' },
  'phi-va-thue': { text: 'Mở biểu phí nơi bạn có tài khoản, cộng tổng chi phí cho một lần mua và một lần bán.' },
  'tu-dong-hoa': { text: 'Đặt lệnh chuyển tiền định kỳ vào tài khoản đầu tư sau ngày lương, và đặt lịch nhắc xem lại danh mục vào một ngày cố định mỗi năm.', tool: 'muc-tieu' },

  // Chương: Kế hoạch tài chính
  'muc-tieu': { text: 'Viết một mục tiêu tài chính có con số và thời hạn, rồi tính số tiền cần góp mỗi tháng.', tool: 'muc-tieu' },
  'tu-do-tai-chinh': { text: 'Tính con số tự do tài chính của riêng bạn từ chi tiêu hằng tháng.', tool: 'tu-do-tai-chinh' },
  'lo-trinh': { text: 'Xác định bạn đang ở bậc nào của lộ trình và viết ra đúng một việc sẽ làm trong tuần này để lên bậc kế.' },

  // Chương: Khởi nghiệp và kinh doanh nhỏ
  'thu-truoc-khi-mo': { text: 'Viết ra khách hàng cụ thể của bạn là ai, rồi nói chuyện với 5 người như thế trong tuần này về cách họ đang giải quyết vấn đề.' },
  'lai-gop-moi-don-vi': { text: 'Tính lãi gộp cho một sản phẩm bạn định bán: giá bán trừ mọi chi phí phát sinh theo từng món, riêng cho từng kênh bán.', tool: 'hoa-von' },
  'diem-hoa-von': { text: 'Nhập con số của bạn vào công cụ điểm hoà vốn: mỗi ngày cần bán bao nhiêu mới hết lỗ?', tool: 'hoa-von' },
  'dong-tien-kinh-doanh': { text: 'Lập bảng tiền vào, tiền ra cho 13 tuần tới, dù chỉ ước lượng. Tuần nào số dư thấp nhất?' },
  'von-va-gioi-han': { text: 'Viết ra hai con số trước khi bắt đầu: số tiền tối đa chấp nhận mất và thời hạn. Đưa cho một người thân giữ.' },
  'phap-ly-va-thue': { text: 'Hỏi cơ quan thuế địa phương hoặc một dịch vụ kế toán về nghĩa vụ thuế hiện hành cho mô hình bạn định làm.' },
}
