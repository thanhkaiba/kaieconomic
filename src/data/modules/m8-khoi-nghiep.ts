import type { Module } from '../types'

// Chương dành cho người định kinh doanh nhỏ hoặc khởi nghiệp. Ví dụ xuyên suốt là một quán cà phê nhỏ:
// giá bán 30.000 đồng/ly, chi phí biến đổi 11.000 đồng/ly, chi phí cố định 45 triệu/tháng.
// Phần pháp lý và thuế theo quy định áp dụng đầu năm 2027.

export const m8: Module = {
  id: 'khoi-nghiep',
  title: 'Khởi nghiệp và kinh doanh nhỏ',
  tagline: 'Trước khi nghỉ việc hay thuê mặt bằng: thử nhỏ và tính cho ra con số.',
  icon: 'rocket',
  lessons: [
    {
      id: 'thu-truoc-khi-mo',
      title: 'Bắt đầu từ khách hàng, không phải từ ý tưởng',
      minutes: 5,
      summary: 'Ý tưởng hay thì nhiều. Thứ hiếm là người sẵn sàng trả tiền. Hãy tìm ra họ trước khi bỏ vốn lớn.',
      blocks: [
        {
          t: 'p',
          text: 'Phần lớn việc kinh doanh thất bại không phải vì sản phẩm làm dở, mà vì **làm ra thứ không đủ người cần mua**. Tin tốt là điều này kiểm tra được với rất ít tiền, trước khi bạn ký hợp đồng thuê nhà hay nghỉ việc.',
        },
        { t: 'h', text: 'Ba câu hỏi phải trả lời được' },
        {
          t: 'list',
          items: [
            '**Khách hàng là ai?** Càng cụ thể càng tốt: "dân văn phòng quanh toà nhà X cần bữa trưa dưới 50.000 đồng" tốt hơn "mọi người".',
            '**Hiện giờ họ giải quyết việc đó bằng cách nào?** Đó chính là đối thủ thật của bạn.',
            '**Họ có trả tiền không?** Lời khen không tính. Chỉ có **tiền đặt cọc, đơn đặt trước, khách quay lại** mới tính.',
          ],
        },
        { t: 'h', text: 'Thử nhỏ trước khi làm lớn' },
        {
          t: 'table',
          head: ['Định làm', 'Cách thử với ít tiền'],
          rows: [
            ['Mở tiệm bánh', 'Nhận đơn qua mạng, làm tại nhà 2 tháng'],
            ['Mở quán cà phê', 'Bán mang đi bằng xe đẩy cuối tuần gần nơi định mở'],
            ['Bán quần áo', 'Nhập lô nhỏ, bán trên sàn thương mại điện tử'],
            ['Làm dịch vụ (dạy học, thiết kế)', 'Nhận 3–5 khách đầu tiên ngoài giờ làm'],
          ],
        },
        {
          t: 'example',
          title: 'Chị Lan và tiệm bánh',
          text: 'Chị Lan định bỏ 300 triệu mở tiệm bánh. Thay vào đó, chị nhận đơn online trong 2 tháng với 15 triệu tiền nguyên liệu và dụng cụ. Kết quả: 60 đơn, nhưng chỉ 8 khách đặt lại lần hai, và gần hết đơn rơi vào cuối tuần. Chị biết được ba điều mà không bảng kế hoạch nào nói cho: loại bánh nào bán được, khách có quay lại không, và ngày thường gần như không có đơn.',
        },
        {
          t: 'tip',
          text: 'Đặt **tiêu chí trước khi thử**, ví dụ "nếu sau 2 tháng có 30 khách quay lại thì mới thuê mặt bằng". Có tiêu chí từ trước giúp bạn không tự thuyết phục mình sau đó.',
        },
        {
          t: 'warn',
          text: 'Đừng nghỉ việc khi chưa có khách trả tiền lặp lại. Thu nhập từ công việc hiện tại chính là nguồn vốn rẻ nhất cho giai đoạn thử.',
        },
      ],
      takeaways: [
        'Kiểm tra nhu cầu bằng hành động trả tiền của khách, không phải bằng lời khen.',
        'Thử phiên bản nhỏ nhất có thể bán được trước khi đầu tư lớn.',
        'Đặt tiêu chí đi tiếp hay dừng lại trước khi bắt đầu thử.',
      ],
      quiz: [
        {
          q: 'Bằng chứng nào cho thấy ý tưởng kinh doanh có nhu cầu thật?',
          options: ['Bạn bè đều khen hay', 'Bài đăng có nhiều lượt thích', 'Khách lạ đặt cọc và quay lại mua lần hai', 'Bạn rất tin vào ý tưởng'],
          answer: 2,
          explain: 'Chỉ hành động trả tiền, nhất là trả lần hai, mới cho thấy khách thật sự cần.',
        },
        {
          q: 'Bạn muốn mở quán cà phê với vốn 300 triệu. Bước đầu tiên hợp lý nhất là gì?',
          options: [
            'Ký hợp đồng thuê mặt bằng 3 năm để được giá tốt',
            'Bán thử quy mô nhỏ gần khu vực định mở để đo nhu cầu',
            'Vay thêm để làm quán thật đẹp',
            'Nghỉ việc ngay để tập trung',
          ],
          answer: 1,
          explain: 'Bán thử tốn ít tiền nhưng cho biết điều quan trọng nhất: có đủ khách ở đó hay không.',
        },
        {
          q: 'Vì sao nên đặt tiêu chí "đi tiếp hay dừng" trước khi thử?',
          options: [
            'Để có thứ khoe với nhà đầu tư',
            'Vì khi đã bỏ công sức, ta dễ tự thuyết phục mình rằng kết quả nào cũng ổn',
            'Vì pháp luật yêu cầu',
            'Để bán được giá cao hơn',
          ],
          answer: 1,
          explain: 'Tiêu chí đặt từ trước là cách chống lại thiên kiến của chính mình.',
        },
      ],
    },
    {
      id: 'lai-gop-moi-don-vi',
      title: 'Bán một món lời bao nhiêu?',
      minutes: 5,
      tool: 'hoa-von',
      summary: 'Doanh thu không phải là tiền lời. Trước hết, hãy biết mỗi món bán ra để lại cho bạn bao nhiêu.',
      blocks: [
        {
          t: 'p',
          text: '**Chi phí biến đổi** là những khoản chỉ phát sinh khi bán thêm một món: nguyên liệu, bao bì, phí giao hàng, phí sàn, hoa hồng. Lấy giá bán trừ đi chi phí biến đổi, ta được **lãi gộp trên mỗi đơn vị**: số tiền mỗi món đóng góp để trả tiền mặt bằng, lương và cuối cùng là lợi nhuận.',
        },
        {
          t: 'example',
          title: 'Một ly cà phê 30.000 đồng',
          text: 'Cà phê, sữa, đá: 9.000 đồng. Ly, nắp, ống hút: 2.000 đồng. Tổng chi phí biến đổi **11.000 đồng**. Lãi gộp mỗi ly: 30.000 − 11.000 = **19.000 đồng**, tức khoảng 63% giá bán.',
        },
        { t: 'h', text: 'Cùng một ly, bán qua kênh khác là bài toán khác' },
        {
          t: 'table',
          head: ['', 'Bán tại quán', 'Bán qua ứng dụng giao hàng'],
          rows: [
            ['Giá bán', '30.000 ₫', '30.000 ₫'],
            ['Nguyên liệu, bao bì', '11.000 ₫', '11.000 ₫'],
            ['Phí ứng dụng (ví dụ 25%)', '0 ₫', '7.500 ₫'],
            ['Lãi gộp mỗi ly', '19.000 ₫', '11.500 ₫'],
          ],
        },
        {
          t: 'p',
          text: 'Mức phí ứng dụng ở trên chỉ là ví dụ; mỗi nền tảng và mỗi thời điểm một khác. Điều quan trọng là **tính riêng cho từng kênh bán**, vì một kênh rất đông đơn vẫn có thể gần như không để lại đồng nào.',
        },
        { t: 'h', text: 'Những khoản hay bị quên' },
        {
          t: 'list',
          items: [
            '**Hao hụt**: nguyên liệu hỏng, làm sai, hàng tồn phải bỏ.',
            '**Khuyến mãi**: giảm giá 20% với lãi gộp 63% nghĩa là mất gần một phần ba tiền lời mỗi ly.',
            '**Phí thanh toán, phí giao hàng** mà bạn chịu thay khách.',
          ],
        },
        {
          t: 'tip',
          text: 'Định giá không chỉ là "chi phí cộng thêm một ít". Hãy xem **khách sẵn sàng trả bao nhiêu** cho giá trị họ nhận được, và giá của những lựa chọn thay thế.',
        },
        {
          t: 'warn',
          text: 'Nếu lãi gộp mỗi đơn vị **âm hoặc quá mỏng**, bán càng nhiều càng lỗ. Không có doanh số nào cứu được một món bán lỗ.',
        },
      ],
      takeaways: [
        'Lãi gộp mỗi đơn vị = giá bán trừ chi phí biến đổi.',
        'Tính riêng cho từng kênh bán, vì phí sàn và phí giao hàng thay đổi hẳn bài toán.',
        'Giảm giá ăn thẳng vào lãi gộp, nhiều hơn bạn tưởng.',
      ],
      quiz: [
        {
          q: 'Khoản nào là chi phí biến đổi của một quán cà phê?',
          options: ['Tiền thuê mặt bằng', 'Lương quản lý', 'Ly, nắp và cà phê cho mỗi ly bán ra', 'Tiền mua máy pha'],
          answer: 2,
          explain: 'Chi phí biến đổi tăng theo từng đơn vị bán ra. Tiền thuê và lương cố định phải trả dù bán được bao nhiêu.',
        },
        {
          q: 'Một món bán 50.000 đồng, nguyên liệu và bao bì 20.000 đồng, phí sàn 10.000 đồng. Lãi gộp mỗi món là bao nhiêu?',
          options: ['50.000 đồng', '30.000 đồng', '20.000 đồng', '10.000 đồng'],
          answer: 2,
          explain: '50.000 − 20.000 − 10.000 = 20.000 đồng.',
        },
        {
          q: 'Ly cà phê 30.000 đồng có lãi gộp 19.000 đồng. Nếu giảm giá 20% thì lãi gộp còn bao nhiêu?',
          options: ['19.000 đồng', '15.200 đồng', '13.000 đồng', '6.000 đồng'],
          answer: 2,
          explain: 'Giá còn 24.000 đồng, chi phí biến đổi vẫn 11.000 đồng, lãi gộp còn 13.000 đồng: giảm gần một phần ba.',
        },
      ],
    },
    {
      id: 'diem-hoa-von',
      title: 'Điểm hoà vốn: bán bao nhiêu thì hết lỗ?',
      minutes: 5,
      tool: 'hoa-von',
      summary: 'Một phép chia cho biết việc kinh doanh của bạn cần bán bao nhiêu mỗi ngày chỉ để không lỗ.',
      blocks: [
        {
          t: 'p',
          text: '**Chi phí cố định** là những khoản phải trả dù bán được nhiều hay ít: mặt bằng, lương nhân viên, điện nước cơ bản, khấu hao máy móc, và **lương của chính bạn**.',
        },
        { t: 'h', text: 'Công thức' },
        {
          t: 'p',
          text: '**Điểm hoà vốn (số đơn vị) = Chi phí cố định ÷ Lãi gộp mỗi đơn vị.** Dưới mức này bạn lỗ; trên mức này mỗi đơn vị bán thêm là lợi nhuận.',
        },
        {
          t: 'example',
          title: 'Quán cà phê nhỏ',
          text: 'Chi phí cố định mỗi tháng: mặt bằng 15 triệu, hai nhân viên 16 triệu, điện nước 4 triệu, lương của chủ quán 10 triệu. Tổng **45 triệu**. Lãi gộp mỗi ly 19.000 đồng. Điểm hoà vốn: 45.000.000 ÷ 19.000 ≈ **2.369 ly mỗi tháng**, tức khoảng **79 ly mỗi ngày**.',
        },
        {
          t: 'table',
          head: ['Bán mỗi ngày', 'Mỗi tháng', 'Kết quả'],
          rows: [
            ['60 ly', '1.800 ly', 'Lỗ 10,8 triệu'],
            ['79 ly', '2.370 ly', 'Hoà vốn'],
            ['100 ly', '3.000 ly', 'Lãi 12 triệu'],
          ],
        },
        { t: 'h', text: 'Ba cách hạ điểm hoà vốn' },
        {
          t: 'list',
          items: [
            '**Giảm chi phí cố định**: mặt bằng nhỏ hơn, bắt đầu với ít nhân viên hơn.',
            '**Tăng lãi gộp mỗi đơn vị**: giảm hao hụt, thương lượng giá nhập, bán kèm món có lãi cao.',
            '**Tăng giá** nếu khách vẫn chấp nhận.',
          ],
        },
        {
          t: 'p',
          text: 'Giảm giá để hút khách làm điều ngược lại: lãi gộp mỏng đi nên **điểm hoà vốn tăng lên**. Bán ly 25.000 đồng, quán trên cần khoảng 108 ly mỗi ngày mới hoà vốn.',
        },
        {
          t: 'tip',
          text: 'Với số vốn bỏ ra ban đầu là 300 triệu và lãi 12 triệu mỗi tháng, bạn cần **25 tháng** để thu hồi vốn. Hãy tự hỏi: mình có chấp nhận được con số đó không?',
        },
        {
          t: 'warn',
          text: 'Nếu không tính lương cho chính mình vào chi phí cố định, bạn sẽ thấy "có lãi" trong khi thật ra đang làm không công.',
        },
      ],
      takeaways: [
        'Điểm hoà vốn = chi phí cố định chia cho lãi gộp mỗi đơn vị.',
        'Tính cả lương của chính bạn vào chi phí cố định.',
        'Giảm giá làm điểm hoà vốn cao lên, không thấp đi.',
      ],
      quiz: [
        {
          q: 'Chi phí cố định 30 triệu mỗi tháng, lãi gộp 15.000 đồng mỗi sản phẩm. Cần bán bao nhiêu sản phẩm mỗi tháng để hoà vốn?',
          options: ['200', '1.500', '2.000', '4.500'],
          answer: 2,
          explain: '30.000.000 ÷ 15.000 = 2.000 sản phẩm.',
        },
        {
          q: 'Điều gì xảy ra với điểm hoà vốn khi bạn giảm giá bán?',
          options: ['Giảm xuống', 'Không đổi', 'Tăng lên, vì lãi gộp mỗi đơn vị nhỏ đi', 'Về bằng 0'],
          answer: 2,
          explain: 'Chi phí cố định vẫn thế nhưng mỗi đơn vị đóng góp ít hơn, nên phải bán nhiều hơn mới đủ bù.',
        },
        {
          q: 'Vì sao nên tính lương của chủ vào chi phí cố định?',
          options: [
            'Để được giảm thuế',
            'Vì công sức của bạn có giá; không tính thì lợi nhuận trên giấy cao hơn thực tế',
            'Vì ngân hàng yêu cầu',
            'Không cần tính, chủ thì hưởng lợi nhuận',
          ],
          answer: 1,
          explain: 'Nếu việc kinh doanh không trả nổi mức lương bạn có thể kiếm ở nơi khác, nó chưa thật sự có lãi.',
        },
      ],
    },
    {
      id: 'dong-tien-kinh-doanh',
      title: 'Có lãi mà vẫn hết tiền',
      minutes: 5,
      summary: 'Doanh nghiệp không chết vì lỗ trên sổ sách. Doanh nghiệp chết vì đến ngày trả lương mà tài khoản trống.',
      blocks: [
        {
          t: 'p',
          text: '**Lợi nhuận** là doanh thu trừ chi phí của một giai đoạn. **Dòng tiền** là tiền thật vào và ra tài khoản. Hai thứ này lệch nhau vì tiền thường phải **chi trước, thu sau**.',
        },
        { t: 'h', text: 'Bốn chỗ tiền bị giam' },
        {
          t: 'list',
          items: [
            '**Bán chịu**: hàng đã giao, hoá đơn đã xuất, nhưng khách 30–60 ngày sau mới trả.',
            '**Hàng tồn kho**: tiền nằm trên kệ cho tới khi bán được.',
            '**Tiền cọc và trả trước**: cọc 3 tháng tiền nhà, trả trước cho nhà cung cấp.',
            '**Máy móc, sửa sang**: chi một lần, thu hồi dần trong nhiều năm.',
          ],
        },
        {
          t: 'example',
          title: 'Xưởng may có lãi và sắp vỡ',
          text: 'Xưởng nhận đơn 200 triệu, tính ra lãi 40 triệu. Nhưng xưởng phải ứng trước 160 triệu tiền vải và lương trong tháng này, còn khách **60 ngày sau khi giao hàng** mới thanh toán. Trong tài khoản chỉ có 100 triệu. Đơn hàng có lãi, nhưng xưởng thiếu 60 triệu để trả lương.',
        },
        { t: 'h', text: 'Đường băng' },
        {
          t: 'p',
          text: '**Đường băng = Tiền mặt đang có ÷ Số tiền thâm hụt mỗi tháng.** Có 120 triệu và mỗi tháng chi nhiều hơn thu 20 triệu, bạn còn **6 tháng** để xoay chuyển. Đây là con số người làm chủ phải luôn thuộc lòng.',
        },
        { t: 'h', text: 'Giữ cho tiền chảy' },
        {
          t: 'list',
          items: [
            '**Thu nhanh hơn**: yêu cầu đặt cọc, xuất hoá đơn ngay, nhắc nợ đúng hạn.',
            '**Trả chậm hợp lý**: thương lượng kỳ hạn thanh toán với nhà cung cấp, nhưng luôn trả đúng hẹn.',
            '**Tồn kho gọn**: nhập ít, nhập thường xuyên.',
            '**Dự phòng** 3–6 tháng chi phí cố định, giống quỹ khẩn cấp của gia đình.',
          ],
        },
        {
          t: 'tip',
          text: 'Mỗi tuần dành 15 phút lập **bảng dự báo tiền cho 13 tuần tới**: tuần nào thu bao nhiêu, chi bao nhiêu, số dư cuối tuần còn lại. Bạn sẽ thấy thiếu hụt từ hai tháng trước khi nó xảy ra.',
        },
      ],
      takeaways: [
        'Lợi nhuận là con số trên sổ; dòng tiền là tiền thật trong tài khoản.',
        'Bán chịu, tồn kho và tiền cọc là những nơi giam tiền.',
        'Luôn biết đường băng của mình còn bao nhiêu tháng.',
      ],
      quiz: [
        {
          q: 'Vì sao một doanh nghiệp có lãi vẫn có thể hết tiền?',
          options: [
            'Vì thuế quá cao',
            'Vì tiền phải chi trước trong khi khách trả sau',
            'Vì lợi nhuận luôn bằng dòng tiền',
            'Điều đó không thể xảy ra',
          ],
          answer: 1,
          explain: 'Lợi nhuận ghi nhận khi bán được hàng, còn tiền chỉ về khi khách thanh toán. Khoảng lệch thời gian đó phải có tiền để bù.',
        },
        {
          q: 'Cửa hàng có 90 triệu tiền mặt, mỗi tháng chi nhiều hơn thu 15 triệu. Đường băng là bao nhiêu?',
          options: ['3 tháng', '6 tháng', '9 tháng', '15 tháng'],
          answer: 1,
          explain: '90 ÷ 15 = 6 tháng.',
        },
        {
          q: 'Cách nào cải thiện dòng tiền mà không cần bán thêm hàng?',
          options: [
            'Nhập thật nhiều hàng để được chiết khấu',
            'Cho khách nợ lâu hơn để giữ quan hệ',
            'Yêu cầu khách đặt cọc trước khi làm',
            'Trả trước một năm tiền thuê nhà',
          ],
          answer: 2,
          explain: 'Đặt cọc đưa tiền về sớm hơn. Ba lựa chọn còn lại đều giam thêm tiền.',
        },
      ],
    },
    {
      id: 'von-va-gioi-han',
      title: 'Vốn từ đâu và khi nào nên dừng',
      minutes: 6,
      summary: 'Chọn nguồn vốn là chọn loại rủi ro. Và quyết định dừng ở đâu nên được đưa ra trước khi bắt đầu.',
      blocks: [
        { t: 'h', text: 'Bốn nguồn vốn' },
        {
          t: 'table',
          head: ['Nguồn', 'Ưu điểm', 'Cái giá phải trả'],
          rows: [
            ['Tiền tiết kiệm của mình', 'Không nợ ai, tự quyết', 'Mất là mất tiền của chính mình'],
            ['Người thân, bạn bè', 'Dễ tiếp cận, linh hoạt', 'Rủi ro cho mối quan hệ nếu không rõ ràng'],
            ['Vay ngân hàng', 'Giữ nguyên quyền sở hữu', 'Phải trả gốc và lãi đúng hạn dù đang lỗ'],
            ['Người góp vốn', 'Không phải trả lãi, có thêm người đồng hành', 'Chia quyền sở hữu và quyền quyết định'],
          ],
        },
        {
          t: 'tip',
          text: 'Nhận tiền của người thân, hãy **viết ra giấy**: đây là khoản vay (lãi bao nhiêu, trả khi nào) hay góp vốn (được bao nhiêu phần trăm)? Hai việc này khác hẳn nhau, và sự mập mờ là thứ làm hỏng tình thân.',
        },
        { t: 'h', text: 'Tách tiền nhà và tiền kinh doanh' },
        {
          t: 'list',
          items: [
            'Mở **tài khoản riêng** cho việc kinh doanh. Mọi khoản thu chi của quán đi qua đó.',
            '**Tự trả lương cho mình** một khoản cố định mỗi tháng, thay vì cần thì rút.',
            '**Không đụng vào quỹ khẩn cấp của gia đình.** Đó không phải vốn kinh doanh.',
          ],
        },
        { t: 'h', text: 'Đặt giới hạn thua lỗ từ đầu' },
        {
          t: 'p',
          text: 'Trước khi bắt đầu, hãy viết ra hai con số: **số tiền tối đa chấp nhận mất** và **thời hạn**. Ví dụ "tối đa 150 triệu trong 12 tháng". Khi chạm một trong hai mà các chỉ số chưa đạt, bạn dừng hoặc đổi hướng hẳn.',
        },
        {
          t: 'example',
          title: 'Cái bẫy "đã bỏ ra nhiều rồi"',
          text: 'Sau 10 tháng, anh Tùng đã lỗ 140 triệu. Doanh số đi ngang. Anh nghĩ: "Bỏ bây giờ thì phí 140 triệu", rồi vay thêm 200 triệu. Nhưng 140 triệu đã mất dù anh quyết định thế nào. Câu hỏi đúng là: **nếu hôm nay mới bắt đầu với 200 triệu, mình có chọn đầu tư vào đúng việc này không?**',
        },
        {
          t: 'warn',
          text: 'Không dùng **vay nóng, thẻ tín dụng hay ứng dụng vay tiền** làm vốn kinh doanh. Lãi suất ở đó cao hơn biên lợi nhuận của hầu hết mọi ngành.',
        },
      ],
      takeaways: [
        'Vay thì phải trả dù lỗ; nhận góp vốn thì phải chia quyền sở hữu.',
        'Tách bạch tiền gia đình và tiền kinh doanh bằng tài khoản riêng.',
        'Đặt giới hạn thua lỗ và thời hạn trước khi bắt đầu, rồi tôn trọng nó.',
      ],
      quiz: [
        {
          q: 'Khác biệt chính giữa vay vốn và nhận góp vốn là gì?',
          options: [
            'Vay thì không cần trả',
            'Vay phải trả gốc và lãi dù lỗ; góp vốn thì chia quyền sở hữu và lợi nhuận',
            'Góp vốn luôn tốt hơn',
            'Không có khác biệt',
          ],
          answer: 1,
          explain: 'Hai nguồn vốn mang hai loại nghĩa vụ khác nhau: một bên là nghĩa vụ trả nợ, một bên là chia sẻ quyền làm chủ.',
        },
        {
          q: 'Bạn đã lỗ 100 triệu và đang cân nhắc bỏ thêm 100 triệu. Câu hỏi nào giúp quyết định đúng nhất?',
          options: [
            'Làm sao gỡ lại 100 triệu đã mất?',
            'Nếu bây giờ mới bắt đầu, mình có bỏ 100 triệu vào việc này không?',
            'Người khác sẽ nghĩ gì nếu mình bỏ cuộc?',
            'Mình đã cố gắng bao lâu rồi?',
          ],
          answer: 1,
          explain: 'Tiền đã mất không lấy lại được bằng cách bỏ thêm. Chỉ triển vọng phía trước mới đáng để cân nhắc.',
        },
        {
          q: 'Vì sao nên tách tài khoản kinh doanh khỏi tài khoản cá nhân?',
          options: [
            'Để trông chuyên nghiệp hơn',
            'Để biết việc kinh doanh thật sự lãi hay lỗ và không tiêu lẫn vào tiền gia đình',
            'Vì ngân hàng trả lãi cao hơn',
            'Không cần thiết với việc kinh doanh nhỏ',
          ],
          answer: 1,
          explain: 'Khi tiền lẫn lộn, bạn không thể biết quán đang nuôi mình hay mình đang nuôi quán.',
        },
      ],
    },
    {
      id: 'phap-ly-va-thue',
      title: 'Hộ kinh doanh hay công ty?',
      minutes: 6,
      summary: 'Hai hình thức phổ biến nhất cho người bắt đầu, khác nhau ở thủ tục, thuế và quan trọng nhất là mức độ rủi ro cho tài sản cá nhân.',
      blocks: [
        {
          t: 'table',
          head: ['', 'Hộ kinh doanh', 'Công ty TNHH một thành viên'],
          rows: [
            ['Thành lập', 'Thủ tục đơn giản', 'Nhiều giấy tờ hơn, có điều lệ và con dấu'],
            ['Trách nhiệm của chủ', 'Bằng **toàn bộ tài sản của mình**', 'Trong phạm vi **vốn điều lệ** đã cam kết góp'],
            ['Sổ sách', 'Đơn giản hơn', 'Phải có kế toán, báo cáo tài chính hằng năm'],
            ['Thuế chính', 'Thuế GTGT và thuế thu nhập cá nhân, tính theo doanh thu hoặc thu nhập', 'Thuế GTGT và thuế thu nhập doanh nghiệp trên lợi nhuận'],
            ['Gọi vốn, ký hợp đồng lớn', 'Hạn chế', 'Thuận lợi hơn'],
          ],
        },
        { t: 'h', text: 'Vài con số theo quy định đầu năm 2027' },
        {
          t: 'list',
          items: [
            '**Hộ kinh doanh** không còn nộp thuế khoán từ năm 2026 mà kê khai theo doanh thu thực tế. Hộ có doanh thu cả năm **không quá 1 tỷ đồng** không phải nộp thuế GTGT và thuế thu nhập cá nhân từ kinh doanh, nhưng **vẫn phải thông báo doanh thu** với cơ quan thuế.',
            '**Công ty** nộp thuế thu nhập doanh nghiệp **20%** trên lợi nhuận; mức **15%** nếu doanh thu năm không quá 3 tỷ đồng và **17%** nếu từ trên 3 đến 50 tỷ đồng.',
            '**Lệ phí môn bài** đã được bãi bỏ từ năm 2026.',
          ],
        },
        {
          t: 'warn',
          text: 'Quy định thuế cho hộ kinh doanh đã thay đổi nhiều lần trong hai năm qua. Trước khi quyết định, hãy **kiểm tra mức hiện hành** với cơ quan thuế nơi bạn kinh doanh hoặc một dịch vụ kế toán.',
        },
        { t: 'h', text: 'Chọn thế nào' },
        {
          t: 'list',
          items: [
            '**Mới thử, quy mô nhỏ, rủi ro thấp**: hộ kinh doanh thường là đủ.',
            '**Có nợ lớn, hợp đồng lớn, hoặc ngành dễ phát sinh bồi thường**: công ty giúp tách tài sản gia đình khỏi rủi ro kinh doanh.',
            '**Định gọi vốn hoặc có nhiều người cùng làm chủ**: cần công ty.',
          ],
        },
        {
          t: 'example',
          title: 'Trách nhiệm khác nhau thế nào',
          text: 'Quán của bạn nợ nhà cung cấp 500 triệu rồi đóng cửa. Nếu là **hộ kinh doanh**, chủ nợ có thể đòi vào tài sản riêng của bạn. Nếu là **công ty TNHH** với vốn điều lệ 200 triệu đã góp đủ, về nguyên tắc trách nhiệm của bạn dừng ở phần vốn đó, trừ khi bạn đã đứng ra bảo lãnh cá nhân cho khoản nợ.',
        },
        {
          t: 'tip',
          text: 'Dù chọn hình thức nào: **đăng ký kinh doanh**, mở tài khoản riêng, giữ hoá đơn chứng từ đầy đủ ngay từ ngày đầu. Bán hàng trên mạng cũng là kinh doanh và cũng có nghĩa vụ thuế.',
        },
      ],
      takeaways: [
        'Chủ hộ kinh doanh chịu trách nhiệm bằng toàn bộ tài sản; chủ công ty TNHH trong phạm vi vốn điều lệ.',
        'Hộ kinh doanh đơn giản hơn; công ty phù hợp khi rủi ro lớn hoặc cần gọi vốn.',
        'Quy định thuế thay đổi nhanh, luôn kiểm tra mức hiện hành trước khi quyết định.',
      ],
      quiz: [
        {
          q: 'Khác biệt lớn nhất về rủi ro giữa hộ kinh doanh và công ty TNHH là gì?',
          options: [
            'Hộ kinh doanh không phải nộp thuế',
            'Chủ hộ kinh doanh chịu trách nhiệm bằng toàn bộ tài sản của mình, còn chủ công ty TNHH trong phạm vi vốn điều lệ',
            'Công ty không được vay vốn',
            'Hộ kinh doanh không được thuê nhân viên',
          ],
          answer: 1,
          explain: 'Đây là lý do nhiều người chuyển sang công ty khi việc kinh doanh có khoản nợ hoặc rủi ro lớn.',
        },
        {
          q: 'Hộ kinh doanh có doanh thu dưới ngưỡng chịu thuế thì sao?',
          options: [
            'Không cần làm gì với cơ quan thuế',
            'Không phải nộp thuế GTGT và thuế thu nhập cá nhân từ kinh doanh, nhưng vẫn phải thông báo doanh thu',
            'Vẫn nộp thuế khoán như cũ',
            'Phải chuyển thành công ty',
          ],
          answer: 1,
          explain: 'Dưới ngưỡng thì không phải nộp hai loại thuế này, nhưng nghĩa vụ thông báo doanh thu vẫn còn.',
        },
        {
          q: 'Trường hợp nào nên cân nhắc lập công ty thay vì hộ kinh doanh?',
          options: [
            'Bán thử vài chục đơn bánh tại nhà',
            'Có hai người bạn muốn góp vốn và cùng làm chủ',
            'Dạy kèm ba học sinh buổi tối',
            'Bán đồ cũ của gia đình',
          ],
          answer: 1,
          explain: 'Nhiều người cùng sở hữu và góp vốn cần một pháp nhân có điều lệ rõ ràng về quyền và nghĩa vụ.',
        },
      ],
    },
  ],
}
