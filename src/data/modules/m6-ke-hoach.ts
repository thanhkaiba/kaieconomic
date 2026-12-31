import type { Module } from '../types'

export const m6: Module = {
  id: 'ke-hoach',
  title: 'Kế hoạch tài chính',
  tagline: 'Ghép mọi mảnh lại thành một lộ trình của riêng bạn.',
  icon: 'flag',
  lessons: [
    {
      id: 'muc-tieu',
      title: 'Đặt mục tiêu tài chính',
      minutes: 5,
      tool: 'muc-tieu',
      summary: '"Muốn có nhiều tiền" không phải là mục tiêu. "Có 300 triệu trả trước mua nhà vào tháng 6 năm 2030" mới là mục tiêu.',
      blocks: [
        {
          t: 'p',
          text: 'Tiền không có mục tiêu sẽ tự tìm đường ra đi. Một mục tiêu rõ ràng biến việc tiết kiệm từ sự **hy sinh** mơ hồ thành việc **mua** một thứ cụ thể cho tương lai.',
        },
        { t: 'h', text: 'Mục tiêu tốt có ba thứ' },
        {
          t: 'list',
          items: [
            '**Con số** — cần bao nhiêu tiền?',
            '**Thời hạn** — cần vào lúc nào?',
            '**Lý do** — vì sao nó quan trọng với bạn? Lý do càng thật, bạn càng bền.',
          ],
        },
        { t: 'h', text: 'Thời hạn quyết định nơi để tiền' },
        {
          t: 'table',
          head: ['Loại mục tiêu', 'Thời hạn', 'Ví dụ', 'Nên để ở'],
          rows: [
            ['Ngắn hạn', 'Dưới 2 năm', 'Quỹ khẩn cấp, du lịch, cưới hỏi', 'Tiết kiệm ngân hàng'],
            ['Trung hạn', '2–7 năm', 'Trả trước mua nhà, mua xe, học cao học', 'Tiết kiệm, quỹ trái phiếu, một phần quỹ cân bằng'],
            ['Dài hạn', 'Trên 7 năm', 'Học phí đại học của con, nghỉ hưu', 'Quỹ cổ phiếu, ETF là chính'],
          ],
        },
        {
          t: 'p',
          text: 'Nguyên tắc: **càng gần ngày cần tiền, càng phải an toàn**. Tiền cho mục tiêu dài hạn mới nên chấp nhận biến động để đổi lấy tăng trưởng.',
        },
        {
          t: 'example',
          title: 'Chia mục tiêu lớn thành việc hằng tháng',
          text: 'Mục tiêu: 300 triệu trả trước mua nhà sau 5 năm, hiện có 50 triệu. Nếu gửi tiết kiệm lãi 5%/năm, bạn cần góp khoảng **3,5 triệu mỗi tháng**. Con số 300 triệu nghe xa vời, nhưng 3,5 triệu mỗi tháng là thứ bạn có thể bắt đầu ngay từ kỳ lương tới.',
        },
        {
          t: 'tip',
          text: 'Mở **mỗi mục tiêu một tài khoản hoặc một sổ riêng** và đặt tên cho nó ("Nhà 2030", "Đại học của Bống"). Nhìn một con số có tên tăng lên mỗi tháng tạo động lực hơn nhiều so với một tài khoản chung.',
        },
        {
          t: 'warn',
          text: 'Có nhiều mục tiêu cùng lúc là bình thường, nhưng đừng bỏ qua thứ tự nền tảng: quỹ khẩn cấp và trả nợ lãi cao luôn đi trước.',
        },
      ],
      takeaways: [
        'Mục tiêu tốt có con số, thời hạn và lý do.',
        'Thời hạn càng ngắn thì kênh giữ tiền càng phải an toàn.',
        'Đổi mục tiêu lớn thành số tiền cần góp mỗi tháng.',
      ],
      quiz: [
        {
          q: 'Mục tiêu nào được đặt tốt nhất?',
          options: [
            'Tôi muốn giàu có',
            'Tôi sẽ tiết kiệm nhiều hơn',
            'Tôi sẽ có 200 triệu để mua xe vào tháng 12 năm 2028',
            'Tôi sẽ đầu tư khi có tiền',
          ],
          answer: 2,
          explain: 'Chỉ lựa chọn này có con số cụ thể, thời hạn cụ thể và mục đích rõ ràng.',
        },
        {
          q: 'Tiền để dành cho đám cưới vào năm sau nên để ở đâu?',
          options: ['Quỹ cổ phiếu', 'Tiết kiệm ngân hàng', 'Tiền mã hoá', 'Cổ phiếu một công ty nhỏ'],
          answer: 1,
          explain: 'Mục tiêu ngắn hạn cần sự an toàn. Các kênh biến động có thể giảm giá đúng lúc bạn cần rút.',
        },
        {
          q: 'Vì sao nên quy mục tiêu lớn ra số tiền cần góp hằng tháng?',
          options: [
            'Để con số trông nhỏ hơn và biết ngay việc cần làm mỗi kỳ lương',
            'Vì ngân hàng yêu cầu',
            'Để được lãi suất cao hơn',
            'Vì mục tiêu lớn là không thể đạt được',
          ],
          answer: 0,
          explain: 'Một con số hằng tháng biến mục tiêu xa vời thành hành động cụ thể và dễ tự động hoá.',
        },
      ],
    },
    {
      id: 'tu-do-tai-chinh',
      title: 'Tự do tài chính và quy tắc 4%',
      minutes: 6,
      tool: 'tu-do-tai-chinh',
      summary: 'Tự do tài chính không có nghĩa là thật giàu. Nó có nghĩa là tài sản của bạn đủ trả các hoá đơn.',
      blocks: [
        {
          t: 'p',
          text: 'Bạn đạt **tự do tài chính** khi thu nhập từ tài sản đủ trang trải chi phí sống, nên đi làm trở thành **lựa chọn** chứ không còn là bắt buộc. Con số cần có vì thế không phụ thuộc vào lương, mà phụ thuộc vào **mức chi tiêu** của bạn.',
        },
        { t: 'h', text: 'Quy tắc 4% (hay quy tắc 25 lần)' },
        {
          t: 'p',
          text: 'Các nghiên cứu trên dữ liệu lịch sử thị trường Mỹ cho thấy: một danh mục gồm cổ phiếu và trái phiếu có thể cho phép rút khoảng **4% mỗi năm** (điều chỉnh theo lạm phát) trong ít nhất 30 năm mà không cạn. Đảo ngược lại, bạn cần số vốn bằng khoảng **25 lần chi tiêu một năm**.',
        },
        {
          t: 'table',
          head: ['Chi tiêu mỗi tháng', 'Chi tiêu mỗi năm', 'Số vốn cần có (×25)'],
          rows: [
            ['15 triệu', '180 triệu', '4,5 tỷ'],
            ['25 triệu', '300 triệu', '7,5 tỷ'],
            ['40 triệu', '480 triệu', '12 tỷ'],
          ],
        },
        {
          t: 'warn',
          text: 'Quy tắc 4% dựa trên dữ liệu thị trường Mỹ và chỉ là **mốc tham khảo**, không phải lời bảo đảm. Ở Việt Nam, lạm phát và biến động thị trường khác đi, nên nhiều người chọn mức thận trọng hơn là 3–3,5% (tương đương khoảng 29–33 lần chi tiêu năm).',
        },
        { t: 'h', text: 'Tỷ lệ tiết kiệm quyết định tốc độ' },
        {
          t: 'p',
          text: 'Tỷ lệ tiết kiệm tác động **hai lần**: tiết kiệm nhiều hơn thì vốn lớn nhanh hơn, đồng thời chi tiêu thấp hơn nên đích đến cũng gần hơn.',
        },
        {
          t: 'table',
          head: ['Tỷ lệ tiết kiệm', 'Số năm đi làm ước tính để đạt tự do tài chính'],
          rows: [
            ['10%', 'Khoảng 51 năm'],
            ['20%', 'Khoảng 37 năm'],
            ['30%', 'Khoảng 28 năm'],
            ['50%', 'Khoảng 17 năm'],
          ],
        },
        {
          t: 'p',
          text: 'Bảng trên do KaiEconomic tự tính, giả định bắt đầu từ con số 0, lợi nhuận thực 5%/năm sau lạm phát (ghép lãi theo năm) và áp dụng quy tắc 4%. Công cụ Tự do tài chính ghép lãi theo tháng nên cho kết quả sớm hơn khoảng nửa năm đến một năm. Con số thực tế của bạn sẽ khác, nhưng bài học không đổi: **mỗi 10% tiết kiệm thêm rút ngắn con đường đi nhiều năm**.',
        },
        {
          t: 'tip',
          text: 'Tự do tài chính không phải là tất cả hoặc không có gì. Mỗi cột mốc đều mua thêm cho bạn sự tự do: có 6 tháng chi tiêu là dám nghỉ một công việc tồi, có 5 năm chi tiêu là dám thử đổi nghề.',
        },
      ],
      takeaways: [
        'Tự do tài chính là khi thu nhập từ tài sản đủ trang trải chi tiêu.',
        'Mốc tham khảo: số vốn bằng khoảng 25 lần chi tiêu một năm (thận trọng hơn: khoảng 29–33 lần).',
        'Tỷ lệ tiết kiệm là yếu tố quyết định bạn đến đích nhanh hay chậm.',
      ],
      quiz: [
        {
          q: 'Theo quy tắc 4%, nếu chi tiêu 20 triệu/tháng, bạn cần số vốn khoảng bao nhiêu để tự do tài chính?',
          options: ['2,4 tỷ', '4,8 tỷ', '6 tỷ', '10 tỷ'],
          answer: 2,
          explain: 'Chi tiêu năm là 240 triệu. Nhân 25 được 6 tỷ.',
        },
        {
          q: 'Con số tự do tài chính của một người phụ thuộc chủ yếu vào đâu?',
          options: ['Mức lương', 'Mức chi tiêu', 'Tuổi tác', 'Nghề nghiệp'],
          answer: 1,
          explain: 'Đích đến bằng một bội số của chi tiêu. Người chi tiêu ít cần số vốn nhỏ hơn dù lương thế nào.',
        },
        {
          q: 'Vì sao tăng tỷ lệ tiết kiệm lại rút ngắn đường đến tự do tài chính rất mạnh?',
          options: [
            'Vì ngân hàng thưởng lãi cho người tiết kiệm nhiều',
            'Vì nó vừa làm vốn lớn nhanh hơn, vừa làm số vốn cần có nhỏ đi',
            'Vì người tiết kiệm nhiều được giảm thuế',
            'Vì thị trường tăng nhanh hơn với người tiết kiệm',
          ],
          answer: 1,
          explain: 'Tiết kiệm nhiều hơn nghĩa là góp nhiều hơn và đồng thời sống với mức chi thấp hơn, nên đích đến cũng gần lại.',
        },
      ],
    },
    {
      id: 'lo-trinh',
      title: 'Lộ trình 7 bước cho người bắt đầu',
      minutes: 6,
      tool: 'suc-khoe-tai-chinh',
      summary: 'Bạn không cần làm mọi thứ cùng lúc. Chỉ cần làm đúng việc tiếp theo.',
      blocks: [
        {
          t: 'p',
          text: 'Đây là bài tổng kết. Mọi thứ bạn đã học được xếp thành một thứ tự hợp lý. Hãy tìm xem mình đang ở bước nào và tập trung vào **đúng một bước đó**.',
        },
        {
          t: 'list',
          items: [
            '**Bước 1 — Biết con số của mình.** Ghi chép thu chi một tháng, tính dòng tiền và tài sản ròng.',
            '**Bước 2 — Lập ngân sách và trả cho mình trước.** Tự động chuyển ít nhất 10–20% thu nhập đi ngay ngày nhận lương.',
            '**Bước 3 — Quỹ khẩn cấp khởi đầu.** Một tháng chi tiêu thiết yếu, để chặn việc phải vay nóng.',
            '**Bước 4 — Trả hết nợ lãi cao.** Thẻ tín dụng, vay tiêu dùng, trả góp. Dùng phương pháp tuyết lở hoặc quả cầu tuyết.',
            '**Bước 5 — Hoàn thiện quỹ khẩn cấp và bảo hiểm.** Đủ 3–6 tháng chi tiêu, có bảo hiểm y tế và bảo hiểm phù hợp cho người trụ cột.',
            '**Bước 6 — Đầu tư định kỳ dài hạn.** Mỗi tháng mua quỹ ETF hoặc quỹ mở theo tỷ lệ phân bổ đã chọn. Tự động hoá.',
            '**Bước 7 — Xem lại mỗi năm.** Tính lại tài sản ròng, tái cân bằng danh mục, tăng mức góp khi thu nhập tăng.',
          ],
        },
        { t: 'h', text: 'Vì sao thứ tự này?' },
        {
          t: 'p',
          text: 'Vì mỗi bước **bảo vệ** bước sau. Đầu tư khi chưa có quỹ khẩn cấp, bạn sẽ phải bán lỗ khi gặp biến cố. Đầu tư trong lúc còn nợ lãi 30%/năm, bạn đang đổ nước vào một cái xô thủng. Trả xong nợ lãi cao chính là khoản đầu tư có lợi nhuận chắc chắn nhất.',
        },
        {
          t: 'example',
          title: 'Một năm của Hà',
          text: 'Hà 27 tuổi, lương 16 triệu, nợ thẻ tín dụng 18 triệu, không có tiết kiệm. Tháng 1: ghi chép chi tiêu, phát hiện 3 triệu mỗi tháng cho đặt đồ ăn và các gói đăng ký. Tháng 2–3: để dành 8 triệu làm quỹ khởi đầu, vẫn trả khoản tối thiểu của thẻ. Tháng 4–8: dồn 4 triệu mỗi tháng, trả sạch nợ thẻ cả gốc lẫn lãi. Tháng 9–12: tiếp tục xây quỹ khẩn cấp và bắt đầu mua chứng chỉ quỹ 1 triệu mỗi tháng. Cuối năm Hà chưa giàu, nhưng đã **hết nợ, có đệm an toàn và có thói quen**. Mọi thứ về sau được xây trên nền đó.',
        },
        { t: 'h', text: 'Năm điều đáng nhớ nhất' },
        {
          t: 'list',
          items: [
            'Tiêu **ít hơn** số kiếm được, và đầu tư phần chênh lệch.',
            'Bắt đầu **sớm**, dù nhỏ. Thời gian là tài sản quý nhất.',
            '**Đa dạng hoá**, phí thấp, nắm giữ dài hạn.',
            'Không đầu tư vào thứ mình **không hiểu**. Lãi cao luôn kèm rủi ro cao.',
            '**Thói quen** thắng kiến thức. Tự động hoá để thói quen tự chạy.',
          ],
        },
        {
          t: 'tip',
          text: 'Nội dung trong ứng dụng này là kiến thức phổ thông để bạn tự đưa ra quyết định, **không phải lời khuyên đầu tư cá nhân**. Với các quyết định lớn, hãy tìm hiểu thêm hoặc hỏi một chuyên gia tài chính độc lập.',
        },
      ],
      takeaways: [
        'Thứ tự: biết con số → ngân sách → quỹ khởi đầu → trả nợ lãi cao → quỹ đầy đủ và bảo hiểm → đầu tư → xem lại hằng năm.',
        'Mỗi bước bảo vệ bước tiếp theo, đừng nhảy cóc.',
        'Tiêu ít hơn kiếm được, bắt đầu sớm, đa dạng hoá và kiên nhẫn.',
      ],
      quiz: [
        {
          q: 'Bạn có 20 triệu nợ thẻ tín dụng lãi 30%/năm và 20 triệu tiền nhàn rỗi (ngoài quỹ khẩn cấp khởi đầu). Nên làm gì trước?',
          options: [
            'Mua cổ phiếu để kiếm lời trả nợ',
            'Trả hết nợ thẻ tín dụng',
            'Gửi tiết kiệm lãi 5%/năm',
            'Mua vàng tích trữ',
          ],
          answer: 1,
          explain: 'Trả khoản nợ lãi 30% tương đương một khoản đầu tư lãi chắc chắn 30%, cao hơn hẳn mọi kênh an toàn.',
        },
        {
          q: 'Vì sao nên có quỹ khẩn cấp trước khi đầu tư?',
          options: [
            'Vì quỹ khẩn cấp sinh lãi cao hơn',
            'Để không phải bán khoản đầu tư với giá lỗ khi gặp biến cố',
            'Vì luật yêu cầu như vậy',
            'Vì đầu tư chỉ dành cho người giàu',
          ],
          answer: 1,
          explain: 'Biến cố thường đến đúng lúc thị trường xấu. Quỹ khẩn cấp giúp khoản đầu tư dài hạn được yên.',
        },
        {
          q: 'Bước nào nên làm đầu tiên trong lộ trình?',
          options: [
            'Mở tài khoản chứng khoán',
            'Mua bảo hiểm nhân thọ',
            'Ghi chép thu chi để biết dòng tiền và tài sản ròng của mình',
            'Vay mua nhà',
          ],
          answer: 2,
          explain: 'Mọi kế hoạch đều bắt đầu từ việc biết mình đang ở đâu.',
        },
      ],
    },
  ],
}
