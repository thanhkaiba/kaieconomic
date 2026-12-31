import type { Module } from '../types'

export const m4: Module = {
  id: 'dau-tu',
  title: 'Đầu tư cơ bản',
  tagline: 'Để tiền làm việc cho bạn: các kênh phổ biến, rủi ro và cách bắt đầu.',
  icon: 'chart',
  lessons: [
    {
      id: 'lai-kep',
      title: 'Lãi kép: lãi mẹ đẻ lãi con',
      minutes: 5,
      tool: 'lai-kep',
      summary: 'Thứ mạnh nhất trong đầu tư không phải là chọn đúng cổ phiếu, mà là thời gian.',
      blocks: [
        {
          t: 'p',
          text: '**Lãi đơn** là lãi chỉ tính trên tiền gốc. **Lãi kép** là khi tiền lãi được cộng vào gốc, rồi chính phần lãi đó lại tiếp tục sinh lãi. Giống quả cầu tuyết lăn xuống dốc: càng lăn càng to, và càng to thì càng lớn nhanh.',
        },
        {
          t: 'table',
          head: ['100 triệu, lãi 8%/năm', 'Sau 10 năm', 'Sau 20 năm', 'Sau 30 năm'],
          rows: [
            ['Lãi đơn (lãi không nhập gốc; tính cả gốc và lãi đã nhận)', '180 triệu', '260 triệu', '340 triệu'],
            ['Lãi kép (để lãi nhập gốc)', '216 triệu', '466 triệu', '**1 tỷ 006 triệu**'],
          ],
        },
        {
          t: 'p',
          text: 'Bảng này ghép lãi mỗi năm một lần cho dễ tính. Công cụ Lãi kép ghép lãi hằng tháng nên cho số cao hơn một chút: 222 triệu, 493 triệu và 1 tỷ 094 triệu.',
        },
        {
          t: 'p',
          text: 'Mười năm đầu, khác biệt chưa đáng kể. Nhưng đến năm thứ 30, lãi kép cho kết quả **gấp ba lần** lãi đơn. Phần lớn "phép màu" nằm ở những năm cuối, nên điều quan trọng nhất là **đừng ngắt quãng**.',
        },
        { t: 'h', text: 'Bắt đầu sớm quan trọng hơn góp nhiều' },
        {
          t: 'example',
          title: 'Câu chuyện của Mai và Nam',
          text: '**Mai** góp 2 triệu/tháng từ năm 25 đến 35 tuổi rồi dừng hẳn, để nguyên đó đến năm 60 tuổi. Tổng tiền bỏ ra: 240 triệu. **Nam** bắt đầu muộn hơn, góp 2 triệu/tháng từ 35 đến 60 tuổi. Tổng tiền bỏ ra: 600 triệu. Với lợi nhuận 8%/năm, ở tuổi 60 Mai có khoảng **2,7 tỷ**, còn Nam có khoảng **1,9 tỷ**. Mai bỏ ra chưa đến một nửa nhưng nhận về nhiều hơn, chỉ vì đi trước 10 năm. (8%/năm là con số giả định để minh hoạ, không phải mức được bảo đảm.)',
        },
        { t: 'h', text: 'Quy tắc 72' },
        {
          t: 'p',
          text: 'Muốn biết bao lâu tiền nhân đôi, lấy **72 chia cho lãi suất năm**. Lãi 6%/năm → khoảng 12 năm. Lãi 9%/năm → khoảng 8 năm. Lãi 12%/năm → khoảng 6 năm.',
        },
        {
          t: 'warn',
          text: 'Lãi kép cũng chạy **ngược chiều**. Nợ thẻ tín dụng lãi 30%/năm sẽ nhân đôi sau chưa đầy 2,5 năm nếu bạn không trả. Lạm phát cũng là một dạng lãi kép âm ăn mòn tiền mặt.',
        },
      ],
      takeaways: [
        'Lãi kép là lãi sinh ra trên cả gốc lẫn lãi đã tích luỹ.',
        'Thời gian là yếu tố mạnh nhất: bắt đầu sớm thắng góp nhiều.',
        'Quy tắc 72: số năm để nhân đôi ≈ 72 ÷ lãi suất năm.',
      ],
      quiz: [
        {
          q: 'Theo quy tắc 72, với lợi nhuận 8%/năm, tiền của bạn nhân đôi sau khoảng bao lâu?',
          options: ['4 năm', '6 năm', '9 năm', '12 năm'],
          answer: 2,
          explain: '72 ÷ 8 = 9 năm.',
        },
        {
          q: 'Điểm khác nhau giữa lãi kép và lãi đơn là gì?',
          options: [
            'Lãi kép có lãi suất cao gấp đôi',
            'Lãi kép tính lãi trên cả tiền gốc lẫn tiền lãi đã tích luỹ',
            'Lãi kép chỉ áp dụng cho cổ phiếu',
            'Lãi kép được trả hai lần mỗi năm',
          ],
          answer: 1,
          explain: 'Với lãi kép, tiền lãi nhập vào gốc và tiếp tục sinh lãi, tạo ra tăng trưởng ngày càng nhanh.',
        },
        {
          q: 'Mai góp 2 triệu/tháng từ 25 đến 35 tuổi rồi dừng; Nam góp 2 triệu/tháng từ 35 đến 60 tuổi. Cùng lợi nhuận 8%/năm, vì sao ở tuổi 60 Mai lại có nhiều hơn?',
          options: [
            'Mai chọn được kênh đầu tư lãi cao hơn',
            'Mai bắt đầu sớm hơn nên tiền có thêm 10 năm sinh lãi kép',
            'Mai góp số tiền lớn hơn mỗi tháng',
            'Mai may mắn hơn',
          ],
          answer: 1,
          explain: 'Cả hai có cùng mức lợi nhuận và cùng mức góp hằng tháng. Khác biệt duy nhất là thời gian tiền được ở trong thị trường.',
        },
      ],
    },
    {
      id: 'rui-ro-loi-nhuan',
      title: 'Rủi ro và lợi nhuận luôn đi cùng nhau',
      minutes: 5,
      summary: 'Không có kênh nào lãi cao mà an toàn tuyệt đối. Ai nói có, người đó đang bán thứ gì đó cho bạn.',
      blocks: [
        {
          t: 'p',
          text: 'Quy luật nền tảng của đầu tư: **muốn lợi nhuận kỳ vọng cao hơn thì phải chấp nhận rủi ro cao hơn**. Lý do rất đơn giản: nếu có kênh vừa lãi cao vừa chắc chắn, mọi người sẽ đổ tiền vào cho đến khi nó hết lãi cao.',
        },
        {
          t: 'table',
          head: ['Kênh', 'Lợi nhuận kỳ vọng', 'Mức dao động', 'Rút tiền'],
          rows: [
            ['Gửi tiết kiệm', 'Thấp', 'Gần như không', 'Dễ'],
            ['Trái phiếu chính phủ', 'Thấp đến vừa', 'Thấp', 'Khá dễ'],
            ['Vàng', 'Vừa, thất thường', 'Vừa đến cao', 'Dễ'],
            ['Quỹ cổ phiếu, ETF', 'Cao trong dài hạn', 'Cao', 'Dễ'],
            ['Cổ phiếu riêng lẻ', 'Cao, rất khác nhau', 'Rất cao', 'Dễ'],
            ['Bất động sản', 'Vừa đến cao', 'Vừa', 'Khó, chậm'],
            ['Tiền mã hoá', 'Không dự đoán được', 'Cực cao', 'Dễ'],
          ],
        },
        { t: 'h', text: 'Rủi ro thật sự là gì?' },
        {
          t: 'list',
          items: [
            '**Rủi ro biến động** — giá lên xuống trong ngắn hạn. Với một danh mục đa dạng, phần lớn các đợt giảm rồi sẽ hồi phục nếu bạn không buộc phải bán, nhưng có thể mất nhiều năm; một cổ phiếu riêng lẻ thì có thể không bao giờ hồi phục.',
            '**Rủi ro mất vốn vĩnh viễn** — công ty phá sản, bị lừa đảo, vay tiền để đầu tư rồi mất sạch vốn. Đây mới là thứ đáng sợ.',
            '**Rủi ro lạm phát** — chỉ giữ tiền mặt cho "an toàn" và mất dần sức mua.',
            '**Rủi ro thanh khoản** — cần tiền gấp mà không bán được, hoặc phải bán rẻ.',
          ],
        },
        { t: 'h', text: 'Bạn chịu được bao nhiêu rủi ro?' },
        {
          t: 'p',
          text: 'Phụ thuộc vào hai thứ. **Khả năng**: tiền này bao lâu nữa bạn mới cần dùng, thu nhập có ổn định không. **Tâm lý**: tài khoản giảm 30% thì bạn có ngủ được không. Khoản tiền cần dùng trong 1–2 năm tới không nên nằm ở kênh biến động mạnh.',
        },
        {
          t: 'example',
          title: 'Thử thách thật',
          text: 'Năm 2022, chỉ số VN-Index giảm khoảng một phần ba. Ai đầu tư 300 triệu đầu năm sẽ thấy tài khoản còn khoảng 200 triệu vào cuối năm. Trước khi mua cổ phiếu, hãy tự hỏi: **nếu chuyện đó xảy ra, mình có buộc phải bán không?**',
        },
        {
          t: 'tip',
          text: 'Thời gian là thứ làm rủi ro biến động nhỏ lại. Một năm, cổ phiếu có thể lỗ nặng. Nhưng nắm giữ một danh mục đa dạng trong 10–15 năm thì khả năng thua lỗ giảm đi rất nhiều.',
        },
      ],
      takeaways: [
        'Lợi nhuận kỳ vọng cao luôn đi kèm rủi ro cao.',
        'Biến động giá của một danh mục đa dạng thường là tạm thời; mất vốn vĩnh viễn mới là rủi ro lớn nhất.',
        'Chọn kênh theo thời gian bạn có thể để yên khoản tiền đó.',
      ],
      quiz: [
        {
          q: 'Một lời mời đầu tư "lãi 20% mỗi tháng, cam kết không rủi ro". Bạn nên hiểu thế nào?',
          options: [
            'Cơ hội hiếm có, nên tham gia ngay',
            'Trái với quy luật rủi ro – lợi nhuận, nhiều khả năng là lừa đảo',
            'Bình thường, nhiều kênh có mức lãi này',
            'An toàn nếu có hợp đồng viết tay',
          ],
          answer: 1,
          explain: 'Lợi nhuận cao mà không rủi ro là điều không tồn tại. Đây là dấu hiệu kinh điển của lừa đảo.',
        },
        {
          q: 'Khoản tiền bạn cần dùng để mua nhà sau 1 năm nữa nên để ở đâu?',
          options: [
            'Cổ phiếu tăng trưởng',
            'Tiền mã hoá',
            'Tiết kiệm ngân hàng',
            'Một cổ phiếu được bạn bè mách',
          ],
          answer: 2,
          explain: 'Tiền sắp cần dùng phải ở kênh ít biến động. Cổ phiếu có thể giảm sâu đúng lúc bạn cần rút.',
        },
        {
          q: 'Loại rủi ro nào nguy hiểm nhất với nhà đầu tư?',
          options: [
            'Giá dao động trong vài tuần',
            'Mất vốn vĩnh viễn',
            'Lãi thấp hơn kỳ vọng một chút',
            'Phải chờ vài ngày mới rút được tiền',
          ],
          answer: 1,
          explain: 'Biến động ngắn hạn có thể hồi phục. Vốn đã mất vĩnh viễn thì không thể sinh lãi kép nữa.',
        },
      ],
    },
    {
      id: 'tiet-kiem-trai-phieu',
      title: 'Gửi tiết kiệm và trái phiếu',
      minutes: 5,
      summary: 'Hai kênh "cho vay": bạn đưa tiền, người ta trả lãi và hứa hoàn gốc.',
      blocks: [
        { t: 'h', text: 'Gửi tiết kiệm' },
        {
          t: 'p',
          text: 'Kênh quen thuộc và đơn giản nhất. Bạn cho ngân hàng vay tiền với kỳ hạn và lãi suất biết trước. Kỳ hạn càng dài, lãi thường càng cao. Rút trước hạn thì thường chỉ được hưởng lãi không kỳ hạn rất thấp.',
        },
        {
          t: 'list',
          items: [
            '**Ưu điểm** — an toàn, dễ hiểu, biết trước tiền lãi, rút được khi cần.',
            '**Nhược điểm** — lãi thấp, có giai đoạn chỉ ngang hoặc thấp hơn lạm phát.',
            '**Phù hợp cho** — quỹ khẩn cấp và các khoản cần dùng trong 1–3 năm tới.',
          ],
        },
        {
          t: 'tip',
          text: 'Mẹo chia sổ: thay vì gửi một sổ 120 triệu, hãy chia thành vài sổ nhỏ với kỳ hạn khác nhau. Khi cần tiền gấp bạn chỉ phải rút một sổ, các sổ khác vẫn giữ nguyên lãi.',
        },
        {
          t: 'p',
          text: 'Tiền gửi của cá nhân bằng đồng Việt Nam được bảo hiểm tiền gửi, hiện ở mức tối đa 350 triệu đồng (gồm cả gốc và lãi) cho mỗi người tại mỗi ngân hàng, áp dụng từ 13/7/2026; trước đó là 125 triệu. Mức này có thể được điều chỉnh theo thời gian.',
        },
        { t: 'h', text: 'Trái phiếu' },
        {
          t: 'p',
          text: 'Trái phiếu là **giấy ghi nợ**: bạn cho chính phủ hoặc một doanh nghiệp vay tiền, họ trả lãi định kỳ và hoàn gốc khi đáo hạn.',
        },
        {
          t: 'list',
          items: [
            '**Trái phiếu chính phủ** — độ an toàn rất cao, lãi thấp. Người không chuyên thường tiếp cận qua các quỹ trái phiếu.',
            '**Trái phiếu doanh nghiệp** — lãi cao hơn tiết kiệm, nhưng rủi ro phụ thuộc hoàn toàn vào sức khoẻ của doanh nghiệp phát hành.',
          ],
        },
        {
          t: 'warn',
          text: 'Trái phiếu doanh nghiệp **không phải là tiết kiệm** và **không được bảo hiểm tiền gửi**, kể cả khi bạn mua tại quầy ngân hàng. Ngân hàng thường chỉ là đơn vị phân phối. Nếu doanh nghiệp gặp khó khăn, bạn có thể bị chậm trả hoặc mất tiền. Nhiều nhà đầu tư cá nhân ở Việt Nam đã gặp đúng tình huống này vào năm 2022. Trái phiếu doanh nghiệp phát hành riêng lẻ theo luật chỉ dành cho nhà đầu tư chứng khoán chuyên nghiệp; nếu ai mời bạn "góp vốn" hay "hợp tác đầu tư" để mua loại này, hãy tránh.',
        },
        {
          t: 'example',
          title: 'Ba câu hỏi trước khi mua trái phiếu doanh nghiệp',
          text: 'Doanh nghiệp nào phát hành và làm ăn ra sao? Trái phiếu có tài sản bảo đảm hay bảo lãnh thanh toán không? Nếu cần tiền trước hạn thì bán lại cho ai? Không trả lời được cả ba thì chưa nên mua.',
        },
      ],
      takeaways: [
        'Tiết kiệm an toàn và linh hoạt, hợp với quỹ khẩn cấp và mục tiêu ngắn hạn.',
        'Trái phiếu là giấy ghi nợ, độ an toàn phụ thuộc vào người đi vay.',
        'Trái phiếu doanh nghiệp không phải tiền gửi và không được bảo hiểm tiền gửi.',
      ],
      quiz: [
        {
          q: 'Mua trái phiếu doanh nghiệp tại quầy ngân hàng có nghĩa là gì?',
          options: [
            'Ngân hàng bảo đảm trả gốc và lãi cho bạn',
            'Bạn đang cho doanh nghiệp phát hành vay tiền, rủi ro phụ thuộc vào doanh nghiệp đó',
            'Khoản này được bảo hiểm tiền gửi',
            'Nó an toàn y như sổ tiết kiệm',
          ],
          answer: 1,
          explain: 'Ngân hàng thường chỉ phân phối. Người nợ bạn là doanh nghiệp phát hành, và khoản này không được bảo hiểm tiền gửi.',
        },
        {
          q: 'Gửi tiết kiệm phù hợp nhất với mục đích nào?',
          options: [
            'Làm giàu nhanh',
            'Giữ quỹ khẩn cấp và tiền cần dùng trong vài năm tới',
            'Thay thế hoàn toàn cho đầu tư dài hạn',
            'Kiếm lợi nhuận vượt xa lạm phát',
          ],
          answer: 1,
          explain: 'Tiết kiệm an toàn và dễ rút, nhưng lãi thấp nên không phải công cụ để tăng trưởng tài sản dài hạn.',
        },
        {
          q: 'Vì sao nên chia tiền tiết kiệm thành nhiều sổ nhỏ?',
          options: [
            'Để được lãi suất cao hơn',
            'Để khi cần tiền chỉ phải rút một sổ, không mất lãi các sổ còn lại',
            'Vì ngân hàng yêu cầu',
            'Để tránh thuế',
          ],
          answer: 1,
          explain: 'Rút trước hạn thường mất gần hết lãi của sổ đó. Chia nhỏ giúp hạn chế thiệt hại khi cần tiền bất ngờ.',
        },
      ],
    },
    {
      id: 'co-phieu',
      title: 'Cổ phiếu: làm chủ một phần doanh nghiệp',
      minutes: 6,
      summary: 'Mua cổ phiếu không phải là mua một mã nhấp nháy xanh đỏ. Bạn đang mua một phần của một công ty thật.',
      blocks: [
        {
          t: 'p',
          text: 'Một công ty chia quyền sở hữu thành nhiều phần bằng nhau, mỗi phần là một **cổ phiếu**. Mua cổ phiếu là bạn trở thành **đồng chủ sở hữu** của công ty đó, dù chỉ với một phần rất nhỏ.',
        },
        { t: 'h', text: 'Bạn kiếm tiền bằng hai cách' },
        {
          t: 'list',
          items: [
            '**Cổ tức** — công ty chia một phần lợi nhuận cho cổ đông, bằng tiền hoặc bằng cổ phiếu.',
            '**Tăng giá** — công ty làm ăn tốt lên, giá trị của nó tăng, và phần bạn nắm cũng tăng theo.',
          ],
        },
        {
          t: 'p',
          text: 'Trong ngắn hạn, giá cổ phiếu nhảy múa theo tin tức và cảm xúc của đám đông. Trong dài hạn, giá đi theo **lợi nhuận của doanh nghiệp**. Người ta hay nói: ngắn hạn thị trường là cái máy bỏ phiếu, dài hạn nó là cái cân.',
        },
        { t: 'h', text: 'Vài điều cần biết về thị trường Việt Nam' },
        {
          t: 'list',
          items: [
            'Từ 28/12/2026, toàn bộ cổ phiếu niêm yết giao dịch trên **HOSE**; cổ phiếu chưa niêm yết giao dịch trên **UPCoM** (do HNX vận hành). **VN-Index** là chỉ số đo biến động chung của các cổ phiếu niêm yết trên HOSE.',
            'Để giao dịch, bạn mở tài khoản tại một công ty chứng khoán được cấp phép. Mở trực tuyến, miễn phí.',
            'Giá mỗi ngày có **biên độ giới hạn** (ví dụ ±7% trên HOSE), nên cổ phiếu không thể tăng hay giảm quá mức đó trong một phiên.',
            'Chi phí gồm phí giao dịch trả cho công ty chứng khoán và thuế 0,1% trên giá trị mỗi lần bán.',
          ],
        },
        { t: 'h', text: 'Đầu tư hay đầu cơ?' },
        {
          t: 'table',
          head: ['', 'Đầu tư', 'Đầu cơ'],
          rows: [
            ['Quan tâm đến', 'Doanh nghiệp làm ăn thế nào', 'Giá ngày mai lên hay xuống'],
            ['Thời gian nắm giữ', 'Nhiều năm', 'Vài ngày, vài tuần'],
            ['Nguồn lợi nhuận', 'Doanh nghiệp tăng trưởng', 'Người khác mua lại giá cao hơn'],
            ['Kết quả với người không chuyên', 'Thường khả quan hơn nếu đa dạng hoá và kiên nhẫn, nhưng không được bảo đảm', 'Phần lớn thua lỗ'],
          ],
        },
        {
          t: 'warn',
          text: 'Những thứ khiến người mới mất tiền nhanh nhất: mua theo lời mách mã cổ phiếu ("phím hàng") trong hội nhóm, dồn hết vào một mã, dùng tiền vay, và bán tháo khi thị trường hoảng loạn.',
        },
        {
          t: 'tip',
          text: 'Nếu không có thời gian đọc báo cáo tài chính và theo dõi doanh nghiệp, bạn **không cần** tự chọn cổ phiếu. Quỹ mở và ETF (bài sau) cho bạn sở hữu cả rổ cổ phiếu chỉ với một lần mua.',
        },
      ],
      takeaways: [
        'Cổ phiếu là một phần sở hữu doanh nghiệp, sinh lời từ cổ tức và tăng giá.',
        'Dài hạn, giá cổ phiếu đi theo lợi nhuận của doanh nghiệp.',
        'Người không chuyên nên tránh lướt sóng, "phím hàng" và tiền vay.',
      ],
      quiz: [
        {
          q: 'Khi mua cổ phiếu của một công ty, bạn trở thành:',
          options: [
            'Chủ nợ của công ty',
            'Đồng chủ sở hữu của công ty',
            'Nhân viên của công ty',
            'Khách hàng ưu tiên của công ty',
          ],
          answer: 1,
          explain: 'Cổ phiếu đại diện cho quyền sở hữu. Chủ nợ là người mua trái phiếu.',
        },
        {
          q: 'Trong dài hạn, yếu tố nào quyết định giá cổ phiếu nhiều nhất?',
          options: [
            'Tin đồn trên mạng xã hội',
            'Lợi nhuận và sự tăng trưởng của doanh nghiệp',
            'Màu sắc của bảng điện',
            'Số người mở tài khoản mới',
          ],
          answer: 1,
          explain: 'Ngắn hạn giá chạy theo cảm xúc, nhưng dài hạn giá phản ánh khả năng kiếm tiền của doanh nghiệp.',
        },
        {
          q: 'Hành động nào rủi ro nhất với người mới?',
          options: [
            'Mua chứng chỉ quỹ định kỳ hằng tháng',
            'Vay tiền để dồn hết vào một mã được "phím" trong hội nhóm',
            'Giữ cổ phiếu doanh nghiệp tốt trong nhiều năm',
            'Chia tiền vào nhiều ngành khác nhau',
          ],
          answer: 1,
          explain: 'Câu này gộp ba sai lầm: dùng tiền vay, không đa dạng hoá và mua theo tin đồn.',
        },
      ],
    },
    {
      id: 'quy-etf',
      title: 'Quỹ mở và ETF: mua cả rổ chỉ với một lần bấm',
      minutes: 5,
      summary: 'Không có thời gian chọn cổ phiếu? Hãy để cả thị trường làm việc cho bạn.',
      blocks: [
        {
          t: 'p',
          text: 'Một **quỹ đầu tư** gom tiền của rất nhiều người, rồi đội ngũ chuyên nghiệp dùng số tiền đó mua một danh mục gồm nhiều cổ phiếu, trái phiếu. Bạn mua **chứng chỉ quỹ** và sở hữu một phần nhỏ của cả danh mục.',
        },
        {
          t: 'table',
          head: ['', 'Quỹ mở (đa số quản lý chủ động)', 'Quỹ ETF'],
          rows: [
            ['Cách hoạt động', 'Chuyên gia chủ động chọn cổ phiếu, trái phiếu', 'Mô phỏng theo một chỉ số, ví dụ VN30'],
            ['Mua bán', 'Qua công ty quản lý quỹ hoặc ứng dụng phân phối', 'Trên sàn chứng khoán như cổ phiếu'],
            ['Phí quản lý', 'Thường cao hơn', 'Thường thấp hơn'],
            ['Kết quả', 'Phụ thuộc tài năng của người quản lý', 'Bám sát thị trường chung'],
          ],
        },
        { t: 'h', text: 'Vì sao quỹ hợp với người không chuyên?' },
        {
          t: 'list',
          items: [
            '**Đa dạng hoá có sẵn** — một chứng chỉ quỹ chứa hàng chục cổ phiếu. Một công ty gặp chuyện không kéo sập cả tài khoản của bạn.',
            '**Vốn nhỏ vẫn mua được** — nhiều quỹ cho phép bắt đầu từ vài trăm nghìn đồng.',
            '**Không cần theo dõi hằng ngày** — bạn tập trung vào công việc chính của mình.',
            '**Dễ đầu tư định kỳ** — đặt lịch mua tự động mỗi tháng.',
          ],
        },
        { t: 'h', text: 'Chọn quỹ cần xem gì?' },
        {
          t: 'list',
          items: [
            '**Loại quỹ**: quỹ cổ phiếu (biến động mạnh, hợp với mục tiêu dài hạn), quỹ trái phiếu (ổn định hơn), quỹ cân bằng (pha trộn cả hai).',
            '**Phí**: phí quản lý hằng năm, phí mua, phí bán. Chênh nhau 1%/năm nghe nhỏ, nhưng sau 20–30 năm lãi kép sẽ thành khoản rất lớn.',
            '**Công ty quản lý quỹ**: có giấy phép của Uỷ ban Chứng khoán Nhà nước, có lịch sử hoạt động đủ dài.',
            '**Kết quả nhiều năm**, không phải riêng năm vừa rồi.',
          ],
        },
        {
          t: 'warn',
          text: 'Chứng chỉ quỹ vẫn lên xuống theo thị trường và **không cam kết lợi nhuận**. Quỹ cổ phiếu có thể giảm 30% hoặc hơn trong một năm xấu (VN-Index giảm khoảng 33% năm 2022 và khoảng 66% năm 2008). Chỉ dùng tiền bạn không cần đến trong ít nhất 5 năm.',
        },
      ],
      takeaways: [
        'Quỹ gom tiền nhiều người để mua một danh mục đa dạng do chuyên gia quản lý.',
        'ETF mô phỏng chỉ số, phí thấp, mua bán trên sàn. Quỹ mở mua bán với công ty quản lý quỹ và đa số được quản lý chủ động.',
        'Hợp với người không chuyên: vốn nhỏ, đa dạng sẵn, dễ đầu tư định kỳ.',
      ],
      quiz: [
        {
          q: 'Lợi ích lớn nhất của chứng chỉ quỹ với người không chuyên là gì?',
          options: [
            'Cam kết lợi nhuận hằng năm',
            'Đa dạng hoá sẵn có và được quản lý chuyên nghiệp',
            'Không bao giờ giảm giá',
            'Được miễn mọi loại phí',
          ],
          answer: 1,
          explain: 'Quỹ không cam kết lợi nhuận, nhưng giúp bạn sở hữu nhiều tài sản cùng lúc mà không phải tự chọn từng mã.',
        },
        {
          q: 'Quỹ ETF hoạt động như thế nào?',
          options: [
            'Chuyên gia tự do chọn bất kỳ cổ phiếu nào họ thích',
            'Mô phỏng theo một chỉ số, chẳng hạn VN30',
            'Chỉ đầu tư vào vàng',
            'Gửi toàn bộ tiền vào ngân hàng',
          ],
          answer: 1,
          explain: 'ETF mua các cổ phiếu trong một chỉ số theo đúng tỷ trọng, nên kết quả bám sát thị trường và phí thấp.',
        },
        {
          q: 'Vì sao phí quản lý quỹ đáng được quan tâm?',
          options: [
            'Vì phí cao luôn đồng nghĩa với lợi nhuận cao',
            'Vì chênh lệch phí nhỏ mỗi năm cộng dồn thành khoản lớn sau nhiều năm',
            'Vì phí chỉ thu một lần duy nhất',
            'Vì phí không ảnh hưởng đến kết quả',
          ],
          answer: 1,
          explain: 'Phí được trừ hằng năm trên toàn bộ tài sản, nên cũng chịu hiệu ứng lãi kép, chỉ là theo chiều bất lợi cho bạn.',
        },
      ],
    },
    {
      id: 'vang-bds-crypto',
      title: 'Vàng, bất động sản và tiền mã hoá',
      minutes: 6,
      summary: 'Ba kênh được bàn tán nhiều nhất trong bữa cơm gia đình. Mỗi kênh có một vai trò và một cái bẫy riêng.',
      blocks: [
        { t: 'h', text: 'Vàng' },
        {
          t: 'p',
          text: 'Vàng là tài sản **trú ẩn**: thường giữ được giá trị khi lạm phát cao hoặc khi thế giới bất ổn. Nhưng vàng **không tạo ra dòng tiền**. Một lượng vàng sau 20 năm vẫn là một lượng vàng, nó không trả cổ tức và không trả tiền thuê.',
        },
        {
          t: 'list',
          items: [
            'Giá có thể đứng yên hoặc giảm trong nhiều năm liền, rồi tăng rất mạnh trong vài năm.',
            'Chú ý **chênh lệch giá mua – bán**: vừa mua xong bán lại ngay là đã lỗ.',
            'Giá vàng trong nước có lúc chênh xa giá thế giới.',
            'Vai trò hợp lý: một phần nhỏ trong danh mục (khoảng 5–10%) để phòng thủ, không phải kênh chính.',
          ],
        },
        { t: 'h', text: 'Bất động sản' },
        {
          t: 'p',
          text: 'Với nhiều gia đình Việt, nhà đất là tài sản lớn nhất. Nó có thể vừa tăng giá vừa cho thuê tạo dòng tiền. Nhưng đây là kênh **nặng vốn và chậm**.',
        },
        {
          t: 'list',
          items: [
            '**Vốn lớn** — thường phải vay, mà vay nghĩa là dùng đòn bẩy.',
            '**Thanh khoản kém** — cần tiền gấp có thể mất nhiều tháng mới bán được, hoặc phải giảm giá sâu.',
            '**Rủi ro pháp lý** — quy hoạch, giấy tờ, dự án chậm tiến độ.',
            '**Tỷ suất cho thuê nhà ở** tại các thành phố lớn thường chỉ khoảng 2–4%/năm, thấp hơn lãi vay.',
          ],
        },
        {
          t: 'warn',
          text: '"Đất chỉ có tăng" là niềm tin nguy hiểm. Đất có thể đứng giá và mất thanh khoản nhiều năm, trong khi lãi vay ngân hàng thì tháng nào cũng phải trả.',
        },
        { t: 'h', text: 'Tiền mã hoá' },
        {
          t: 'p',
          text: 'Bitcoin và các đồng tiền mã hoá khác là loại tài sản rất mới. Giá của chúng có thể **tăng hoặc giảm 50–80%** chỉ trong một năm. Phần lớn không tạo ra dòng tiền, nên giá phụ thuộc hoàn toàn vào việc có người sẵn sàng mua lại cao hơn hay không.',
        },
        {
          t: 'list',
          items: [
            'Khung pháp lý còn mới và đang thay đổi. Việt Nam đang thí điểm thị trường tài sản mã hoá theo Nghị quyết 05/2025/NQ-CP: chỉ nên giao dịch qua tổ chức được Bộ Tài chính cấp phép và hãy kiểm tra danh sách này trước khi nạp tiền.',
            'Lừa đảo rất nhiều: sàn giả, đồng coin "rác", dự án bỏ trốn.',
            'Mất mật khẩu ví hoặc chuyển nhầm địa chỉ là mất hẳn, không ai hoàn lại.',
          ],
        },
        {
          t: 'tip',
          text: 'Nếu vẫn muốn tham gia tiền mã hoá, hãy coi đó là khoản **thử nghiệm**: chỉ dùng số tiền mà nếu mất sạch, cuộc sống của bạn vẫn không bị ảnh hưởng (thường không quá 5% tài sản đầu tư).',
        },
      ],
      takeaways: [
        'Vàng để phòng thủ, không tạo dòng tiền, nên chỉ chiếm phần nhỏ.',
        'Bất động sản cần vốn lớn, khó bán nhanh và thường đi kèm nợ vay.',
        'Tiền mã hoá biến động cực mạnh, chỉ dùng tiền có thể chấp nhận mất hết.',
      ],
      quiz: [
        {
          q: 'Điểm yếu lớn nhất của vàng với tư cách một khoản đầu tư là gì?',
          options: [
            'Khó mua bán',
            'Không tạo ra dòng tiền như cổ tức hay tiền thuê',
            'Bị cấm sở hữu',
            'Luôn giảm giá khi lạm phát tăng',
          ],
          answer: 1,
          explain: 'Vàng chỉ sinh lời khi giá tăng. Nó không tự tạo ra thu nhập như doanh nghiệp hay nhà cho thuê.',
        },
        {
          q: 'Rủi ro nào đặc trưng của bất động sản so với cổ phiếu?',
          options: [
            'Giá thay đổi từng giây',
            'Thanh khoản kém: cần tiền gấp khó bán nhanh với giá tốt',
            'Không thể vay tiền để mua',
            'Không bao giờ tăng giá',
          ],
          answer: 1,
          explain: 'Bán một mảnh đất có thể mất nhiều tháng. Đây là rủi ro thanh khoản, càng nguy hiểm khi bạn đang gánh lãi vay.',
        },
        {
          q: 'Nếu muốn thử tiền mã hoá, cách tiếp cận nào hợp lý nhất?',
          options: [
            'Dồn toàn bộ tiền tiết kiệm để nhanh giàu',
            'Vay tiền để mua khi giá đang tăng',
            'Chỉ dùng một phần nhỏ mà mất hết cũng không ảnh hưởng cuộc sống',
            'Mua đồng coin mới nhất theo lời giới thiệu trên mạng',
          ],
          answer: 2,
          explain: 'Với tài sản biến động cực cao và nhiều rủi ro, giới hạn số tiền là cách bảo vệ quan trọng nhất.',
        },
      ],
    },
    {
      id: 'da-dang-hoa',
      title: 'Đa dạng hoá và phân bổ tài sản',
      minutes: 5,
      summary: 'Đừng bỏ hết trứng vào một giỏ. Và hãy quyết định trước mỗi giỏ đựng bao nhiêu quả.',
      blocks: [
        {
          t: 'p',
          text: 'Không ai biết năm sau kênh nào sẽ thắng. Có năm cổ phiếu dẫn đầu, có năm là vàng, có năm tiền gửi lại là lựa chọn tốt nhất. **Đa dạng hoá** là chia tiền ra nhiều loại tài sản khác nhau để một cú sập ở một nơi không kéo đổ tất cả.',
        },
        { t: 'h', text: 'Đa dạng hoá thật và giả' },
        {
          t: 'list',
          items: [
            '**Giả**: mua 5 cổ phiếu, nhưng cả 5 đều là bất động sản. Khi ngành này gặp khó, tất cả cùng giảm.',
            '**Thật**: tài sản thuộc các loại khác nhau, phản ứng khác nhau trước cùng một sự kiện. Ví dụ cổ phiếu, trái phiếu, tiền gửi và một ít vàng.',
          ],
        },
        { t: 'h', text: 'Phân bổ tài sản' },
        {
          t: 'p',
          text: '**Phân bổ tài sản** là quyết định bao nhiêu phần trăm tiền của bạn nằm ở mỗi loại. Quyết định này ảnh hưởng đến kết quả dài hạn **nhiều hơn** việc chọn mã cổ phiếu nào.',
        },
        {
          t: 'table',
          head: ['Kiểu danh mục', 'Cổ phiếu / quỹ cổ phiếu', 'Trái phiếu / tiền gửi', 'Vàng'],
          rows: [
            ['Thận trọng', '20%', '70%', '10%'],
            ['Cân bằng', '50%', '40%', '10%'],
            ['Tăng trưởng', '75%', '20%', '5%'],
          ],
        },
        {
          t: 'p',
          text: 'Một quy tắc dễ nhớ để tham khảo: tỷ lệ cổ phiếu ≈ **100 trừ đi số tuổi**. Người 30 tuổi còn nhiều thời gian để chờ thị trường hồi phục nên có thể để khoảng 70% vào cổ phiếu. Người 60 tuổi sắp cần dùng tiền nên để khoảng 40%. Đây chỉ là điểm xuất phát, hãy điều chỉnh theo hoàn cảnh và mức chịu đựng của bạn.',
        },
        { t: 'h', text: 'Tái cân bằng' },
        {
          t: 'example',
          title: 'Ví dụ',
          text: 'Bạn chọn 50% cổ phiếu, 50% tiền gửi. Sau một năm cổ phiếu tăng mạnh, tỷ lệ thành 65/35. Bạn bán bớt cổ phiếu, chuyển sang tiền gửi để về lại 50/50. Việc này buộc bạn làm điều rất khó về tâm lý: **bán bớt thứ đang đắt, mua thêm thứ đang rẻ**. Mỗi năm làm một lần là đủ.',
        },
        {
          t: 'tip',
          text: 'Các bảng phân bổ ở trên chỉ áp dụng cho **tiền đầu tư**, tức là sau khi bạn đã có quỹ khẩn cấp và không còn nợ lãi cao.',
        },
      ],
      takeaways: [
        'Chia tiền vào các loại tài sản phản ứng khác nhau để giảm rủi ro.',
        'Tỷ lệ phân bổ quan trọng hơn việc chọn từng mã.',
        'Mỗi năm tái cân bằng một lần để đưa danh mục về tỷ lệ đã chọn.',
      ],
      quiz: [
        {
          q: 'Danh mục nào được đa dạng hoá tốt nhất?',
          options: [
            '5 cổ phiếu cùng ngành bất động sản',
            'Toàn bộ là vàng miếng',
            'Quỹ cổ phiếu, quỹ trái phiếu, tiền gửi và một ít vàng',
            '3 mảnh đất cùng một khu',
          ],
          answer: 2,
          explain: 'Đa dạng hoá thật là nắm các loại tài sản khác nhau, không cùng tăng giảm theo một yếu tố.',
        },
        {
          q: 'Tái cân bằng danh mục nghĩa là gì?',
          options: [
            'Bán hết khi thị trường giảm',
            'Đưa tỷ lệ các loại tài sản về mức đã định ban đầu',
            'Đổi sang kênh đang nóng nhất',
            'Rút hết tiền về ngân hàng mỗi cuối năm',
          ],
          answer: 1,
          explain: 'Khi một loại tài sản tăng mạnh làm lệch tỷ lệ, bạn bán bớt nó và mua thêm loại kia để về lại mức mục tiêu.',
        },
        {
          q: 'Theo quy tắc tham khảo "100 trừ tuổi", người 35 tuổi có thể để khoảng bao nhiêu phần trăm tiền đầu tư vào cổ phiếu?',
          options: ['35%', '50%', '65%', '100%'],
          answer: 2,
          explain: '100 − 35 = 65%. Đây chỉ là điểm xuất phát để tham khảo, cần điều chỉnh theo hoàn cảnh từng người.',
        },
      ],
    },
    {
      id: 'dca',
      title: 'Đầu tư định kỳ và tư duy dài hạn',
      minutes: 5,
      tool: 'lai-kep',
      summary: 'Bạn không cần đoán đỉnh đáy. Chỉ cần đều đặn và kiên nhẫn.',
      blocks: [
        {
          t: 'p',
          text: 'Câu hỏi làm người mới đau đầu nhất: "Bây giờ mua có đúng lúc giá cao nhất (đu đỉnh) không?" Sự thật là **không ai đoán đúng đỉnh đáy một cách ổn định**, kể cả chuyên gia. May mắn là bạn không cần phải đoán.',
        },
        { t: 'h', text: 'Đầu tư định kỳ (bình quân giá)' },
        {
          t: 'p',
          text: 'Mỗi tháng bạn bỏ **một số tiền cố định** vào cùng một khoản đầu tư, bất kể giá đang cao hay thấp. Khi giá thấp, số tiền đó mua được nhiều hơn. Khi giá cao, mua được ít hơn. Kết quả là giá mua trung bình của bạn được kéo về mức hợp lý.',
        },
        {
          t: 'table',
          head: ['Tháng', 'Số tiền', 'Giá chứng chỉ quỹ', 'Số lượng mua được'],
          rows: [
            ['1', '2 triệu', '20.000 ₫', '100'],
            ['2', '2 triệu', '16.000 ₫', '125'],
            ['3', '2 triệu', '12.500 ₫', '160'],
            ['4', '2 triệu', '20.000 ₫', '100'],
            ['**Tổng**', '**8 triệu**', '', '**485**'],
          ],
        },
        {
          t: 'p',
          text: 'Giá tháng 4 quay về đúng 20.000 đồng như tháng 1. Nhưng bạn có 485 chứng chỉ quỹ trị giá **9,7 triệu**, lãi 1,7 triệu, vì đã mua được nhiều hơn khi giá giảm. Giá mua trung bình của bạn chỉ khoảng 16.500 đồng. Lưu ý: đầu tư định kỳ không bảo đảm có lãi. Nếu giá giảm rồi không hồi phục, bạn vẫn lỗ.',
        },
        { t: 'h', text: 'Vì sao cách này hiệu quả với người không chuyên?' },
        {
          t: 'list',
          items: [
            'Không cần theo dõi thị trường hay đoán thời điểm.',
            'Khớp với cách bạn có tiền: lương về hằng tháng.',
            'Biến thị trường giảm từ nỗi sợ thành **cơ hội mua rẻ**.',
            'Tự động hoá được, nên tránh được quyết định theo cảm xúc.',
          ],
        },
        { t: 'h', text: 'Tư duy dài hạn' },
        {
          t: 'p',
          text: 'Thị trường sẽ có những năm giảm 20–30%, thậm chí hơn. Điều đó không phải dấu hiệu bạn làm sai, mà là **cái giá phải trả** cho lợi nhuận cao hơn trong dài hạn. Người bán tháo lúc hoảng loạn biến một khoản lỗ tạm thời trên giấy thành khoản lỗ thật.',
        },
        {
          t: 'warn',
          text: 'Đầu tư định kỳ chỉ hợp với tài sản **đa dạng và có giá trị thật**, như quỹ ETF hoặc quỹ mở uy tín. "Bình quân giá xuống" một cổ phiếu của công ty đang lụi tàn chỉ khiến bạn lỗ nặng thêm.',
        },
      ],
      takeaways: [
        'Đầu tư một số tiền cố định hằng tháng, không cần đoán đỉnh đáy.',
        'Giá giảm giúp bạn mua được nhiều hơn với cùng số tiền.',
        'Thị trường giảm là bình thường, đừng bán tháo lúc hoảng loạn.',
      ],
      quiz: [
        {
          q: 'Đầu tư định kỳ (bình quân giá) nghĩa là gì?',
          options: [
            'Chờ giá xuống đáy rồi mua một lần',
            'Đầu tư một số tiền cố định đều đặn, bất kể giá cao hay thấp',
            'Mua thật nhiều khi giá tăng mạnh',
            'Mỗi tháng đổi sang một cổ phiếu khác',
          ],
          answer: 1,
          explain: 'Bạn đầu tư đều đặn cùng một số tiền. Giá thấp mua được nhiều, giá cao mua được ít.',
        },
        {
          q: 'Bạn đang đầu tư định kỳ vào một quỹ ETF và thị trường giảm 20%. Phản ứng hợp lý là gì?',
          options: [
            'Bán hết để cắt lỗ',
            'Dừng đầu tư, chờ thị trường lên lại rồi mới mua tiếp',
            'Tiếp tục kế hoạch: cùng số tiền giờ mua được nhiều hơn',
            'Vay thêm tiền để gỡ',
          ],
          answer: 2,
          explain: 'Với tài sản đa dạng và tầm nhìn dài hạn, giai đoạn giảm giá chính là lúc việc mua định kỳ có lợi nhất.',
        },
        {
          q: 'Phương pháp bình quân giá KHÔNG phù hợp trong trường hợp nào?',
          options: [
            'Mua quỹ ETF mô phỏng chỉ số',
            'Mua quỹ mở uy tín hằng tháng',
            'Liên tục mua thêm cổ phiếu của một công ty đang thua lỗ triền miên',
            'Đầu tư bằng tiền lương hằng tháng',
          ],
          answer: 2,
          explain: 'Một doanh nghiệp đang suy tàn có thể không bao giờ hồi phục. Bình quân giá chỉ hợp với tài sản đa dạng, có giá trị thật.',
        },
      ],
    },
  ],
}
