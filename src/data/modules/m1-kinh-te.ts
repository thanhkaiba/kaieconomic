import type { Module } from '../types'

export const m1: Module = {
  id: 'kinh-te',
  title: 'Kinh tế quanh ta',
  tagline: 'Hiểu những lực vô hình đang đẩy giá cả, lương và lãi suất mỗi ngày.',
  icon: 'globe',
  lessons: [
    {
      id: 'tien-la-gi',
      title: 'Tiền là gì và vì sao nó có giá trị?',
      minutes: 4,
      summary: 'Tờ 500 nghìn chỉ là một mảnh polymer. Thứ khiến nó có giá trị là niềm tin.',
      blocks: [
        {
          t: 'p',
          text: 'Hãy tưởng tượng bạn là thợ cắt tóc và muốn ăn phở. Nếu không có tiền, bạn phải tìm đúng một chủ quán phở **đang cần cắt tóc**. Tiền sinh ra để giải bài toán đó: mọi người cùng chấp nhận một thứ trung gian, nên ai cũng đổi được thứ mình có lấy thứ mình cần.',
        },
        { t: 'h', text: 'Ba việc mà tiền làm' },
        {
          t: 'list',
          items: [
            '**Phương tiện trao đổi** — dùng để mua bán thay vì đổi hàng lấy hàng.',
            '**Thước đo giá trị** — nhờ có giá, bạn so sánh được một ly cà phê với một giờ làm việc.',
            '**Cất giữ giá trị** — làm hôm nay, tiêu ngày mai. (Nhưng cất giữ không hoàn hảo, bài sau về lạm phát sẽ nói rõ.)',
          ],
        },
        { t: 'h', text: 'Vì sao một tờ giấy lại có giá trị?' },
        {
          t: 'p',
          text: 'Ngày xưa tiền gắn với vàng bạc. Ngày nay hầu hết các nước dùng **tiền pháp định**: nhà nước phát hành, pháp luật công nhận, và quan trọng nhất là **mọi người tin rằng người khác cũng sẽ nhận nó**. Phần lớn tiền hiện nay thậm chí không phải giấy, mà chỉ là con số trong tài khoản ngân hàng.',
        },
        {
          t: 'example',
          title: 'Ví dụ đời thường',
          text: 'Lương của bạn về tài khoản, bạn quét mã QR trả tiền cơm trưa. Không có tờ tiền nào đổi chủ cả, chỉ có hai con số thay đổi ở hai ngân hàng. Giao dịch vẫn diễn ra vì cả bạn lẫn chủ quán đều tin vào hệ thống đó.',
        },
        {
          t: 'tip',
          text: 'Tiền là **công cụ**, không phải mục đích. Điều bạn thật sự muốn là thứ tiền đổi được: sự an tâm, thời gian và lựa chọn.',
        },
      ],
      takeaways: [
        'Tiền làm 3 việc: trao đổi, đo lường và cất giữ giá trị.',
        'Giá trị của tiền đến từ niềm tin và sự bảo đảm của nhà nước, không đến từ chất liệu.',
        'Tiền chỉ là công cụ để đổi lấy thứ bạn thật sự cần.',
      ],
      quiz: [
        {
          q: 'Vì sao tờ tiền giấy ngày nay có giá trị?',
          options: [
            'Vì nó được làm từ chất liệu đắt tiền',
            'Vì pháp luật công nhận và mọi người tin rằng người khác cũng nhận nó',
            'Vì mỗi tờ tiền luôn đổi được một lượng vàng cố định',
            'Vì ngân hàng thương mại bảo đảm bằng tài sản riêng',
          ],
          answer: 1,
          explain: 'Tiền pháp định không còn gắn với vàng. Giá trị của nó đến từ pháp luật và niềm tin chung của xã hội.',
        },
        {
          q: 'Bạn so sánh giá hai chiếc điện thoại để chọn mua. Lúc đó tiền đang đóng vai trò gì?',
          options: ['Cất giữ giá trị', 'Thước đo giá trị', 'Công cụ đầu tư', 'Phương tiện vay nợ'],
          answer: 1,
          explain: 'Giá cả cho phép bạn đặt mọi thứ lên cùng một thang đo để so sánh — đó là chức năng thước đo giá trị.',
        },
        {
          q: 'Nhận định nào đúng nhất về tiền?',
          options: [
            'Có càng nhiều tiền mặt trong nhà càng an toàn',
            'Tiền là công cụ để đổi lấy thứ mình cần, không phải mục đích cuối cùng',
            'Tiền trong tài khoản ngân hàng không phải là tiền thật',
            'Tiền luôn giữ nguyên giá trị theo thời gian',
          ],
          answer: 1,
          explain: 'Tiền là công cụ. Nó cũng không giữ nguyên giá trị theo thời gian vì lạm phát.',
        },
      ],
    },
    {
      id: 'lam-phat',
      title: 'Lạm phát: kẻ móc túi thầm lặng',
      minutes: 5,
      tool: 'lam-phat',
      summary: 'Số tiền trong ví không đổi, nhưng thứ nó mua được thì ít dần mỗi năm.',
      blocks: [
        {
          t: 'p',
          text: 'Khoảng năm 2010, một bát phở bình dân giá chừng 20.000 đồng. Bây giờ nhiều nơi đã 45.000–50.000 đồng. Bát phở không ngon gấp đôi, mà là **đồng tiền mua được ít hơn**. Hiện tượng giá cả nói chung tăng dần theo thời gian gọi là **lạm phát**.',
        },
        { t: 'h', text: 'Lạm phát đo bằng gì?' },
        {
          t: 'p',
          text: 'Cơ quan thống kê theo dõi giá của một "giỏ hàng" gồm những thứ người dân hay mua: thực phẩm, điện nước, xăng, tiền nhà, học phí... Mức thay đổi giá của giỏ hàng đó là **chỉ số giá tiêu dùng (CPI)**. CPI năm nay tăng 4% nghĩa là để mua đúng giỏ hàng cũ, bạn cần nhiều hơn 4% tiền.',
        },
        { t: 'h', text: 'Vì sao bạn phải quan tâm?' },
        {
          t: 'list',
          items: [
            'Tiền để yên trong két **mất dần sức mua**. Với lạm phát 4%/năm, sau 18 năm sức mua chỉ còn khoảng một nửa.',
            'Lương tăng 3% mà lạm phát 4% thì thực chất bạn đang **bị giảm lương**.',
            'Lãi tiết kiệm 5% khi lạm phát 4% nghĩa là bạn chỉ thật sự giàu lên khoảng 1%.',
          ],
        },
        {
          t: 'example',
          title: 'Thử tính',
          text: 'Bạn cất 100 triệu trong két 10 năm, lạm phát trung bình 4%/năm. Mười năm sau bạn vẫn có đúng 100 triệu, nhưng nó chỉ mua được lượng hàng tương đương **khoảng 67,5 triệu** của hôm nay.',
        },
        {
          t: 'tip',
          text: 'Lạm phát vừa phải (vài phần trăm một năm) là bình thường trong một nền kinh tế đang phát triển. Điều nguy hiểm là lạm phát cao kéo dài, hoặc bạn không làm gì để tiền của mình theo kịp nó.',
        },
      ],
      takeaways: [
        'Lạm phát là giá cả tăng dần, khiến mỗi đồng tiền mua được ít hơn.',
        'So sánh mọi khoản tăng lương hay lãi suất với lạm phát để biết mình thật sự được bao nhiêu.',
        'Tiền để yên một chỗ không an toàn tuyệt đối: nó mất dần sức mua.',
      ],
      quiz: [
        {
          q: 'Lương bạn tăng 5% trong năm lạm phát 4%. Sức mua từ lương của bạn thay đổi thế nào?',
          options: ['Tăng khoảng 9%', 'Tăng khoảng 5%', 'Tăng khoảng 1%', 'Giảm khoảng 1%'],
          answer: 2,
          explain: 'Phần tăng thật sự xấp xỉ bằng mức tăng lương trừ đi lạm phát: 5% − 4% ≈ 1%.',
        },
        {
          q: 'CPI (chỉ số giá tiêu dùng) cho biết điều gì?',
          options: [
            'Tốc độ tăng trưởng của nền kinh tế',
            'Mức thay đổi giá của một giỏ hàng hoá, dịch vụ tiêu dùng phổ biến',
            'Lãi suất ngân hàng trung bình',
            'Giá của cổ phiếu trên sàn',
          ],
          answer: 1,
          explain: 'CPI theo dõi giá của một giỏ hàng tiêu biểu mà các gia đình thường mua, là thước đo lạm phát phổ biến nhất.',
        },
        {
          q: 'Cất 100 triệu tiền mặt trong két 10 năm thì điều gì xảy ra?',
          options: [
            'Số tiền và sức mua đều giữ nguyên',
            'Số tiền giữ nguyên nhưng sức mua giảm',
            'Số tiền tự tăng theo lạm phát',
            'Sức mua tăng vì tiền hiếm dần',
          ],
          answer: 1,
          explain: 'Con số trên tờ tiền không đổi, nhưng giá cả tăng nên số tiền đó mua được ít hàng hơn.',
        },
      ],
    },
    {
      id: 'lai-suat',
      title: 'Lãi suất: giá của tiền',
      minutes: 5,
      summary: 'Mượn tiền cũng như thuê nhà: bạn phải trả tiền thuê, và tiền thuê đó chính là lãi.',
      blocks: [
        {
          t: 'p',
          text: 'Khi bạn gửi tiết kiệm, bạn đang **cho ngân hàng mượn tiền** và nhận lãi. Khi bạn vay mua xe, bạn **thuê tiền của ngân hàng** và trả lãi. Lãi suất là cái giá của việc dùng tiền trong một khoảng thời gian, thường tính theo phần trăm mỗi năm.',
        },
        { t: 'h', text: 'Ai quyết định lãi suất?' },
        {
          t: 'p',
          text: 'Mỗi nước có một **ngân hàng trung ương** (ở Việt Nam là Ngân hàng Nhà nước). Cơ quan này điều chỉnh các mức lãi suất điều hành, từ đó ảnh hưởng tới lãi suất mà các ngân hàng thương mại áp dụng cho bạn.',
        },
        {
          t: 'table',
          head: ['Khi lãi suất', 'Người đi vay', 'Người gửi tiết kiệm', 'Nền kinh tế'],
          rows: [
            ['Tăng', 'Trả lãi nhiều hơn, ngại vay', 'Nhận lãi nhiều hơn', 'Chi tiêu chậm lại, lạm phát hạ nhiệt'],
            ['Giảm', 'Vay rẻ hơn, dễ mua nhà xe', 'Nhận lãi ít đi', 'Chi tiêu và đầu tư sôi động hơn'],
          ],
        },
        { t: 'h', text: 'Lãi suất danh nghĩa và lãi suất thực' },
        {
          t: 'p',
          text: 'Con số ghi trên sổ tiết kiệm là **lãi suất danh nghĩa**. Trừ đi lạm phát, bạn được **lãi suất thực** — mức mà sức mua của bạn thật sự tăng lên.',
        },
        {
          t: 'example',
          title: 'Ví dụ',
          text: 'Gửi 100 triệu, lãi 6%/năm, sau một năm bạn có 106 triệu. Nếu lạm phát năm đó là 4% thì lãi suất thực chỉ khoảng 2%. Còn nếu lạm phát lên 7%, bạn có nhiều tiền hơn nhưng **nghèo đi** về sức mua.',
        },
        {
          t: 'warn',
          text: 'Khi vay, hãy hỏi rõ lãi được tính trên **dư nợ giảm dần** hay trên **dư nợ ban đầu** (lãi phẳng). Cùng một con số quảng cáo, lãi phẳng đắt gần gấp đôi. Bài "Nợ tốt, nợ xấu" sẽ giải thích kỹ.',
        },
      ],
      takeaways: [
        'Lãi suất là giá thuê tiền: người gửi được nhận, người vay phải trả.',
        'Ngân hàng trung ương tăng lãi suất để kìm lạm phát, giảm lãi suất để kích thích kinh tế.',
        'Lãi suất thực ≈ lãi suất danh nghĩa − lạm phát.',
      ],
      quiz: [
        {
          q: 'Gửi tiết kiệm lãi 5%/năm trong khi lạm phát 6%/năm. Điều gì đúng?',
          options: [
            'Bạn lãi thật 11%',
            'Bạn lãi thật 5%',
            'Sức mua của bạn giảm nhẹ dù số tiền tăng',
            'Số tiền của bạn giảm đi',
          ],
          answer: 2,
          explain: 'Lãi suất thực ≈ 5% − 6% = −1%. Số tiền tăng nhưng mua được ít hàng hơn trước.',
        },
        {
          q: 'Khi ngân hàng trung ương tăng lãi suất, điều gì thường xảy ra?',
          options: [
            'Người dân vay nhiều hơn để tiêu dùng',
            'Vay mượn đắt hơn, chi tiêu chậm lại, lạm phát có xu hướng hạ nhiệt',
            'Giá cả lập tức tăng mạnh',
            'Lãi tiết kiệm giảm',
          ],
          answer: 1,
          explain: 'Lãi suất cao làm việc vay tiền tốn kém hơn nên người dân và doanh nghiệp chi tiêu, đầu tư thận trọng hơn.',
        },
        {
          q: 'Khi bạn gửi tiết kiệm, về bản chất bạn đang làm gì?',
          options: [
            'Mua cổ phần của ngân hàng',
            'Cho ngân hàng mượn tiền và nhận lãi',
            'Đóng phí giữ tiền cho ngân hàng',
            'Đầu tư vào trái phiếu chính phủ',
          ],
          answer: 1,
          explain: 'Tiền gửi là khoản bạn cho ngân hàng vay. Ngân hàng trả lãi cho bạn rồi cho người khác vay lại với lãi cao hơn.',
        },
      ],
    },
    {
      id: 'cung-cau',
      title: 'Cung, cầu và giá cả',
      minutes: 4,
      summary: 'Vì sao vé máy bay Tết đắt gấp ba, còn dưa hấu được mùa thì rẻ như cho?',
      blocks: [
        {
          t: 'p',
          text: 'Giá của hầu hết mọi thứ được quyết định bởi cuộc giằng co giữa hai phía: **cầu** (bao nhiêu người muốn mua, sẵn sàng trả bao nhiêu) và **cung** (có bao nhiêu hàng để bán).',
        },
        {
          t: 'list',
          items: [
            '**Cầu tăng, cung không đổi** → giá tăng. Vé máy bay dịp Tết: số ghế có hạn, người muốn về quê tăng vọt.',
            '**Cung tăng, cầu không đổi** → giá giảm. Nông sản được mùa: hàng nhiều, người mua vẫn vậy.',
            '**Cung giảm đột ngột** → giá tăng. Năm 2019, dịch tả lợn châu Phi làm đàn lợn giảm mạnh; từ cuối 2019 sang 2020 giá thịt lợn tăng vọt.',
          ],
        },
        { t: 'h', text: 'Quy luật này có ở khắp nơi' },
        {
          t: 'p',
          text: 'Không chỉ rau thịt. **Lương** là giá của sức lao động: nghề ít người làm được mà nhiều công ty cần thì lương cao. **Lãi suất** là giá của tiền. **Giá cổ phiếu, giá đất, giá vàng** cũng lên xuống vì số người muốn mua và muốn bán thay đổi.',
        },
        {
          t: 'example',
          title: 'Áp dụng cho chính bạn',
          text: 'Muốn thu nhập cao hơn, hãy nhìn bản thân như một "mặt hàng" trên thị trường lao động: kỹ năng của bạn có **hiếm** không, và có **nhiều người cần** không? Học thêm một kỹ năng khan hiếm là cách tăng "giá" bền vững nhất.',
        },
        {
          t: 'warn',
          text: 'Khi thấy một tài sản tăng giá rất nhanh chỉ vì "ai cũng đang mua", hãy cẩn thận. Cầu do đám đông tạo ra có thể biến mất nhanh đúng như lúc nó xuất hiện.',
        },
      ],
      takeaways: [
        'Giá tăng khi nhiều người muốn mua hơn lượng hàng có sẵn, và giảm khi ngược lại.',
        'Lương, lãi suất, giá cổ phiếu, giá đất đều tuân theo cung cầu.',
        'Kỹ năng hiếm và được cần là thứ giúp thu nhập của bạn tăng.',
      ],
      quiz: [
        {
          q: 'Năm nay vải thiều được mùa lớn, lượng người mua không đổi. Giá vải nhiều khả năng sẽ:',
          options: ['Tăng', 'Giảm', 'Không đổi', 'Tăng rồi giữ nguyên'],
          answer: 1,
          explain: 'Cung tăng trong khi cầu không đổi thì người bán phải hạ giá để bán hết hàng.',
        },
        {
          q: 'Vì sao vé máy bay dịp Tết thường đắt hơn ngày thường?',
          options: [
            'Chi phí bay dịp Tết cao gấp nhiều lần',
            'Nhu cầu tăng vọt trong khi số ghế có hạn',
            'Nhà nước quy định giá vé Tết cao hơn',
            'Máy bay tiêu tốn nhiên liệu hơn vào mùa lạnh',
          ],
          answer: 1,
          explain: 'Số chuyến và số ghế tăng được rất ít, còn người muốn đi tăng mạnh: cầu vượt cung nên giá lên.',
        },
        {
          q: 'Theo quy luật cung cầu, cách bền vững nhất để tăng thu nhập là gì?',
          options: [
            'Làm công việc mà ai cũng làm được',
            'Có kỹ năng ít người có nhưng nhiều nơi cần',
            'Đổi việc thật thường xuyên',
            'Chờ lạm phát kéo lương lên',
          ],
          answer: 1,
          explain: 'Kỹ năng khan hiếm (cung thấp) và được nhiều doanh nghiệp tìm kiếm (cầu cao) sẽ có "giá" cao trên thị trường lao động.',
        },
      ],
    },
    {
      id: 'chu-ky-kinh-te',
      title: 'GDP và chu kỳ kinh tế',
      minutes: 5,
      summary: 'Nền kinh tế không đi lên theo đường thẳng. Nó thở: có lúc hít vào, có lúc thở ra.',
      blocks: [
        {
          t: 'p',
          text: '**GDP** (tổng sản phẩm quốc nội) là tổng giá trị hàng hoá và dịch vụ một nước làm ra trong một năm. Có thể hình dung GDP là "tổng thu nhập" mà cả đất nước làm ra trong năm. GDP tăng 6% nghĩa là năm nay cả nước làm ra nhiều hơn năm ngoái 6%.',
        },
        { t: 'h', text: 'Bốn mùa của nền kinh tế' },
        {
          t: 'list',
          items: [
            '**Phục hồi và tăng trưởng** — doanh nghiệp mở rộng, tuyển người, lương tăng, ai cũng lạc quan.',
            '**Đỉnh** — kinh tế nóng, giá cả và lãi suất bắt đầu tăng, tài sản đắt đỏ.',
            '**Suy thoái** — chi tiêu chậm lại, doanh nghiệp cắt giảm, thất nghiệp tăng, giá tài sản giảm.',
            '**Đáy** — bi quan bao trùm, nhưng cũng là lúc nền tảng cho chu kỳ mới hình thành.',
          ],
        },
        {
          t: 'p',
          text: 'Không ai đoán chính xác được khi nào chu kỳ đổi chiều, kể cả chuyên gia. Điều chắc chắn duy nhất là **mùa nào rồi cũng qua**. Sau mỗi lần suy thoái trong lịch sử, kinh tế thế giới đều phục hồi và đi lên cao hơn trước.',
        },
        { t: 'h', text: 'Chuyện này liên quan gì đến ví của bạn?' },
        {
          t: 'list',
          items: [
            'Lúc kinh tế tốt, dễ xin việc và tăng lương. Đây là lúc nên **tích luỹ**, không phải lúc vay thêm để tiêu.',
            'Lúc suy thoái, việc làm bấp bênh. Người có **quỹ khẩn cấp** ngủ ngon hơn hẳn.',
            'Giá cổ phiếu, nhà đất thường giảm sâu khi suy thoái. Người có tiền nhàn rỗi và tầm nhìn dài hạn có cơ hội mua được giá tốt hơn.',
          ],
        },
        {
          t: 'tip',
          text: 'Bạn không điều khiển được chu kỳ kinh tế, nhưng điều khiển được việc mình **chuẩn bị** cho nó: có quỹ dự phòng, không vay quá sức và không dồn tiền vào một chỗ.',
        },
      ],
      takeaways: [
        'GDP đo tổng giá trị hàng hoá, dịch vụ một nước tạo ra.',
        'Kinh tế vận động theo chu kỳ: tăng trưởng, đỉnh, suy thoái, đáy rồi lặp lại.',
        'Không đoán được chu kỳ, nhưng chuẩn bị được: quỹ khẩn cấp, ít nợ, đa dạng hoá.',
      ],
      quiz: [
        {
          q: 'GDP của một nước đo lường điều gì?',
          options: [
            'Tổng số tiền đang lưu thông',
            'Tổng giá trị hàng hoá và dịch vụ làm ra trong một khoảng thời gian',
            'Tổng số nợ của chính phủ',
            'Mức tăng giá hàng tiêu dùng',
          ],
          answer: 1,
          explain: 'GDP là tổng giá trị sản phẩm và dịch vụ cuối cùng được tạo ra trong nước, thường tính theo quý hoặc năm.',
        },
        {
          q: 'Trong giai đoạn suy thoái, điều gì thường xảy ra?',
          options: [
            'Doanh nghiệp tuyển dụng ồ ạt',
            'Thất nghiệp tăng, chi tiêu giảm, giá tài sản giảm',
            'Lương tăng nhanh',
            'Giá cổ phiếu luôn tăng',
          ],
          answer: 1,
          explain: 'Suy thoái là lúc hoạt động kinh tế co lại: doanh nghiệp cắt giảm, người dân thắt chặt chi tiêu.',
        },
        {
          q: 'Cách chuẩn bị hợp lý nhất cho những biến động của chu kỳ kinh tế là gì?',
          options: [
            'Cố đoán chính xác thời điểm suy thoái',
            'Vay thật nhiều khi kinh tế đang tốt',
            'Duy trì quỹ khẩn cấp, không vay quá sức, đa dạng hoá tài sản',
            'Rút hết tiền về cất ở nhà',
          ],
          answer: 2,
          explain: 'Không ai đoán đúng chu kỳ một cách ổn định. Thứ bạn kiểm soát được là sức chịu đựng tài chính của chính mình.',
        },
      ],
    },
    {
      id: 'ty-gia',
      title: 'Tỷ giá: vì sao đô la lên thì xăng cũng lên?',
      minutes: 4,
      summary: 'Bạn không buôn ngoại tệ, nhưng tỷ giá vẫn lặng lẽ chạm vào hoá đơn của bạn.',
      blocks: [
        {
          t: 'p',
          text: '**Tỷ giá** là giá của một đồng tiền tính bằng đồng tiền khác. Ví dụ 1 đô la Mỹ đổi được khoảng hai mươi mấy nghìn đồng. Khi cần nhiều đồng hơn để đổi 1 đô la, ta nói **đô la lên giá** hay **tiền đồng mất giá** so với đô la.',
        },
        { t: 'h', text: 'Tỷ giá ảnh hưởng tới ai?' },
        {
          t: 'table',
          head: ['Khi đô la lên giá', 'Tác động'],
          rows: [
            ['Hàng nhập khẩu', 'Đắt hơn: xăng dầu, điện thoại, linh kiện, thuốc men'],
            ['Doanh nghiệp xuất khẩu', 'Có lợi: bán hàng thu đô la, đổi được nhiều đồng hơn'],
            ['Gia đình nhận kiều hối', 'Có lợi: cùng số đô la đổi ra nhiều tiền đồng hơn'],
            ['Người vay bằng ngoại tệ', 'Thiệt: cần nhiều tiền đồng hơn để trả nợ'],
            ['Du học, du lịch nước ngoài', 'Tốn kém hơn'],
          ],
        },
        {
          t: 'example',
          title: 'Từ tỷ giá đến bữa cơm',
          text: 'Việt Nam phải nhập một phần xăng dầu thành phẩm và phần lớn dầu thô cho nhà máy lọc dầu, đều trả bằng đô la. Đô la lên giá → xăng dầu đắt hơn → cước vận chuyển tăng → giá rau, thịt chở từ quê lên thành phố tăng theo. Bạn không cầm tờ đô la nào nhưng vẫn trả thêm tiền.',
        },
        { t: 'h', text: 'Có nên tích trữ đô la?' },
        {
          t: 'p',
          text: 'Với người không chuyên, ngoại tệ không phải là kênh làm giàu: nó không sinh ra lợi nhuận như một doanh nghiệp, và biến động rất khó đoán. Hiểu tỷ giá chủ yếu để bạn **không bất ngờ** khi giá cả thay đổi, và để cân nhắc khi có kế hoạch liên quan đến nước ngoài.',
        },
      ],
      takeaways: [
        'Tỷ giá là giá của đồng tiền này tính bằng đồng tiền khác.',
        'Đô la lên giá làm hàng nhập khẩu đắt hơn, kéo theo nhiều mặt hàng khác.',
        'Hiểu tỷ giá để lường trước biến động giá cả, không phải để đầu cơ.',
      ],
      quiz: [
        {
          q: 'Khi đô la Mỹ lên giá so với tiền đồng, mặt hàng nào dễ tăng giá nhất?',
          options: ['Rau trồng tại địa phương', 'Xăng dầu nhập khẩu', 'Dịch vụ cắt tóc', 'Tiền thuê nhà'],
          answer: 1,
          explain: 'Hàng nhập khẩu được thanh toán bằng đô la nên chịu tác động trực tiếp khi đô la lên giá.',
        },
        {
          q: 'Ai được lợi khi đô la lên giá so với tiền đồng?',
          options: [
            'Người sắp đi du học',
            'Doanh nghiệp nhập khẩu máy móc',
            'Gia đình nhận kiều hối từ người thân ở nước ngoài',
            'Người đang vay nợ bằng đô la',
          ],
          answer: 2,
          explain: 'Cùng một số đô la gửi về sẽ đổi được nhiều tiền đồng hơn.',
        },
        {
          q: 'Với người không chuyên, hiểu về tỷ giá hữu ích nhất ở điểm nào?',
          options: [
            'Để mua bán ngoại tệ kiếm lời hằng ngày',
            'Để lường trước biến động giá cả và các kế hoạch liên quan đến nước ngoài',
            'Để đoán chính xác giá vàng',
            'Để không cần gửi tiết kiệm nữa',
          ],
          answer: 1,
          explain: 'Biến động tỷ giá rất khó đoán. Lợi ích thực tế là hiểu vì sao giá cả đổi thay và chuẩn bị cho các khoản chi bằng ngoại tệ.',
        },
      ],
    },
  ],
}
