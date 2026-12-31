import type { Module } from '../types'

export const m2: Module = {
  id: 'dong-tien',
  title: 'Dòng tiền cá nhân',
  tagline: 'Biết tiền của mình đến từ đâu, đi về đâu và còn lại bao nhiêu.',
  icon: 'flow',
  lessons: [
    {
      id: 'dong-tien-la-gi',
      title: 'Dòng tiền: tiền vào, tiền ra',
      minutes: 4,
      tool: 'suc-khoe-tai-chinh',
      summary: 'Giàu hay nghèo không nằm ở lương cao hay thấp, mà ở phần còn lại sau khi tiêu.',
      blocks: [
        {
          t: 'p',
          text: 'Hãy coi tài chính của bạn như một **bể nước**. Vòi chảy vào là thu nhập. Lỗ thoát là chi tiêu. Mực nước trong bể là số tiền bạn có. Nước chảy vào nhiều hơn chảy ra thì bể đầy lên, và ngược lại.',
        },
        {
          t: 'p',
          text: '**Dòng tiền** là sự chuyển động đó: tiền vào trừ tiền ra trong một khoảng thời gian, thường tính theo tháng.',
        },
        {
          t: 'table',
          head: ['', 'Anh An', 'Chị Bình'],
          rows: [
            ['Thu nhập mỗi tháng', '40 triệu', '15 triệu'],
            ['Chi tiêu mỗi tháng', '42 triệu', '12 triệu'],
            ['**Dòng tiền**', '**−2 triệu**', '**+3 triệu**'],
            ['Sau 5 năm', 'Nợ thêm 120 triệu', 'Có thêm 180 triệu'],
          ],
        },
        {
          t: 'p',
          text: 'Anh An lương cao gần gấp ba nhưng mỗi tháng nghèo đi. Chị Bình lương thấp hơn nhưng mỗi tháng giàu lên. **Dòng tiền dương** mới là thứ xây nên tài sản, không phải mức lương.',
        },
        { t: 'h', text: 'Bước đầu tiên: biết con số của mình' },
        {
          t: 'list',
          items: [
            'Ghi lại **mọi khoản thu và chi trong một tháng**. Dùng sổ, bảng tính hay ứng dụng ngân hàng đều được.',
            'Cộng lại theo nhóm: nhà ở, ăn uống, đi lại, con cái, giải trí, trả nợ...',
            'Lấy tổng thu trừ tổng chi. Con số đó là điểm xuất phát của bạn.',
          ],
        },
        {
          t: 'tip',
          text: 'Nhiều người ước lượng chi tiêu của mình thấp hơn thực tế khá xa. Những khoản nhỏ lặp lại (cà phê, phí giao hàng, gói đăng ký tự gia hạn) thường là thủ phạm.',
        },
      ],
      takeaways: [
        'Dòng tiền = tiền vào − tiền ra trong một tháng.',
        'Dòng tiền dương mới làm bạn giàu lên, lương cao chưa chắc.',
        'Ghi chép chi tiêu một tháng là việc đầu tiên phải làm.',
      ],
      quiz: [
        {
          q: 'Người nào đang có tình hình tài chính tốt lên?',
          options: [
            'Thu 50 triệu, chi 52 triệu mỗi tháng',
            'Thu 12 triệu, chi 10 triệu mỗi tháng',
            'Thu 30 triệu, chi 30 triệu mỗi tháng',
            'Thu 80 triệu, chi 85 triệu mỗi tháng',
          ],
          answer: 1,
          explain: 'Chỉ người thu 12 triệu, chi 10 triệu có dòng tiền dương (+2 triệu mỗi tháng). Những người còn lại đang hoà vốn hoặc âm.',
        },
        {
          q: 'Dòng tiền cá nhân hằng tháng được tính thế nào?',
          options: [
            'Tổng tài sản trừ tổng nợ',
            'Tổng thu nhập trừ tổng chi tiêu trong tháng',
            'Lương nhân với 12',
            'Số dư tài khoản cuối tháng',
          ],
          answer: 1,
          explain: 'Dòng tiền là chênh lệch giữa tiền vào và tiền ra trong một kỳ. Tài sản trừ nợ là giá trị tài sản ròng, một khái niệm khác.',
        },
        {
          q: 'Việc nên làm đầu tiên để cải thiện dòng tiền là gì?',
          options: [
            'Vay tiền để đầu tư',
            'Ghi lại đầy đủ thu chi trong một tháng',
            'Cắt hết mọi khoản giải trí',
            'Xin chuyển việc ngay',
          ],
          answer: 1,
          explain: 'Không đo thì không sửa được. Phải biết tiền đang đi đâu trước khi quyết định cắt hay giữ khoản nào.',
        },
      ],
    },
    {
      id: 'tai-san-tieu-san',
      title: 'Tài sản và tiêu sản',
      minutes: 5,
      summary: 'Có thứ bỏ tiền vào túi bạn, có thứ rút tiền ra. Phân biệt được hai loại này là đã đi trước rất nhiều người.',
      blocks: [
        {
          t: 'p',
          text: 'Cách hiểu đơn giản và hữu ích nhất cho người mới: **tài sản** là thứ **đưa tiền vào túi bạn** hoặc tăng giá trị theo thời gian. **Tiêu sản** là thứ **rút tiền ra khỏi túi bạn** để duy trì nó.',
        },
        {
          t: 'table',
          head: ['Tài sản (sinh tiền)', 'Tiêu sản (tốn tiền)'],
          rows: [
            ['Tiền gửi tiết kiệm có lãi', 'Xe máy, ô tô để đi lại (xăng, bảo dưỡng, mất giá)'],
            ['Cổ phiếu, chứng chỉ quỹ (phần góp vốn vào một quỹ đầu tư)', 'Điện thoại đời mới mua trả góp'],
            ['Căn nhà cho thuê có lãi', 'Đồ hiệu, đồ điện tử'],
            ['Kỹ năng giúp bạn tăng thu nhập', 'Khoản vay tiêu dùng'],
          ],
        },
        { t: 'h', text: 'Cùng một thứ có thể là cả hai' },
        {
          t: 'p',
          text: 'Chiếc ô tô để đi chơi cuối tuần là tiêu sản. Vẫn chiếc ô tô đó nhưng dùng để chạy dịch vụ và mang về nhiều tiền hơn chi phí nuôi xe thì lại là tài sản. Điều quyết định là **dòng tiền mà nó tạo ra**, không phải tên gọi.',
        },
        {
          t: 'example',
          title: 'Căn nhà đang ở là gì?',
          text: 'Căn nhà bạn đang ở có giá trị và có thể tăng giá, nhưng hằng tháng nó lấy tiền của bạn: trả góp, phí quản lý, sửa chữa. Nó là tài sản trên giấy, nhưng **không tạo ra dòng tiền**. Vì thế đừng dồn hết mọi nguồn lực vào một căn nhà thật to rồi không còn gì để đầu tư.',
        },
        {
          t: 'p',
          text: 'Mua tiêu sản không có gì sai: ai cũng cần xe để đi, cần điện thoại để dùng. Vấn đề chỉ xuất hiện khi **phần lớn thu nhập** chảy vào tiêu sản và không còn gì để mua tài sản.',
        },
        {
          t: 'tip',
          text: 'Quy tắc dễ nhớ: **mua tài sản trước, rồi để tài sản trả tiền cho tiêu sản.** Muốn đổi điện thoại? Hãy để tiền lãi đầu tư trả, đừng để lương trả.',
        },
      ],
      takeaways: [
        'Tài sản đưa tiền vào túi bạn, tiêu sản rút tiền ra.',
        'Nhìn vào dòng tiền mà món đồ tạo ra, đừng nhìn tên gọi.',
        'Ưu tiên tích luỹ tài sản trước khi nâng cấp tiêu sản.',
      ],
      quiz: [
        {
          q: 'Thứ nào sau đây là tài sản theo nghĩa "đưa tiền vào túi bạn"?',
          options: [
            'Chiếc xe máy mới để đi làm',
            'Chứng chỉ quỹ trả cổ tức và tăng giá dài hạn',
            'Điện thoại cao cấp mua trả góp',
            'Bộ sofa nhập khẩu',
          ],
          answer: 1,
          explain: 'Chứng chỉ quỹ có thể tăng giá và mang lại thu nhập. Ba món còn lại mất giá dần và tốn chi phí duy trì.',
        },
        {
          q: 'Chiếc ô tô trở thành tài sản khi nào?',
          options: [
            'Khi nó là xe sang',
            'Khi mua bằng tiền mặt',
            'Khi tiền nó mang về lớn hơn chi phí nuôi nó',
            'Khi đứng tên chính chủ',
          ],
          answer: 2,
          explain: 'Điều quyết định là dòng tiền ròng. Xe chạy dịch vụ có lãi là tài sản, xe chỉ để đi chơi là tiêu sản.',
        },
        {
          q: 'Vấn đề lớn nhất của việc dồn gần hết thu nhập vào tiêu sản là gì?',
          options: [
            'Bị người khác đánh giá',
            'Không còn tiền để mua tài sản tạo thu nhập cho tương lai',
            'Tiêu sản bị đánh thuế cao',
            'Không có vấn đề gì nếu vẫn đủ tiền trả',
          ],
          answer: 1,
          explain: 'Tiêu sản không sinh tiền. Nếu toàn bộ thu nhập đi vào đó, bạn sẽ mãi phụ thuộc vào lương tháng.',
        },
      ],
    },
    {
      id: 'gia-tri-rong',
      title: 'Giá trị tài sản ròng: bức ảnh chụp tài chính',
      minutes: 4,
      tool: 'suc-khoe-tai-chinh',
      summary: 'Một con số duy nhất cho biết bạn đang đứng ở đâu.',
      blocks: [
        {
          t: 'p',
          text: 'Nếu dòng tiền là **thước phim** về tiền vào ra mỗi tháng, thì **giá trị tài sản ròng** là **bức ảnh chụp** tại một thời điểm. Công thức rất gọn:',
        },
        { t: 'tip', text: '**Tài sản ròng = Tổng những gì bạn có − Tổng những gì bạn nợ**' },
        {
          t: 'example',
          title: 'Ví dụ: vợ chồng Minh',
          text: 'Có: tiền tiết kiệm 150 triệu, chứng chỉ quỹ 80 triệu, căn hộ trị giá 2,5 tỷ, xe máy 30 triệu → tổng **2,76 tỷ**. Nợ: vay mua nhà còn 1,6 tỷ, thẻ tín dụng 20 triệu → tổng **1,62 tỷ**. Tài sản ròng = 2,76 − 1,62 = **1,14 tỷ**.',
        },
        { t: 'h', text: 'Vì sao con số này quan trọng?' },
        {
          t: 'list',
          items: [
            'Nó cho thấy **sự thật**: một người đi xe sang, ở nhà đẹp vẫn có thể có tài sản ròng âm nếu tất cả đều là đi vay.',
            'Nó là **thước đo tiến bộ**: thu nhập có thể giậm chân, nhưng nếu tài sản ròng tăng đều mỗi năm thì bạn đang đi đúng hướng.',
            'Nó giúp bạn nhìn ra mình đang quá nặng ở đâu, ví dụ 95% tài sản nằm trong một mảnh đất.',
          ],
        },
        { t: 'h', text: 'Cách theo dõi' },
        {
          t: 'p',
          text: 'Mỗi 3–6 tháng, liệt kê tài sản và nợ rồi tính lại. Đừng lo nếu con số ban đầu nhỏ hay thậm chí âm (người mới ra trường có khoản vay học phí thường như vậy). Điều đáng quan tâm là **hướng đi**: nó có đang tăng dần không.',
        },
        {
          t: 'warn',
          text: 'Hãy định giá tài sản thận trọng. Mảnh đất "nghe nói giờ được 3 tỷ" chỉ đáng 3 tỷ khi thật sự có người trả tiền mua.',
        },
      ],
      takeaways: [
        'Tài sản ròng = tổng tài sản − tổng nợ.',
        'Vẻ ngoài giàu có không nói lên tài sản ròng.',
        'Theo dõi định kỳ và nhìn vào xu hướng tăng, không phải con số tuyệt đối.',
      ],
      quiz: [
        {
          q: 'Bạn có 200 triệu tiết kiệm, xe trị giá 50 triệu, và đang nợ 100 triệu. Tài sản ròng của bạn là:',
          options: ['350 triệu', '250 triệu', '150 triệu', '100 triệu'],
          answer: 2,
          explain: 'Tổng tài sản 200 + 50 = 250 triệu, trừ nợ 100 triệu còn 150 triệu.',
        },
        {
          q: 'Một người đi xe sang, ở biệt thự. Kết luận nào chắc chắn đúng?',
          options: [
            'Người đó có tài sản ròng rất lớn',
            'Người đó có thu nhập thụ động cao',
            'Chưa thể kết luận, vì còn phải biết họ nợ bao nhiêu',
            'Người đó không có khoản nợ nào',
          ],
          answer: 2,
          explain: 'Tài sản ròng phải trừ đi nợ. Nhà và xe mua bằng tiền vay có thể đi kèm khoản nợ còn lớn hơn giá trị của chúng.',
        },
        {
          q: 'Khi theo dõi tài sản ròng, điều gì quan trọng nhất?',
          options: [
            'Con số phải lớn hơn bạn bè',
            'Xu hướng: con số có tăng dần theo thời gian hay không',
            'Phải tính lại mỗi ngày',
            'Chỉ cần tính một lần duy nhất',
          ],
          answer: 1,
          explain: 'Điểm xuất phát của mỗi người khác nhau. Xu hướng tăng đều cho thấy thói quen tài chính của bạn đang hiệu quả.',
        },
      ],
    },
    {
      id: 'cac-loai-thu-nhap',
      title: 'Thu nhập chủ động và thụ động',
      minutes: 5,
      summary: 'Đổi thời gian lấy tiền thì có giới hạn. Để tiền làm việc thay bạn thì không.',
      blocks: [
        {
          t: 'p',
          text: '**Thu nhập chủ động** là tiền bạn nhận được khi **bỏ thời gian và công sức** ra làm: lương, tiền công, phí dịch vụ. Ngừng làm là ngừng có tiền.',
        },
        {
          t: 'p',
          text: '**Thu nhập thụ động** là tiền đến từ **tài sản bạn sở hữu**: lãi tiết kiệm, cổ tức, tiền cho thuê nhà, tiền bản quyền. Nó vẫn về kể cả khi bạn đang ngủ.',
        },
        {
          t: 'table',
          head: ['', 'Chủ động', 'Thụ động'],
          rows: [
            ['Nguồn', 'Thời gian, sức lao động', 'Tài sản'],
            ['Giới hạn', 'Một ngày chỉ có 24 giờ', 'Tăng theo quy mô tài sản'],
            ['Khi ốm đau, mất việc', 'Dừng lại', 'Vẫn tiếp tục'],
            ['Cách tăng', 'Nâng kỹ năng, thăng tiến', 'Tích luỹ thêm tài sản'],
          ],
        },
        { t: 'h', text: 'Sự thật về "thu nhập thụ động"' },
        {
          t: 'p',
          text: 'Không có khoản thụ động nào từ trên trời rơi xuống. Muốn có nó, bạn phải bỏ ra trước một trong hai thứ: **tiền** (để mua tài sản) hoặc **rất nhiều công sức ban đầu** (viết sách, xây kênh nội dung, mở cửa hàng). Và hầu hết vẫn cần chăm sóc: nhà cho thuê cần sửa, danh mục đầu tư cần xem lại.',
        },
        {
          t: 'example',
          title: 'Con đường thực tế',
          text: 'Lan 26 tuổi, lương 15 triệu. Mỗi tháng Lan trích 3 triệu mua chứng chỉ quỹ. Năm đầu, khoản "thụ động" chẳng đáng là bao. Nhưng sau 20 năm đều đặn với lợi nhuận trung bình 9%/năm, Lan có khoảng 2 tỷ, và riêng phần sinh lời mỗi năm đã ngang với lương cả năm của Lan lúc mới bắt đầu. (9%/năm là giả định, không được bảo đảm. Tính theo sức mua hôm nay với lạm phát 4%/năm, 2 tỷ đó tương đương khoảng 900 triệu.)',
        },
        {
          t: 'tip',
          text: 'Với hầu hết mọi người, công thức là: **dùng thu nhập chủ động để mua tài sản, rồi để tài sản dần dần tạo thu nhập thụ động**. Vì vậy tăng thu nhập chủ động (kỹ năng, nghề nghiệp) vẫn là đòn bẩy mạnh nhất ở giai đoạn đầu.',
        },
        {
          t: 'warn',
          text: 'Lời mời "thu nhập thụ động, không cần làm gì, lãi 10% mỗi tháng" gần như chắc chắn là lừa đảo. Xem bài "Nhận diện lừa đảo".',
        },
      ],
      takeaways: [
        'Thu nhập chủ động đến từ sức lao động, thu nhập thụ động đến từ tài sản.',
        'Thu nhập thụ động luôn cần vốn hoặc công sức bỏ ra trước.',
        'Giai đoạn đầu: tăng thu nhập chủ động và đều đặn chuyển một phần thành tài sản.',
      ],
      quiz: [
        {
          q: 'Khoản nào là thu nhập thụ động?',
          options: [
            'Lương tháng',
            'Tiền làm thêm cuối tuần',
            'Cổ tức nhận từ cổ phiếu đang nắm giữ',
            'Tiền thưởng doanh số',
          ],
          answer: 2,
          explain: 'Cổ tức đến từ tài sản bạn sở hữu. Ba khoản còn lại đều phải đổi bằng thời gian làm việc.',
        },
        {
          q: 'Nhận định nào đúng về thu nhập thụ động?',
          options: [
            'Không cần bỏ ra gì cũng có',
            'Luôn cần vốn hoặc nhiều công sức ban đầu để tạo ra tài sản',
            'Chỉ dành cho người đã giàu sẵn',
            'Luôn an toàn tuyệt đối',
          ],
          answer: 1,
          explain: 'Tài sản tạo ra thu nhập thụ động phải được mua bằng tiền hoặc xây bằng công sức. Không có bữa trưa miễn phí.',
        },
        {
          q: 'Với người mới đi làm, chiến lược hợp lý nhất là gì?',
          options: [
            'Nghỉ việc để tìm nguồn thu nhập thụ động',
            'Tăng thu nhập chủ động và đều đặn chuyển một phần thành tài sản',
            'Vay tiền để mua nhà cho thuê ngay',
            'Chờ đến khi lương cao hẳn mới bắt đầu tích luỹ',
          ],
          answer: 1,
          explain: 'Thu nhập chủ động là nguồn vốn để mua tài sản. Bắt đầu sớm với số nhỏ tốt hơn chờ đợi, vì lãi kép cần thời gian.',
        },
      ],
    },
  ],
}
