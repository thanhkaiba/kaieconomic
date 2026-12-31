import type { Module } from '../types'

export const m3: Module = {
  id: 'quan-ly-tien',
  title: 'Quản lý tiền',
  tagline: 'Những thói quen đơn giản giúp bạn luôn có tiền khi cần.',
  icon: 'wallet',
  lessons: [
    {
      id: 'ngan-sach',
      title: 'Lập ngân sách với quy tắc 50/30/20',
      minutes: 5,
      tool: 'ngan-sach',
      summary: 'Ngân sách không phải để cấm bạn tiêu tiền. Nó là kế hoạch để bạn tiêu mà không áy náy.',
      blocks: [
        {
          t: 'p',
          text: 'Nhiều người nghe "ngân sách" là nghĩ đến kham khổ. Thật ra ngân sách chỉ là việc **quyết định trước** tiền sẽ đi đâu, thay vì cuối tháng ngồi tự hỏi nó đã đi đâu.',
        },
        { t: 'h', text: 'Quy tắc 50/30/20' },
        {
          t: 'p',
          text: 'Đây là cách chia đơn giản nhất cho người mới. Lấy thu nhập sau thuế chia làm ba phần:',
        },
        {
          t: 'list',
          items: [
            '**50% cho nhu cầu thiết yếu** — tiền nhà, ăn uống, điện nước, đi lại, học phí của con, trả nợ tối thiểu. Những khoản không thể không trả.',
            '**30% cho mong muốn** — ăn ngoài, du lịch, mua sắm, giải trí. Những thứ làm cuộc sống vui hơn.',
            '**20% cho tương lai** — tiết kiệm, đầu tư, trả nợ nhanh hơn mức tối thiểu.',
          ],
        },
        {
          t: 'example',
          title: 'Thu nhập 20 triệu/tháng',
          text: 'Thiết yếu tối đa **10 triệu**, mong muốn **6 triệu**, tương lai tối thiểu **4 triệu**. Nếu tiền nhà và ăn uống đã hết 13 triệu, bạn biết ngay phải cân lại: giảm phần mong muốn, tìm chỗ ở hợp lý hơn, hoặc tăng thu nhập.',
        },
        { t: 'h', text: 'Phương pháp 6 chiếc lọ' },
        {
          t: 'p',
          text: 'Một cách chia khác chi tiết hơn: thiết yếu 55%, hưởng thụ 10%, giáo dục 10%, tiết kiệm dài hạn 10%, tự do tài chính (đầu tư) 10%, cho đi 5%. Bản chất vẫn vậy: **mỗi đồng tiền có một nhiệm vụ**.',
        },
        {
          t: 'tip',
          text: 'Con số 50/30/20 là điểm khởi đầu, không phải luật. Ở thành phố lớn, tiền nhà có thể khiến phần thiết yếu lên 60%. Hãy điều chỉnh, nhưng **cố giữ phần cho tương lai ít nhất 10–20%**.',
        },
        {
          t: 'warn',
          text: 'Ngân sách quá khắt khe sẽ thất bại như chế độ ăn kiêng quá khắc nghiệt. Luôn để một khoản cho niềm vui, bạn mới duy trì được lâu.',
        },
      ],
      takeaways: [
        'Ngân sách là quyết định trước tiền sẽ đi đâu.',
        '50% thiết yếu, 30% mong muốn, 20% tiết kiệm và đầu tư.',
        'Điều chỉnh tỷ lệ cho hợp hoàn cảnh, nhưng luôn giữ phần cho tương lai.',
      ],
      quiz: [
        {
          q: 'Theo quy tắc 50/30/20, với thu nhập 30 triệu/tháng, bạn nên để dành cho tiết kiệm và đầu tư ít nhất bao nhiêu?',
          options: ['3 triệu', '6 triệu', '9 triệu', '15 triệu'],
          answer: 1,
          explain: '20% của 30 triệu là 6 triệu.',
        },
        {
          q: 'Khoản nào thuộc nhóm "mong muốn" chứ không phải "thiết yếu"?',
          options: ['Tiền thuê nhà', 'Tiền điện nước', 'Chuyến du lịch hè', 'Học phí của con'],
          answer: 2,
          explain: 'Du lịch làm cuộc sống vui hơn nhưng không bắt buộc. Ba khoản còn lại là nhu cầu thiết yếu.',
        },
        {
          q: 'Mục đích chính của việc lập ngân sách là gì?',
          options: [
            'Cắt bỏ mọi khoản giải trí',
            'Quyết định trước tiền sẽ đi đâu để chủ động với chi tiêu',
            'Ghi lại chi tiêu để khoe với bạn bè',
            'Tiết kiệm bằng mọi giá',
          ],
          answer: 1,
          explain: 'Ngân sách là bản kế hoạch chi tiêu. Nó giúp bạn tiêu tiền có chủ đích, kể cả cho niềm vui.',
        },
      ],
    },
    {
      id: 'tra-cho-minh-truoc',
      title: 'Trả cho mình trước',
      minutes: 4,
      summary: 'Đừng tiết kiệm phần còn lại sau khi tiêu. Hãy tiêu phần còn lại sau khi tiết kiệm.',
      blocks: [
        {
          t: 'p',
          text: 'Hầu hết mọi người làm theo thứ tự: nhận lương → tiêu → cuối tháng còn bao nhiêu thì để dành. Kết quả quen thuộc: cuối tháng **chẳng còn gì**.',
        },
        {
          t: 'p',
          text: 'Người quản lý tiền tốt đảo ngược lại: nhận lương → **chuyển ngay khoản tiết kiệm đi** → tiêu phần còn lại. Đó là nguyên tắc "trả cho mình trước". Bạn coi tiết kiệm như một hoá đơn bắt buộc, và người được trả là chính bạn trong tương lai.',
        },
        { t: 'h', text: 'Tự động hoá: đừng trông vào ý chí' },
        {
          t: 'list',
          items: [
            'Mở một **tài khoản riêng** cho tiết kiệm, tách khỏi tài khoản tiêu hằng ngày.',
            'Đặt lệnh **chuyển tiền tự động** vào đúng ngày nhận lương.',
            'Nếu đầu tư định kỳ, đặt lịch mua tự động hằng tháng.',
            'Tiền không nằm trong tài khoản tiêu dùng thì bạn sẽ không tiêu nó. Đơn giản vậy thôi.',
          ],
        },
        {
          t: 'example',
          title: 'Bắt đầu nhỏ',
          text: 'Chưa thể để ra 20%? Hãy bắt đầu với 5%. Lương 12 triệu thì chuyển 600 nghìn ngay ngày nhận lương. Mỗi lần được tăng lương, tăng tỷ lệ thêm 1–2%. Sau vài năm bạn đạt mức 15–20% mà gần như không thấy bị thiếu.',
        },
        {
          t: 'tip',
          text: 'Thói quen quan trọng hơn con số. Một người để dành 500 nghìn đều đặn 12 tháng liền đã xây được thứ quý hơn 6 triệu: **khả năng tự kiểm soát tiền của mình**.',
        },
      ],
      takeaways: [
        'Thu nhập − Tiết kiệm = Chi tiêu, không phải ngược lại.',
        'Tự động chuyển tiền ngay ngày nhận lương để không phụ thuộc vào ý chí.',
        'Bắt đầu từ tỷ lệ nhỏ và tăng dần mỗi lần tăng lương.',
      ],
      quiz: [
        {
          q: '"Trả cho mình trước" nghĩa là gì?',
          options: [
            'Mua thứ mình thích ngay khi có lương',
            'Trích tiết kiệm ngay khi nhận thu nhập, rồi mới chi tiêu',
            'Trả hết nợ trước khi tiết kiệm',
            'Tự thưởng cho mình mỗi tháng',
          ],
          answer: 1,
          explain: 'Bạn ưu tiên khoản dành cho tương lai của chính mình trước mọi khoản chi khác.',
        },
        {
          q: 'Vì sao nên đặt lệnh chuyển tiền tiết kiệm tự động?',
          options: [
            'Vì ngân hàng trả lãi cao hơn',
            'Vì không phải dựa vào ý chí và trí nhớ mỗi tháng',
            'Vì đó là quy định bắt buộc',
            'Vì chuyển tự động được miễn thuế',
          ],
          answer: 1,
          explain: 'Ý chí là thứ dễ cạn. Tự động hoá biến quyết định đúng thành mặc định.',
        },
        {
          q: 'Bạn chỉ để dành được 5% thu nhập. Nên làm gì?',
          options: [
            'Chờ khi nào để được 20% mới bắt đầu',
            'Bắt đầu ngay với 5% và tăng dần mỗi lần tăng lương',
            'Bỏ qua vì số tiền quá nhỏ',
            'Vay thêm cho đủ 20%',
          ],
          answer: 1,
          explain: 'Thói quen quan trọng hơn con số ban đầu. Bắt đầu nhỏ rồi tăng dần là cách bền vững nhất.',
        },
      ],
    },
    {
      id: 'quy-khan-cap',
      title: 'Quỹ khẩn cấp: tấm đệm cho những ngày mưa',
      minutes: 4,
      tool: 'quy-khan-cap',
      summary: 'Chuyện xấu không báo trước. Quỹ khẩn cấp biến một biến cố thành một phiền toái nhỏ.',
      blocks: [
        {
          t: 'p',
          text: 'Mất việc, ốm đau, xe hỏng, người thân cần giúp. Những chuyện này **chắc chắn sẽ xảy ra** vào một lúc nào đó, chỉ là không biết khi nào. Không có tiền dự phòng, bạn buộc phải vay nóng, quẹt thẻ tín dụng hoặc bán tháo khoản đầu tư đúng lúc giá đang xấu.',
        },
        { t: 'h', text: 'Cần bao nhiêu?' },
        {
          t: 'p',
          text: 'Mức thường được khuyên là **3 đến 6 tháng chi tiêu thiết yếu** (không phải 3–6 tháng lương).',
        },
        {
          t: 'list',
          items: [
            '**3 tháng** — nếu công việc ổn định, chưa có người phụ thuộc, hai vợ chồng cùng đi làm.',
            '**6 tháng** — nếu là trụ cột gia đình, có con nhỏ hoặc cha mẹ già.',
            '**9–12 tháng** — nếu làm tự do, kinh doanh, thu nhập thất thường.',
          ],
        },
        {
          t: 'example',
          title: 'Tính nhanh',
          text: 'Chi tiêu thiết yếu của gia đình bạn là 15 triệu/tháng, bạn là trụ cột → mục tiêu 6 tháng = **90 triệu**. Mỗi tháng để dành 5 triệu thì cần 18 tháng. Nghe thì lâu, nhưng ngay khi có 15–20 triệu đầu tiên bạn đã thấy an tâm hơn hẳn.',
        },
        { t: 'h', text: 'Để quỹ ở đâu?' },
        {
          t: 'p',
          text: 'Ba tiêu chí: **an toàn, rút ra nhanh, không mất giá**. Phù hợp nhất là tài khoản tiết kiệm có thể rút linh hoạt, hoặc chia thành vài sổ tiết kiệm kỳ hạn ngắn. Quỹ khẩn cấp **không phải để sinh lời**, đừng mang đi mua cổ phiếu hay cho vay.',
        },
        {
          t: 'warn',
          text: 'Giảm giá 50%, chuyến du lịch giá rẻ hay cơ hội đầu tư "ngàn năm có một" **không phải** là trường hợp khẩn cấp.',
        },
      ],
      takeaways: [
        'Mục tiêu: 3–6 tháng chi tiêu thiết yếu, nhiều hơn nếu thu nhập bấp bênh.',
        'Để ở nơi an toàn và rút được ngay, không dùng để đầu tư.',
        'Xây quỹ này trước khi bắt đầu đầu tư.',
      ],
      quiz: [
        {
          q: 'Chi tiêu thiết yếu của bạn là 10 triệu/tháng, công việc ổn định, chưa có người phụ thuộc. Quỹ khẩn cấp tối thiểu nên là:',
          options: ['10 triệu', '30 triệu', '120 triệu', '300 triệu'],
          answer: 1,
          explain: 'Mức tối thiểu là 3 tháng chi tiêu thiết yếu: 3 × 10 = 30 triệu.',
        },
        {
          q: 'Nơi nào phù hợp nhất để giữ quỹ khẩn cấp?',
          options: [
            'Cổ phiếu tăng trưởng',
            'Tài khoản tiết kiệm rút được nhanh',
            'Một mảnh đất ở quê',
            'Cho bạn bè vay lấy lãi',
          ],
          answer: 1,
          explain: 'Quỹ khẩn cấp cần an toàn và lấy ra được ngay. Cổ phiếu có thể đang giảm giá, đất không bán nhanh được.',
        },
        {
          q: 'Trường hợp nào nên dùng quỹ khẩn cấp?',
          options: [
            'Điện thoại mới ra mắt đang giảm giá',
            'Bạn bè rủ đi du lịch giá rẻ',
            'Bạn bị mất việc và cần trang trải vài tháng',
            'Có cổ phiếu được dự báo sắp tăng mạnh',
          ],
          answer: 2,
          explain: 'Quỹ khẩn cấp dành cho biến cố thật sự: mất thu nhập, ốm đau, sửa chữa cấp thiết.',
        },
      ],
    },
    {
      id: 'no-tot-no-xau',
      title: 'Nợ tốt, nợ xấu và cách thoát nợ',
      minutes: 6,
      tool: 'khoan-vay',
      summary: 'Nợ là công cụ. Dùng đúng thì giúp bạn đi nhanh hơn, dùng sai thì kéo bạn xuống.',
      blocks: [
        {
          t: 'p',
          text: 'Vay tiền không phải lúc nào cũng xấu. Câu hỏi cần đặt ra là: **khoản vay này giúp mình có thêm tiền hay chỉ làm mình mất thêm tiền?**',
        },
        {
          t: 'table',
          head: ['', 'Nợ tốt', 'Nợ xấu'],
          rows: [
            ['Mục đích', 'Mua thứ tăng giá trị hoặc tạo thu nhập', 'Mua thứ mất giá, tiêu dùng trước mắt'],
            ['Ví dụ', 'Vay học nghề, vay mua nhà vừa sức, vay vốn kinh doanh có tính toán', 'Trả góp điện thoại, nợ thẻ tín dụng, vay tiêu dùng'],
            ['Lãi suất', 'Thường thấp đến vừa', 'Thường cao đến rất cao'],
          ],
        },
        {
          t: 'p',
          text: 'Kể cả nợ tốt cũng thành xấu nếu **vượt quá sức trả**. Một mốc tham khảo an toàn: tổng tiền trả nợ mỗi tháng **không nên quá 35–40% thu nhập**.',
        },
        { t: 'h', text: 'Ba cái bẫy lãi suất cần biết' },
        {
          t: 'list',
          items: [
            '**Lãi phẳng** — lãi tính trên số tiền vay ban đầu suốt cả kỳ hạn, dù bạn đã trả bớt gốc. Quảng cáo "chỉ 1%/tháng" nghe rẻ, nhưng quy ra lãi thực tế là khoảng 21–22%/năm.',
            '**Thẻ tín dụng** — trả đủ và đúng hạn thì miễn lãi. Nhưng nếu chỉ trả mức tối thiểu hoặc trả thiếu, bạn thường mất luôn ưu đãi miễn lãi: lãi được tính trên các giao dịch kể từ ngày quẹt thẻ, ở mức khoảng 20–40%/năm tuỳ ngân hàng. Rút tiền mặt bằng thẻ bị tính phí và lãi ngay.',
            '**"Trả góp 0%"** — có thể kèm phí hồ sơ, phí bảo hiểm khoản vay, hoặc giá bán đã bị đẩy lên. Hãy so tổng số tiền phải trả với giá mua thẳng.',
          ],
        },
        { t: 'h', text: 'Hai cách trả nợ' },
        {
          t: 'list',
          items: [
            '**Tuyết lở** — trả tối thiểu cho mọi khoản, dồn tiền dư vào khoản **lãi suất cao nhất**. Tiết kiệm tiền lãi nhiều nhất.',
            '**Quả cầu tuyết** — dồn tiền dư vào khoản **nhỏ nhất** để xoá sổ nhanh. Tốn lãi hơn một chút nhưng tạo động lực mạnh.',
          ],
        },
        {
          t: 'tip',
          text: 'Trả một khoản nợ lãi 25%/năm cũng giống như kiếm được khoản đầu tư **lãi chắc chắn 25%/năm**, không rủi ro. Vì vậy hãy trả hết nợ lãi cao trước khi nghĩ đến đầu tư.',
        },
        {
          t: 'warn',
          text: 'Tuyệt đối tránh tín dụng đen và các ứng dụng cho vay không rõ nguồn gốc. Lãi suất thực có thể lên đến hàng trăm phần trăm một năm, kèm theo đòi nợ kiểu khủng bố.',
        },
      ],
      takeaways: [
        'Nợ tốt giúp tạo thu nhập hoặc tài sản, nợ xấu tài trợ cho tiêu dùng.',
        'Tổng tiền trả nợ hằng tháng không nên quá 35–40% thu nhập.',
        'Luôn hỏi lãi tính trên dư nợ giảm dần hay dư nợ ban đầu, và trả nợ lãi cao trước.',
      ],
      quiz: [
        {
          q: 'Khoản vay nào có khả năng là "nợ tốt" nhất?',
          options: [
            'Vay trả góp để đổi điện thoại mới',
            'Vay để học một nghề giúp tăng thu nhập',
            'Quẹt thẻ tín dụng đi du lịch',
            'Vay ứng dụng để mua sắm',
          ],
          answer: 1,
          explain: 'Khoản vay giúp tăng khả năng kiếm tiền trong tương lai là nợ tốt, miễn là trong khả năng trả.',
        },
        {
          q: 'Một khoản vay quảng cáo "lãi phẳng 1%/tháng". Lãi suất thực tế tính theo dư nợ giảm dần vào khoảng:',
          options: ['1%/năm', '12%/năm', 'Khoảng 21–22%/năm', '6%/năm'],
          answer: 2,
          explain: 'Lãi phẳng tính trên toàn bộ số tiền vay ban đầu dù bạn đã trả dần gốc, nên lãi thực tế gần gấp đôi con số 12%/năm.',
        },
        {
          q: 'Phương pháp "tuyết lở" ưu tiên trả khoản nợ nào trước?',
          options: [
            'Khoản có số dư nhỏ nhất',
            'Khoản có lãi suất cao nhất',
            'Khoản vay lâu nhất',
            'Khoản vay của người thân',
          ],
          answer: 1,
          explain: 'Dồn tiền vào khoản lãi suất cao nhất giúp giảm tổng tiền lãi phải trả nhiều nhất.',
        },
      ],
    },
    {
      id: 'bao-hiem',
      title: 'Bảo hiểm: tấm khiên tài chính',
      minutes: 5,
      summary: 'Bạn mất nhiều năm để tích luỹ. Một biến cố lớn có thể xoá sạch trong vài tuần nếu không có tấm khiên.',
      blocks: [
        {
          t: 'p',
          text: 'Bảo hiểm hoạt động theo nguyên tắc **góp gió thành bão**: nhiều người cùng đóng một khoản nhỏ, ai gặp rủi ro lớn thì được chi trả. Bạn chấp nhận một chi phí nhỏ và chắc chắn để tránh một tổn thất lớn và bất ngờ.',
        },
        { t: 'h', text: 'Thứ tự ưu tiên cho người không chuyên' },
        {
          t: 'list',
          items: [
            '**Bảo hiểm y tế nhà nước** — nền tảng, chi phí thấp, ai cũng nên có.',
            '**Bảo hiểm xã hội** — nếu đi làm theo hợp đồng thì đã được đóng. Đây là nguồn lương hưu, chế độ thai sản, ốm đau.',
            '**Bảo hiểm sức khoẻ bổ sung** — chi trả viện phí ở mức cao hơn, hữu ích khi nằm viện hoặc phẫu thuật.',
            '**Bảo hiểm nhân thọ** — cần thiết nếu bạn là **trụ cột** và có người phụ thuộc vào thu nhập của bạn (con nhỏ, cha mẹ già, khoản vay mua nhà).',
          ],
        },
        { t: 'h', text: 'Nên bảo hiểm cho cái gì?' },
        {
          t: 'p',
          text: 'Hãy bảo hiểm cho những rủi ro **hiếm khi xảy ra nhưng thiệt hại rất lớn**: bệnh hiểm nghèo, tai nạn nặng, người trụ cột qua đời. Những rủi ro nhỏ và thường gặp (vỡ màn hình điện thoại) thì quỹ khẩn cấp lo được, không cần mua bảo hiểm.',
        },
        {
          t: 'example',
          title: 'Hai lớp bảo vệ',
          text: 'Xe hỏng tốn 3 triệu → **quỹ khẩn cấp** lo. Một ca phẫu thuật lớn tốn 300 triệu → **bảo hiểm** lo. Thiếu lớp thứ hai, bạn phải bán tài sản hoặc vay nợ, và mất nhiều năm để gượng dậy.',
        },
        {
          t: 'warn',
          text: 'Bảo hiểm là để **bảo vệ**, không phải để làm giàu. Với hợp đồng nhân thọ dài hạn, hãy đọc kỹ quyền lợi, điều khoản loại trừ và các loại phí. Huỷ hợp đồng trong những năm đầu thường mất phần lớn số tiền đã đóng. Theo Luật Kinh doanh bảo hiểm, bạn có 21 ngày cân nhắc sau khi nhận hợp đồng để đổi ý; hãy đối chiếu điều khoản này trong hợp đồng của bạn.',
        },
        {
          t: 'tip',
          text: 'Mốc tham khảo: tổng phí bảo hiểm tự nguyện nên ở khoảng **5–10% thu nhập năm**. Đóng quá sức rồi phải bỏ giữa chừng là điều thiệt hại nhất.',
        },
      ],
      takeaways: [
        'Bảo hiểm đổi một chi phí nhỏ chắc chắn lấy sự bảo vệ trước tổn thất lớn.',
        'Ưu tiên: y tế nhà nước → sức khoẻ bổ sung → nhân thọ cho người trụ cột.',
        'Mua để bảo vệ, đọc kỹ hợp đồng và chỉ tham gia mức phí mình theo được lâu dài.',
      ],
      quiz: [
        {
          q: 'Loại rủi ro nào nên được ưu tiên mua bảo hiểm?',
          options: [
            'Rủi ro nhỏ, xảy ra thường xuyên',
            'Rủi ro hiếm gặp nhưng thiệt hại rất lớn',
            'Rủi ro chắc chắn sẽ xảy ra',
            'Mọi rủi ro, không phân biệt',
          ],
          answer: 1,
          explain: 'Bảo hiểm hiệu quả nhất với các biến cố hiếm nhưng tốn kém. Chuyện nhỏ thường gặp thì dùng quỹ khẩn cấp.',
        },
        {
          q: 'Ai cần bảo hiểm nhân thọ nhất?',
          options: [
            'Sinh viên chưa có thu nhập',
            'Người độc thân không có ai phụ thuộc',
            'Người trụ cột có con nhỏ và khoản vay mua nhà',
            'Người đã nghỉ hưu, có nhiều tài sản',
          ],
          answer: 2,
          explain: 'Nhân thọ bảo vệ những người phụ thuộc vào thu nhập của bạn. Càng nhiều người phụ thuộc và nợ thì nhu cầu càng cao.',
        },
        {
          q: 'Quan điểm nào đúng về bảo hiểm?',
          options: [
            'Là kênh đầu tư sinh lời tốt nhất',
            'Là công cụ bảo vệ tài chính trước biến cố lớn',
            'Không cần thiết nếu đã có quỹ khẩn cấp',
            'Mua càng nhiều hợp đồng càng tốt',
          ],
          answer: 1,
          explain: 'Vai trò chính của bảo hiểm là bảo vệ. Quỹ khẩn cấp chỉ đủ cho biến cố nhỏ và vừa.',
        },
      ],
    },
  ],
}
