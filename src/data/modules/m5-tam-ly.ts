import type { Module } from '../types'

export const m5: Module = {
  id: 'tam-ly',
  title: 'Tâm lý và cạm bẫy',
  tagline: 'Kẻ thù lớn nhất của ví tiền thường không ở ngoài kia, mà ở trong đầu ta.',
  icon: 'brain',
  lessons: [
    {
      id: 'bay-tam-ly',
      title: 'Những cái bẫy tâm lý khi tiêu và đầu tư',
      minutes: 5,
      summary: 'Bộ não con người được thiết kế để sinh tồn, không phải để đầu tư. Biết điểm yếu của mình là đã thắng một nửa.',
      blocks: [
        {
          t: 'p',
          text: 'Kiến thức tài chính chỉ là một nửa câu chuyện. Nửa còn lại là **hành vi**. Rất nhiều người hiểu hết lý thuyết nhưng vẫn mất tiền vì những phản xạ rất con người sau đây.',
        },
        { t: 'h', text: 'FOMO: sợ bị bỏ lỡ' },
        {
          t: 'p',
          text: 'Thấy đồng nghiệp khoe lãi, hàng xóm lướt đất thắng lớn, bạn sốt ruột nhảy vào. Vấn đề là khi một cơ hội đã được **bàn tán khắp nơi**, thường phần lớn mức tăng đã xảy ra rồi. Người vào cuối thường là người "đổ vỏ".',
        },
        { t: 'h', text: 'Sợ mất mát' },
        {
          t: 'p',
          text: 'Các nghiên cứu tâm lý cho thấy nỗi đau khi mất 1 triệu **lớn gấp khoảng hai lần** niềm vui khi được 1 triệu. Hệ quả: ta bán vội khoản đang lãi để "chắc ăn", nhưng lại ôm mãi khoản đang lỗ với hy vọng về bờ.',
        },
        { t: 'h', text: 'Tâm lý đám đông' },
        {
          t: 'p',
          text: 'Khi mọi người cùng mua, ta thấy yên tâm. Khi mọi người cùng bán tháo, ta hoảng sợ bán theo. Kết quả là đa số **mua ở giá cao và bán ở giá thấp**, ngược hẳn với điều cần làm.',
        },
        { t: 'h', text: 'Các bẫy khác' },
        {
          t: 'list',
          items: [
            '**Quá tự tin** — thắng vài lần nhờ may mắn rồi tin rằng mình giỏi, và bắt đầu đặt cược lớn hơn.',
            '**Neo giá** — "cổ phiếu này từng 80, giờ còn 40 là rẻ". Giá cũ không nói lên giá trị hiện tại.',
            '**Chi phí chìm** — "đã lỗ nhiều thế rồi, không bán được". Tiền đã mất không nên chi phối quyết định hôm nay.',
            '**Tiền dễ đến** — tiền thưởng, tiền lãi bất ngờ thường bị tiêu thoáng tay hơn tiền lương, dù giá trị như nhau.',
          ],
        },
        { t: 'h', text: 'Cách tự bảo vệ' },
        {
          t: 'list',
          items: [
            '**Viết kế hoạch ra giấy** khi đầu óc đang bình tĩnh: mua gì, bao nhiêu, khi nào thì bán.',
            '**Tự động hoá** việc tiết kiệm và đầu tư để giảm số lần phải ra quyết định.',
            '**Quy tắc chờ**: muốn mua món đồ lớn hay khoản đầu tư "nóng", hãy chờ ít nhất 24 giờ. Với khoản rất lớn, chờ 30 ngày.',
            '**Xem tài khoản ít lại**. Kiểm tra giá mỗi ngày chỉ làm bạn muốn hành động nhiều hơn mức cần thiết.',
          ],
        },
      ],
      takeaways: [
        'FOMO, sợ mất mát và tâm lý đám đông khiến ta mua đắt, bán rẻ.',
        'Thấy cơ hội được bàn tán khắp nơi thì nên thận trọng hơn, không phải hào hứng hơn.',
        'Kế hoạch viết sẵn, tự động hoá và quy tắc chờ giúp bạn thắng chính mình.',
      ],
      quiz: [
        {
          q: 'Mọi người quanh bạn đều đang khoe lãi từ một kênh đầu tư đang "sốt". Điều này thường có nghĩa là gì?',
          options: [
            'Đây là lúc an toàn nhất để mua',
            'Phần lớn mức tăng có thể đã xảy ra, rủi ro mua đỉnh cao hơn',
            'Kênh đó chắc chắn sẽ tiếp tục tăng',
            'Nên vay thêm tiền để không bị bỏ lỡ',
          ],
          answer: 1,
          explain: 'Khi cơ hội đã lan rộng tới mọi người, giá thường đã phản ánh sự lạc quan. Đó là lúc FOMO mạnh nhất và rủi ro cao nhất.',
        },
        {
          q: 'Hiện tượng "sợ mất mát" khiến nhà đầu tư thường làm gì?',
          options: [
            'Giữ khoản lãi thật lâu, cắt lỗ thật nhanh',
            'Bán sớm khoản đang lãi nhưng ôm mãi khoản đang lỗ',
            'Không bao giờ mua cổ phiếu',
            'Luôn đa dạng hoá danh mục',
          ],
          answer: 1,
          explain: 'Vì ghét cảm giác thua lỗ, ta ngại "chốt" khoản lỗ và vội chốt khoản lãi để có cảm giác chiến thắng.',
        },
        {
          q: 'Cách nào giúp giảm quyết định tài chính theo cảm xúc?',
          options: [
            'Kiểm tra giá liên tục trong ngày',
            'Tham gia thật nhiều hội nhóm "phím hàng"',
            'Viết sẵn kế hoạch và tự động hoá việc đầu tư định kỳ',
            'Quyết định thật nhanh để không bỏ lỡ',
          ],
          answer: 2,
          explain: 'Kế hoạch lập lúc bình tĩnh và cơ chế tự động giúp bạn không phải ra quyết định khi đang sợ hãi hoặc tham lam.',
        },
      ],
    },
    {
      id: 'lua-dao',
      title: 'Nhận diện lừa đảo tài chính',
      minutes: 6,
      summary: 'Kẻ lừa đảo không bán sản phẩm. Chúng bán giấc mơ giàu nhanh cho người đang sốt ruột.',
      blocks: [
        {
          t: 'p',
          text: 'Mỗi năm, người dân mất hàng nghìn tỷ đồng vì lừa đảo tài chính. Nạn nhân không chỉ là người ít học: bác sĩ, kỹ sư, giáo viên đều có. Kẻ lừa đảo không tấn công vào sự thiếu hiểu biết, chúng tấn công vào **lòng tham và nỗi sợ**.',
        },
        { t: 'h', text: 'Mô hình Ponzi: lấy tiền người sau trả người trước' },
        {
          t: 'p',
          text: 'Kẻ tổ chức hứa trả lãi rất cao. Những người đầu tiên **thật sự nhận được lãi**, nhưng tiền đó lấy từ người tham gia sau chứ không từ hoạt động kinh doanh nào. Họ hào hứng khoe và rủ thêm người. Khi dòng người mới chậm lại, hệ thống sụp đổ và kẻ tổ chức biến mất cùng số tiền.',
        },
        { t: 'h', text: 'Bảy dấu hiệu cảnh báo' },
        {
          t: 'list',
          items: [
            '**Cam kết lãi cao và "không rủi ro"** — ví dụ 1%/ngày, 20–30%/tháng.',
            '**Thúc giục quyết định nhanh** — "chỉ còn 3 suất", "hết hôm nay là đóng".',
            '**Thưởng khi giới thiệu người mới** — thu nhập chủ yếu đến từ tuyển người, không từ sản phẩm.',
            '**Mô hình kinh doanh mập mờ** — "công nghệ độc quyền", "thuật toán bí mật", hỏi kỹ thì không giải thích được.',
            '**Không có giấy phép** của cơ quan quản lý, hoặc dùng giấy phép nước ngoài không kiểm chứng được.',
            '**Chuyển tiền vào tài khoản cá nhân** thay vì tài khoản của công ty.',
            '**Nạp thì dễ, rút thì khó** — lúc rút bị yêu cầu đóng thêm "phí", "thuế", "tiền xác minh".',
          ],
        },
        { t: 'h', text: 'Các chiêu phổ biến hiện nay' },
        {
          t: 'list',
          items: [
            '**Sàn đầu tư giả** (ngoại hối, tiền mã hoá, vàng tài khoản) với giao diện rất chuyên nghiệp và "chuyên gia" hướng dẫn tận tình.',
            '**Việc nhẹ lương cao, làm nhiệm vụ online** — ban đầu được trả vài chục nghìn thật, sau đó phải nạp tiền để nhận "nhiệm vụ lớn".',
            '**Giả danh công an, ngân hàng, cơ quan thuế** — gọi điện doạ dẫm, yêu cầu chuyển tiền hoặc đọc mã OTP.',
            '**Người quen trên mạng** làm thân vài tuần rồi rủ đầu tư chung.',
          ],
        },
        {
          t: 'example',
          title: 'Phép thử 1%/ngày',
          text: 'Nếu ai đó thật sự kiếm được 1%/ngày, thì 100 triệu sau một năm sẽ thành hơn **3,7 tỷ**, sau hai năm thành khoảng 140 tỷ. Người có "cỗ máy in tiền" như vậy sẽ không cần đi xin vốn của bạn.',
        },
        { t: 'h', text: 'Tự bảo vệ' },
        {
          t: 'list',
          items: [
            'Kiểm tra giấy phép trên trang của **Uỷ ban Chứng khoán Nhà nước**, **Ngân hàng Nhà nước** hoặc **Bộ Tài chính** (với sàn tài sản mã hoá).',
            '**Không bao giờ** đọc mã OTP hay mật khẩu cho bất kỳ ai, kể cả người tự xưng là nhân viên ngân hàng.',
            'Không hiểu nó kiếm tiền từ đâu thì **không bỏ tiền vào**.',
            'Hỏi ý kiến một người tỉnh táo **không liên quan** trước khi chuyển khoản lớn.',
          ],
        },
        {
          t: 'warn',
          text: 'Nếu nghi mình đã bị lừa: **dừng chuyển thêm tiền ngay**, kể cả khi được hứa "nạp thêm sẽ rút được". Gọi ngân hàng để yêu cầu hỗ trợ, lưu lại bằng chứng và trình báo cơ quan công an. Cảnh giác với các dịch vụ "lấy lại tiền bị lừa" trên mạng, vì đó thường là lừa đảo lần hai.',
        },
      ],
      takeaways: [
        'Lãi cao kèm cam kết không rủi ro là dấu hiệu lừa đảo số một.',
        'Ponzi trả lãi thật cho người đầu để dụ người sau, rồi sụp đổ.',
        'Không đọc OTP cho ai, không đầu tư vào thứ mình không hiểu, luôn kiểm tra giấy phép.',
      ],
      quiz: [
        {
          q: 'Mô hình Ponzi lấy tiền từ đâu để trả lãi cho người tham gia trước?',
          options: [
            'Từ lợi nhuận kinh doanh thật',
            'Từ tiền của những người tham gia sau',
            'Từ ngân sách nhà nước',
            'Từ lãi tiết kiệm ngân hàng',
          ],
          answer: 1,
          explain: 'Không có hoạt động kinh doanh thật nào. Tiền người sau được dùng để trả cho người trước cho đến khi sụp đổ.',
        },
        {
          q: 'Dấu hiệu nào KHÔNG phải là cảnh báo lừa đảo?',
          options: [
            'Cam kết lãi 30%/tháng không rủi ro',
            'Thưởng lớn khi giới thiệu thêm người',
            'Công ty quản lý quỹ có giấy phép, công bố rõ rằng không cam kết lợi nhuận',
            'Yêu cầu chuyển tiền vào tài khoản cá nhân',
          ],
          answer: 2,
          explain: 'Tổ chức hợp pháp luôn nói rõ rủi ro và không cam kết lợi nhuận. Ba dấu hiệu còn lại là cảnh báo kinh điển.',
        },
        {
          q: 'Có người tự xưng là nhân viên ngân hàng gọi điện yêu cầu bạn đọc mã OTP để "xác minh tài khoản". Bạn nên làm gì?',
          options: [
            'Đọc ngay vì đó là nhân viên ngân hàng',
            'Đọc nếu họ nói đúng họ tên của bạn',
            'Không đọc, cúp máy và tự gọi lại tổng đài chính thức của ngân hàng',
            'Nhờ họ gửi lại mã mới',
          ],
          answer: 2,
          explain: 'Ngân hàng không bao giờ hỏi OTP qua điện thoại. OTP chính là chìa khoá để rút tiền của bạn.',
        },
      ],
    },
    {
      id: 'don-bay',
      title: 'Đòn bẩy: con dao hai lưỡi',
      minutes: 5,
      summary: 'Vay để đầu tư làm lãi to hơn. Nó cũng làm lỗ to hơn, và có thể loại bạn khỏi cuộc chơi.',
      blocks: [
        {
          t: 'p',
          text: '**Đòn bẩy** là dùng tiền vay để đầu tư nhiều hơn số vốn mình có. Vay ngân hàng mua đất, vay ký quỹ (margin) mua cổ phiếu đều là đòn bẩy. Nó hấp dẫn vì khi thắng, bạn thắng trên cả phần tiền không phải của mình.',
        },
        {
          t: 'table',
          head: ['Vốn 100 triệu', 'Không vay', 'Vay thêm 100 triệu'],
          rows: [
            ['Tổng tiền đầu tư', '100 triệu', '200 triệu'],
            ['Giá tăng 30%', 'Lãi 30 triệu (**+30%**)', 'Lãi 60 triệu (**+60%**)'],
            ['Giá giảm 30%', 'Lỗ 30 triệu (**−30%**)', 'Lỗ 60 triệu (**−60%**)'],
            ['Giá giảm 50%', 'Còn 50 triệu', '**Mất trắng vốn**, vẫn nợ lãi vay'],
          ],
        },
        { t: 'h', text: 'Vì sao đòn bẩy nguy hiểm hơn vẻ ngoài?' },
        {
          t: 'list',
          items: [
            '**Lãi vay chạy đều** kể cả khi khoản đầu tư đứng yên hoặc đi xuống.',
            '**Bị bán giải chấp** — với vay ký quỹ, khi giá giảm đến một ngưỡng, công ty chứng khoán sẽ tự bán cổ phiếu của bạn để thu hồi nợ. Bạn bị buộc bán ở mức giá tệ nhất và không còn cơ hội chờ phục hồi.',
            '**Cần lãi nhiều hơn để gỡ** — lỗ 50% thì phải lãi 100% mới về lại điểm xuất phát.',
            '**Áp lực tâm lý** — có nợ thì rất khó giữ bình tĩnh khi thị trường rung lắc.',
          ],
        },
        {
          t: 'example',
          title: 'Cùng một thị trường, hai kết cục',
          text: 'Thị trường giảm 40% rồi ba năm sau hồi phục hoàn toàn. Người không vay chỉ cần chờ, và hoà vốn. Người vay thêm bằng đúng số vốn của mình (đầu tư gấp đôi) thì đã bị bán giải chấp ở đáy, mất phần lớn tiền và **không còn gì để hưởng nhịp hồi phục**.',
        },
        { t: 'h', text: 'Vậy vay mua nhà thì sao?' },
        {
          t: 'p',
          text: 'Vay mua nhà để ở là đòn bẩy phổ biến và có thể hợp lý, nếu: khoản trả hằng tháng **không quá 35–40% thu nhập**, bạn có quỹ khẩn cấp, và đã tính đến chuyện lãi suất thả nổi tăng lên sau thời gian ưu đãi.',
        },
        {
          t: 'warn',
          text: 'Với người không chuyên: **không vay để mua cổ phiếu, tiền mã hoá hay lướt sóng đất**. Thị trường có thể sai lâu hơn khả năng trả nợ của bạn.',
        },
      ],
      takeaways: [
        'Đòn bẩy phóng to cả lãi lẫn lỗ.',
        'Bán giải chấp có thể khiến bạn mất trắng trước khi thị trường hồi phục.',
        'Người không chuyên không nên vay để đầu tư vào tài sản biến động mạnh.',
      ],
      quiz: [
        {
          q: 'Bạn có 100 triệu, vay thêm 100 triệu để mua cổ phiếu. Giá giảm 30%. Vốn của bạn thay đổi thế nào?',
          options: ['Giảm 15%', 'Giảm 30%', 'Giảm 60%', 'Không đổi'],
          answer: 2,
          explain: 'Tổng đầu tư 200 triệu giảm 30% là mất 60 triệu. Khoản nợ 100 triệu vẫn nguyên, nên vốn của bạn còn 40 triệu, tức giảm 60%.',
        },
        {
          q: '"Bán giải chấp" là gì?',
          options: [
            'Bạn tự bán cổ phiếu để chốt lời',
            'Công ty chứng khoán buộc bán cổ phiếu của bạn để thu hồi khoản vay khi giá giảm sâu',
            'Ngân hàng tặng thêm hạn mức vay',
            'Bán cổ phiếu được miễn phí giao dịch',
          ],
          answer: 1,
          explain: 'Khi giá trị tài sản giảm dưới ngưỡng an toàn của khoản vay ký quỹ, bên cho vay có quyền bán tài sản của bạn.',
        },
        {
          q: 'Tài khoản lỗ 50%. Cần lãi bao nhiêu để về lại số vốn ban đầu?',
          options: ['25%', '50%', '75%', '100%'],
          answer: 3,
          explain: '100 triệu lỗ 50% còn 50 triệu. Từ 50 triệu lên lại 100 triệu là tăng gấp đôi, tức lãi 100%.',
        },
      ],
    },
    {
      id: 'lam-phat-loi-song',
      title: 'Lạm phát lối sống: lương tăng mà vẫn hết tiền',
      minutes: 4,
      summary: 'Thu nhập tăng hơn gấp đôi sau năm năm, sao tài khoản cuối tháng vẫn về số không?',
      blocks: [
        {
          t: 'p',
          text: 'Mới ra trường lương 8 triệu, bạn sống ổn. Năm năm sau lương 20 triệu, bạn vẫn "vừa đủ tiêu". Chuyện gì đã xảy ra? Chi tiêu của bạn đã lặng lẽ **tăng theo đúng nhịp tăng của thu nhập**. Hiện tượng này gọi là **lạm phát lối sống**.',
        },
        {
          t: 'list',
          items: [
            'Phòng trọ chung → căn hộ riêng → căn hộ ở khu trung tâm.',
            'Cơm bình dân → ăn nhà hàng mỗi cuối tuần → đặt đồ ăn mỗi ngày.',
            'Xe số → xe tay ga → trả góp ô tô.',
            'Mỗi lần nâng cấp đều có vẻ hợp lý: "mình xứng đáng mà".',
          ],
        },
        {
          t: 'p',
          text: 'Nâng chất lượng sống không sai. Vấn đề là mỗi lần nâng cấp nhanh chóng trở thành **mức bình thường mới**, niềm vui phai đi nhưng hoá đơn thì ở lại. Và khi thu nhập giảm, quay về mức sống cũ là điều rất đau đớn.',
        },
        { t: 'h', text: 'Quy tắc chia đôi phần tăng' },
        {
          t: 'example',
          title: 'Cách làm',
          text: 'Lương tăng từ 15 lên 18 triệu. Phần tăng là 3 triệu. Bạn dành **1,5 triệu để nâng mức sống** và chuyển **1,5 triệu vào tiết kiệm, đầu tư**. Bạn vẫn thấy cuộc sống tốt lên, đồng thời tỷ lệ tiết kiệm cũng tăng sau mỗi lần được tăng lương.',
        },
        { t: 'h', text: 'Vài câu hỏi trước khi nâng cấp' },
        {
          t: 'list',
          items: [
            'Mình muốn thứ này vì **mình cần**, hay vì người xung quanh đều có?',
            'Sau ba tháng, nó có còn làm mình vui không?',
            'Đây là khoản chi **một lần** hay **cam kết hằng tháng**? Các khoản cố định hằng tháng mới là thứ bóp nghẹt dòng tiền.',
            'Món này đáng bao nhiêu **giờ làm việc** của mình?',
          ],
        },
        {
          t: 'tip',
          text: 'Sự giàu có thật là phần tiền **không tiêu**. Thứ bạn nhìn thấy ở người khác (xe, đồ hiệu, du lịch) là tiền họ đã tiêu mất, không phải tiền họ đang có.',
        },
      ],
      takeaways: [
        'Lạm phát lối sống là khi chi tiêu tự động tăng theo thu nhập.',
        'Mỗi lần tăng lương, dành ít nhất một nửa phần tăng cho tiết kiệm và đầu tư.',
        'Cẩn thận với các cam kết chi tiêu cố định hằng tháng.',
      ],
      quiz: [
        {
          q: 'Lạm phát lối sống là gì?',
          options: [
            'Giá cả hàng hoá tăng lên mỗi năm',
            'Chi tiêu tăng theo thu nhập khiến bạn không tiết kiệm được nhiều hơn',
            'Lãi suất ngân hàng tăng',
            'Tiền lương bị giảm vì lạm phát',
          ],
          answer: 1,
          explain: 'Đây là hiện tượng về hành vi: thu nhập tăng bao nhiêu thì mức sống được nâng lên bấy nhiêu.',
        },
        {
          q: 'Lương bạn tăng thêm 4 triệu/tháng. Theo quy tắc chia đôi phần tăng, bạn nên:',
          options: [
            'Tiêu hết 4 triệu vì mình xứng đáng',
            'Dành khoảng 2 triệu nâng mức sống và 2 triệu cho tiết kiệm, đầu tư',
            'Tiết kiệm toàn bộ và không được tiêu thêm đồng nào',
            'Dùng 4 triệu để trả góp một chiếc xe mới',
          ],
          answer: 1,
          explain: 'Chia đôi giúp bạn vừa được hưởng thành quả vừa tăng tỷ lệ tiết kiệm sau mỗi lần tăng lương.',
        },
        {
          q: 'Loại chi tiêu nào ảnh hưởng lâu dài nhất đến dòng tiền?',
          options: [
            'Một bữa ăn sang một lần',
            'Một chuyến du lịch mỗi năm',
            'Các khoản cam kết cố định hằng tháng như trả góp, thuê nhà đắt hơn',
            'Một món quà tặng người thân',
          ],
          answer: 2,
          explain: 'Khoản chi một lần thì qua đi. Khoản cố định hằng tháng lặp lại mãi và rất khó cắt giảm khi thu nhập giảm.',
        },
      ],
    },
  ],
}
