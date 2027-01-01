import type { Module } from '../types'

// Chương thực hành: từ hiểu sang làm. Các mức phí nêu trong chương là khoảng thường gặp, mỗi quỹ và
// mỗi công ty chứng khoán có biểu phí riêng; mức thuế theo quy định áp dụng đầu năm 2027.

export const m7: Module = {
  id: 'bat-tay-dau-tu',
  title: 'Bắt tay đầu tư',
  tagline: 'Từ hiểu sang làm: kiểm tra nền móng, mở tài khoản, mua lần đầu rồi để nó tự chạy.',
  icon: 'steps',
  lessons: [
    {
      id: 'san-sang-dau-tu',
      title: 'Bạn đã sẵn sàng đầu tư chưa?',
      minutes: 4,
      tool: 'suc-khoe-tai-chinh',
      summary: 'Đầu tư là tầng hai của ngôi nhà. Trước khi xây, hãy kiểm tra bốn cây cột của tầng một.',
      blocks: [
        {
          t: 'p',
          text: 'Nhiều người mất tiền không phải vì chọn sai cổ phiếu, mà vì **bắt đầu khi chưa sẵn sàng**: đang nợ lãi cao, không có khoản dự phòng, nên buộc phải bán đúng lúc thị trường xấu nhất.',
        },
        { t: 'h', text: 'Bốn điều kiện trước khi bỏ đồng đầu tiên' },
        {
          t: 'list',
          items: [
            '**Không còn nợ lãi cao.** Thẻ tín dụng, vay tiêu dùng thường có lãi trên 20%/năm. Không kênh đầu tư đàng hoàng nào hứa chắc được mức đó.',
            '**Có quỹ khẩn cấp** ít nhất 3 tháng chi tiêu thiết yếu, để ở nơi rút được ngay.',
            '**Có bảo hiểm y tế.** Một lần nằm viện không nên là lý do phải bán khoản đầu tư.',
            '**Tiền đầu tư là tiền chưa cần đến** trong ít nhất 5 năm với quỹ cổ phiếu.',
          ],
        },
        {
          t: 'example',
          title: 'Khoản "đầu tư" lãi 25% không rủi ro',
          text: 'Bạn nợ thẻ tín dụng 20 triệu, lãi 25%/năm, và có 20 triệu định mua quỹ. Trả hết thẻ giúp bạn **thôi mất khoảng 5 triệu tiền lãi mỗi năm**, chắc chắn, không phụ thuộc thị trường. Chưa có quỹ nào dám cam kết mức lợi nhuận đó.',
        },
        {
          t: 'table',
          head: ['Tình trạng của bạn', 'Việc nên làm trước'],
          rows: [
            ['Đang nợ thẻ, vay tiêu dùng', 'Dồn tiền trả hết nợ lãi cao'],
            ['Chưa có quỹ khẩn cấp', 'Để dành đủ 3 tháng chi tiêu thiết yếu'],
            ['Chỉ còn vay mua nhà lãi thấp', 'Vừa trả nợ đều, vừa bắt đầu đầu tư'],
            ['Đủ cả bốn điều kiện', 'Sang bài tiếp theo: mở tài khoản'],
          ],
        },
        {
          t: 'tip',
          text: 'Chưa đủ điều kiện không có nghĩa là ngồi chờ. Bạn có thể **mở tài khoản và mua thử vài trăm nghìn đồng** để quen quy trình, trong khi phần lớn tiền dư vẫn dồn cho việc trả nợ và lập quỹ khẩn cấp.',
        },
        {
          t: 'warn',
          text: '**Đừng vay để đầu tư** khi mới bắt đầu. Khoản vay phải trả đúng hạn dù thị trường lên hay xuống.',
        },
      ],
      takeaways: [
        'Trả nợ lãi cao là khoản "đầu tư" chắc chắn và sinh lời nhất.',
        'Quỹ khẩn cấp giúp bạn không phải bán khoản đầu tư lúc giá thấp.',
        'Chỉ đầu tư bằng tiền chưa cần đến trong nhiều năm.',
      ],
      quiz: [
        {
          q: 'Bạn nợ thẻ tín dụng 15 triệu (lãi 25%/năm) và vừa có 15 triệu tiền thưởng. Nên làm gì trước?',
          options: ['Mua quỹ cổ phiếu để lãi bù tiền lãi thẻ', 'Trả hết nợ thẻ', 'Chia đôi cho công bằng', 'Gửi tiết kiệm 5%/năm'],
          answer: 1,
          explain: 'Trả nợ lãi 25%/năm tương đương một khoản lợi nhuận 25% chắc chắn. Không kênh đầu tư nào bảo đảm được mức đó.',
        },
        {
          q: 'Vì sao nên có quỹ khẩn cấp trước khi đầu tư?',
          options: [
            'Vì ngân hàng yêu cầu',
            'Để khi có việc gấp không phải bán khoản đầu tư đúng lúc giá đang thấp',
            'Vì quỹ khẩn cấp sinh lời cao hơn',
            'Để được miễn thuế',
          ],
          answer: 1,
          explain: 'Việc gấp thường không chọn thời điểm. Có tiền dự phòng thì khoản đầu tư được yên để chờ thị trường hồi phục.',
        },
        {
          q: 'Khoản tiền nào phù hợp nhất để mua quỹ cổ phiếu?',
          options: ['Tiền học phí kỳ tới của con', 'Tiền đặt cọc mua nhà sang năm', 'Tiền chưa cần dùng trong 5 năm trở lên', 'Tiền vay nóng của bạn bè'],
          answer: 2,
          explain: 'Cổ phiếu có thể giảm mạnh trong vài năm. Tiền sắp phải dùng nên ở kênh an toàn.',
        },
      ],
    },
    {
      id: 'mo-tai-khoan',
      title: 'Mở tài khoản: ở đâu và cần gì',
      minutes: 5,
      summary: 'Có hai "cánh cửa" để bắt đầu. Cả hai đều mở được trên điện thoại, miễn phí, trong một buổi tối.',
      blocks: [
        { t: 'h', text: 'Hai cánh cửa' },
        {
          t: 'table',
          head: ['', 'Tài khoản quỹ mở', 'Tài khoản chứng khoán'],
          rows: [
            ['Mở ở đâu', 'Công ty quản lý quỹ hoặc đại lý phân phối được cấp phép', 'Công ty chứng khoán'],
            ['Mua được gì', 'Chứng chỉ quỹ mở', 'Cổ phiếu, ETF, trái phiếu niêm yết'],
            ['Cách mua', 'Đặt số tiền muốn mua, khớp theo giá cuối ngày giao dịch', 'Đặt lệnh trên sàn trong giờ giao dịch'],
            ['Hợp với ai', 'Người muốn góp đều, ít phải theo dõi', 'Người muốn tự chọn mã hoặc mua ETF'],
          ],
        },
        {
          t: 'p',
          text: 'Người mới thường bắt đầu dễ nhất với **tài khoản quỹ mở**: không cần xem bảng giá, không cần biết đặt lệnh, số tiền tối thiểu thấp.',
        },
        { t: 'h', text: 'Bạn cần chuẩn bị' },
        {
          t: 'list',
          items: [
            'Căn cước công dân còn hạn.',
            'Một tài khoản ngân hàng **đứng tên chính bạn**.',
            'Điện thoại có camera để xác thực khuôn mặt trực tuyến (eKYC).',
          ],
        },
        { t: 'h', text: 'Ba phép thử để chọn nơi mở' },
        {
          t: 'list',
          items: [
            '**Có giấy phép.** Tên công ty phải có trong danh sách công ty quản lý quỹ hoặc công ty chứng khoán trên trang của Uỷ ban Chứng khoán Nhà nước (ssc.gov.vn).',
            '**Tiền đi đúng chỗ.** Tiền mua quỹ được chuyển vào tài khoản đứng tên **quỹ** tại ngân hàng giám sát; tiền mua cổ phiếu vào tài khoản của bạn tại công ty chứng khoán. Không bao giờ chuyển vào tài khoản cá nhân của ai đó.',
            '**Biểu phí công khai.** Phí mua, phí bán, phí quản lý được ghi rõ trước khi bạn đặt lệnh.',
          ],
        },
        {
          t: 'warn',
          text: 'Dấu hiệu lừa đảo: "chuyên gia" nhắn qua Zalo, Telegram mời vào nhóm; ứng dụng phải tải qua đường dẫn lạ; cam kết lãi cố định; yêu cầu **chuyển tiền vào tài khoản cá nhân**. Gặp một trong các dấu hiệu này, hãy dừng lại.',
        },
        {
          t: 'tip',
          text: 'Mở tài khoản không tốn phí và không bắt buộc phải nạp tiền ngay. Bạn có thể mở trước để xem giao diện, đọc thông tin các quỹ, rồi mới quyết định.',
        },
      ],
      takeaways: [
        'Quỹ mở mua qua công ty quản lý quỹ hoặc đại lý; cổ phiếu và ETF mua qua công ty chứng khoán.',
        'Chỉ mở ở nơi có tên trên trang của Uỷ ban Chứng khoán Nhà nước.',
        'Không chuyển tiền đầu tư vào tài khoản cá nhân của bất kỳ ai.',
      ],
      quiz: [
        {
          q: 'Muốn mua ETF, bạn cần loại tài khoản nào?',
          options: ['Tài khoản tiết kiệm', 'Tài khoản chứng khoán tại công ty chứng khoán', 'Ví điện tử', 'Không cần tài khoản'],
          answer: 1,
          explain: 'ETF được niêm yết và mua bán trên sàn như cổ phiếu, nên cần tài khoản chứng khoán.',
        },
        {
          q: 'Một "chuyên gia" trên mạng nhờ bạn chuyển tiền vào tài khoản cá nhân của họ để "đầu tư hộ". Nên làm gì?',
          options: ['Chuyển thử một ít', 'Yêu cầu họ cam kết bằng tin nhắn', 'Từ chối', 'Rủ thêm bạn cho an tâm'],
          answer: 2,
          explain: 'Tổ chức được cấp phép không nhận tiền đầu tư qua tài khoản cá nhân. Đây là dấu hiệu lừa đảo điển hình.',
        },
        {
          q: 'Cách kiểm tra một công ty quản lý quỹ có được cấp phép hay không?',
          options: [
            'Xem họ có quảng cáo nhiều không',
            'Hỏi nhân viên tư vấn của chính công ty đó',
            'Tra tên công ty trên trang của Uỷ ban Chứng khoán Nhà nước',
            'Xem ứng dụng có đẹp không',
          ],
          answer: 2,
          explain: 'Cơ quan cấp phép là nguồn xác nhận đáng tin nhất. Quảng cáo hay giao diện đẹp không chứng minh được điều gì.',
        },
      ],
    },
    {
      id: 'mua-lan-dau',
      title: 'Mua chứng chỉ quỹ lần đầu, từng bước',
      minutes: 6,
      tool: 'lai-kep',
      summary: 'Năm bước từ lúc chọn quỹ tới lúc thấy chứng chỉ quỹ đầu tiên trong tài khoản.',
      blocks: [
        { t: 'h', text: 'Bước 1: Chọn loại quỹ theo thời hạn của tiền' },
        {
          t: 'p',
          text: 'Tiền dùng sau 2–5 năm hợp với **quỹ trái phiếu**; tiền để trên 7 năm hợp với **quỹ cổ phiếu** hoặc **quỹ chỉ số**. Nếu chưa chắc, một **quỹ cân bằng** (vừa cổ phiếu vừa trái phiếu) là điểm khởi đầu dễ chịu.',
        },
        { t: 'h', text: 'Bước 2: Đọc bản thông tin tóm tắt của quỹ' },
        {
          t: 'list',
          items: [
            '**Mục tiêu**: quỹ đầu tư vào gì, so với chỉ số nào?',
            '**Phí**: phí mua, phí bán, phí quản lý hằng năm.',
            '**Kết quả 3–5 năm** so với chỉ số tham chiếu, không chỉ một năm gần nhất.',
            '**Danh mục lớn nhất**: quỹ đang nắm những gì?',
          ],
        },
        { t: 'h', text: 'Bước 3: Đặt lệnh và chuyển khoản' },
        {
          t: 'p',
          text: 'Với quỹ mở, bạn đặt **số tiền muốn mua**, rồi chuyển khoản đúng số tiền và đúng nội dung mà ứng dụng hướng dẫn. Nhiều quỹ cho mua từ vài chục đến vài trăm nghìn đồng.',
        },
        { t: 'h', text: 'Bước 4: Lệnh khớp theo giá cuối ngày giao dịch' },
        {
          t: 'p',
          text: 'Mỗi quỹ có **giờ chốt sổ lệnh**. Lệnh hợp lệ trước giờ này được khớp theo **NAV** của ngày giao dịch đó, tức giá trị tài sản ròng trên mỗi chứng chỉ quỹ, tính sau khi thị trường đóng cửa. Nghĩa là lúc đặt lệnh bạn **chưa biết chính xác giá**. Điều này bình thường và công bằng cho mọi nhà đầu tư.',
        },
        {
          t: 'example',
          title: 'Ví dụ',
          text: 'Bạn đặt mua **2.000.000 đồng**, quỹ không thu phí mua. NAV ngày giao dịch là 25.000 đồng. Bạn nhận 2.000.000 ÷ 25.000 = **80 chứng chỉ quỹ**. Một năm sau NAV là 27.500 đồng, khoản này có giá trị 80 × 27.500 = 2.200.000 đồng.',
        },
        { t: 'h', text: 'Bước 5: Kiểm tra xác nhận' },
        {
          t: 'p',
          text: 'Sau vài ngày làm việc, số chứng chỉ quỹ hiện trong tài khoản và bạn nhận được xác nhận giao dịch. Hãy lưu lại.',
        },
        {
          t: 'tip',
          text: 'Còn với **ETF**, bạn đặt lệnh trên sàn như cổ phiếu, theo **số lượng** chứng chỉ và giá đang giao dịch, thường theo lô 100 đơn vị.',
        },
        {
          t: 'warn',
          text: 'Kết quả quá khứ không bảo đảm cho tương lai. Một quỹ đứng đầu năm ngoái hiếm khi đứng đầu mãi.',
        },
      ],
      takeaways: [
        'Chọn loại quỹ theo thời hạn cần tiền, rồi mới chọn quỹ cụ thể.',
        'Quỹ mở mua theo số tiền, khớp theo NAV cuối ngày giao dịch.',
        'Lần đầu hãy mua số nhỏ để quen quy trình.',
      ],
      quiz: [
        {
          q: 'NAV trên mỗi chứng chỉ quỹ là gì?',
          options: [
            'Lợi nhuận quỹ cam kết mỗi năm',
            'Giá trị tài sản ròng của quỹ chia cho số chứng chỉ quỹ đang lưu hành',
            'Phí quản lý của quỹ',
            'Giá cao nhất trong ngày',
          ],
          answer: 1,
          explain: 'NAV là giá trị tài sản của quỹ sau khi trừ nợ, chia đều cho số chứng chỉ quỹ. Lệnh mua bán quỹ mở khớp theo con số này.',
        },
        {
          q: 'Bạn mua 3.000.000 đồng chứng chỉ quỹ, không phí mua, NAV là 20.000 đồng. Bạn nhận được bao nhiêu chứng chỉ quỹ?',
          options: ['60', '100', '150', '300'],
          answer: 2,
          explain: '3.000.000 ÷ 20.000 = 150 chứng chỉ quỹ.',
        },
        {
          q: 'Khi so sánh các quỹ, cách nhìn nào hợp lý hơn?',
          options: [
            'Chọn quỹ tăng mạnh nhất trong tháng vừa rồi',
            'Xem kết quả 3–5 năm so với chỉ số tham chiếu, cùng với mức phí',
            'Chọn quỹ có tên hay nhất',
            'Chọn quỹ có NAV thấp nhất vì "rẻ"',
          ],
          answer: 1,
          explain: 'Một giai đoạn ngắn chủ yếu phản ánh may rủi. NAV thấp hay cao không nói lên quỹ đắt hay rẻ.',
        },
      ],
    },
    {
      id: 'phi-va-thue',
      title: 'Phí và thuế: những khoản ăn mòn âm thầm',
      minutes: 5,
      tool: 'lai-kep',
      summary: 'Bạn không điều khiển được thị trường, nhưng điều khiển được chi phí. Chênh 1% mỗi năm là cả một gia tài sau 25 năm.',
      blocks: [
        { t: 'h', text: 'Các khoản phải trả' },
        {
          t: 'table',
          head: ['Khoản', 'Khi nào trả', 'Mức thường gặp'],
          rows: [
            ['Phí quản lý quỹ', 'Hằng năm, trừ thẳng vào NAV', 'Khoảng 0,5–2%/năm; quỹ chỉ số và ETF thường thấp hơn'],
            ['Phí mua quỹ mở', 'Mỗi lần mua', 'Nhiều quỹ miễn; tuỳ quỹ'],
            ['Phí bán quỹ mở', 'Khi bán', 'Giảm dần theo thời gian nắm giữ, thường về 0 sau 1–2 năm'],
            ['Phí giao dịch cổ phiếu, ETF', 'Mỗi lệnh mua và bán', 'Khoảng 0,1–0,3% giá trị lệnh, tuỳ công ty chứng khoán'],
            ['Thuế khi bán chứng khoán', 'Mỗi lần bán', '0,1% trên giá trị bán, kể cả khi bán lỗ'],
            ['Thuế cổ tức tiền mặt', 'Khi nhận cổ tức', '5% số cổ tức'],
          ],
        },
        {
          t: 'p',
          text: 'Thuế thường được công ty chứng khoán hoặc công ty quản lý quỹ **khấu trừ sẵn**, bạn không phải tự đi nộp.',
        },
        { t: 'h', text: 'Vì sao 1% lại nhiều đến vậy' },
        {
          t: 'example',
          title: 'Cùng số tiền, khác nhau đúng 1% phí',
          text: 'Có sẵn 100 triệu, góp thêm 3 triệu mỗi tháng trong 25 năm. Nếu lợi nhuận sau phí là **9%/năm**, bạn có khoảng **4,3 tỷ**. Nếu phí cao hơn 1% nên chỉ còn **8%/năm**, bạn có khoảng **3,6 tỷ**. Chênh lệch khoảng **700 triệu**, gấp 7 lần số vốn ban đầu. Đây là phép tính minh hoạ, lợi nhuận thực tế không đều và không được bảo đảm.',
        },
        { t: 'h', text: 'Mua bán nhiều là tự tăng phí cho mình' },
        {
          t: 'p',
          text: 'Mỗi vòng mua rồi bán cổ phiếu tốn khoảng 0,3–0,7% (phí hai chiều cộng thuế). Người "lướt sóng" mỗi tháng một vòng mất **khoảng 4–8% mỗi năm** chỉ riêng chi phí, trước khi tính đến đúng sai.',
        },
        {
          t: 'tip',
          text: 'Ba cách giữ chi phí thấp: chọn quỹ có **phí quản lý thấp**, **nắm giữ lâu** để phí bán về 0, và **ít giao dịch**.',
        },
        {
          t: 'warn',
          text: 'Mức thuế nêu trên theo quy định áp dụng đầu năm 2027 và có thể thay đổi. Hãy xem biểu phí và thông báo thuế mới nhất của nơi bạn mở tài khoản.',
        },
      ],
      takeaways: [
        'Phí quản lý trừ thẳng vào NAV mỗi năm nên rất dễ bị bỏ qua.',
        'Chênh lệch 1%/năm có thể thành hàng trăm triệu sau vài chục năm.',
        'Giao dịch càng nhiều, phí và thuế càng ăn vào lợi nhuận.',
      ],
      quiz: [
        {
          q: 'Phí quản lý quỹ được thu như thế nào?',
          options: [
            'Bạn chuyển khoản cho quỹ mỗi tháng',
            'Trừ dần vào giá trị tài sản của quỹ, nên đã nằm trong NAV',
            'Chỉ thu khi quỹ có lãi',
            'Thu một lần khi mở tài khoản',
          ],
          answer: 1,
          explain: 'Phí quản lý được tính dần và trừ vào tài sản quỹ. Bạn không thấy hoá đơn, nhưng nó làm NAV tăng chậm hơn.',
        },
        {
          q: 'Bạn bán cổ phiếu giá trị 50 triệu đồng và đang lỗ. Thuế phải nộp là bao nhiêu?',
          options: ['0 đồng vì đang lỗ', '50.000 đồng', '500.000 đồng', '5 triệu đồng'],
          answer: 1,
          explain: 'Thuế là 0,1% trên giá trị bán, không phụ thuộc lãi hay lỗ: 50.000.000 × 0,1% = 50.000 đồng.',
        },
        {
          q: 'Cách nào giúp giảm chi phí đầu tư rõ nhất?',
          options: [
            'Mua bán thường xuyên để "tối ưu"',
            'Chọn quỹ phí thấp và nắm giữ lâu dài',
            'Chuyển quỹ mỗi khi có quỹ khác tăng mạnh hơn',
            'Chỉ mua vào thứ Hai',
          ],
          answer: 1,
          explain: 'Phí thấp và ít giao dịch là hai thứ bạn hoàn toàn kiểm soát được, và tác dụng cộng dồn qua từng năm.',
        },
      ],
    },
    {
      id: 'tu-dong-hoa',
      title: 'Tự động hoá và cân bằng lại mỗi năm',
      minutes: 5,
      tool: 'muc-tieu',
      summary: 'Kế hoạch tốt nhất là kế hoạch tự chạy. Việc của bạn chỉ còn là mỗi năm xem lại một lần.',
      blocks: [
        {
          t: 'p',
          text: 'Ý chí là thứ hay cạn. Người đầu tư thành công lâu dài thường không giỏi hơn người khác ở chỗ kỷ luật, mà ở chỗ họ **sắp xếp để không cần đến kỷ luật**.',
        },
        { t: 'h', text: 'Ba việc cài đặt một lần' },
        {
          t: 'list',
          items: [
            '**Lệnh chuyển tiền tự động** ngay sau ngày nhận lương, từ tài khoản lương sang tài khoản đầu tư.',
            '**Chương trình đầu tư định kỳ** của quỹ (nếu có): mỗi tháng tự mua một số tiền cố định.',
            '**Tắt thông báo giá hằng ngày.** Xem tài khoản mỗi quý một lần là đủ.',
          ],
        },
        { t: 'h', text: 'Cân bằng lại mỗi năm một lần' },
        {
          t: 'p',
          text: 'Giả sử bạn chọn tỷ lệ **70% quỹ cổ phiếu, 30% quỹ trái phiếu**. Sau một năm cổ phiếu tăng mạnh, tỷ lệ thành 78/22: danh mục đã rủi ro hơn mức bạn chọn. Cân bằng lại là đưa nó về 70/30.',
        },
        {
          t: 'example',
          title: 'Cách làm ít tốn phí nhất',
          text: 'Thay vì bán bớt quỹ cổ phiếu (tốn phí và thuế), hãy **dồn tiền góp mới vào phần đang thiếu** trong vài tháng cho tới khi tỷ lệ về lại gần 70/30. Chỉ bán khi lệch quá xa, ví dụ hơn 10 điểm phần trăm.',
        },
        { t: 'h', text: 'Khi nào mới nên đổi kế hoạch' },
        {
          t: 'table',
          head: ['Nên xem lại kế hoạch khi', 'Không phải lý do để đổi'],
          rows: [
            ['Mục tiêu hoặc thời hạn thay đổi (cưới, có con, sắp mua nhà)', 'Thị trường vừa giảm mạnh'],
            ['Thu nhập thay đổi lớn', 'Bạn bè khoe khoản lãi khác'],
            ['Đã gần ngày cần tiền: chuyển dần sang kênh an toàn', 'Một bài báo dự đoán năm tới'],
          ],
        },
        {
          t: 'tip',
          text: 'Viết **một trang cam kết** cho chính mình: mục tiêu, tỷ lệ phân bổ, số tiền góp mỗi tháng, và câu "khi thị trường giảm 30% tôi sẽ tiếp tục góp như cũ". Lúc hoảng, hãy mở ra đọc trước khi bấm bất cứ nút nào.',
        },
      ],
      takeaways: [
        'Tự động chuyển tiền ngay sau ngày lương để không phải quyết định lại mỗi tháng.',
        'Mỗi năm cân bằng lại một lần, ưu tiên dùng tiền góp mới.',
        'Đổi kế hoạch khi cuộc sống thay đổi, không phải khi thị trường thay đổi.',
      ],
      quiz: [
        {
          q: 'Vì sao nên đặt lệnh chuyển tiền đầu tư tự động ngay sau ngày lương?',
          options: [
            'Vì ngân hàng trả lãi cao hơn vào ngày đó',
            'Vì khoản đầu tư được thực hiện trước khi tiền kịp bị tiêu, không phụ thuộc ý chí',
            'Vì giá chứng khoán luôn thấp vào ngày lương',
            'Vì được miễn phí giao dịch',
          ],
          answer: 1,
          explain: 'Đây là nguyên tắc "trả cho mình trước" được tự động hoá: việc đúng diễn ra mặc định.',
        },
        {
          q: 'Danh mục mục tiêu là 70% cổ phiếu, 30% trái phiếu, hiện đã thành 78/22. Cách cân bằng lại ít tốn phí nhất là gì?',
          options: [
            'Bán hết cổ phiếu',
            'Dồn tiền góp mới vào quỹ trái phiếu cho tới khi về gần 70/30',
            'Mua thêm cổ phiếu vì đang tăng',
            'Không bao giờ cần làm gì',
          ],
          answer: 1,
          explain: 'Dùng tiền mới để bù phần thiếu giúp tránh phí bán và thuế, mà vẫn đưa rủi ro về mức đã chọn.',
        },
        {
          q: 'Trường hợp nào là lý do hợp lý để thay đổi kế hoạch đầu tư?',
          options: ['Thị trường giảm 15% trong một tháng', 'Đồng nghiệp lãi lớn với tiền mã hoá', 'Hai năm nữa bạn cần tiền này để mua nhà', 'Một chuyên gia dự báo thị trường sắp tăng'],
          answer: 2,
          explain: 'Thời hạn cần tiền rút ngắn thì phải chuyển dần sang kênh an toàn. Biến động thị trường hay lời đồn không phải lý do.',
        },
      ],
    },
  ],
}
