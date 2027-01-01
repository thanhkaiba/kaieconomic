import { growthSeries, purchasingPower } from '../lib/finance'

// Tình huống ra quyết định: mỗi chương một câu chuyện ba bước. Người học chọn, rồi thấy hệ quả.
// Các con số so sánh được tính bằng chính các công thức trong lib/finance, không gõ tay.

export type Grade = 'good' | 'ok' | 'bad'

export interface Choice {
  label: string
  grade: Grade
  /** Điều xảy ra sau lựa chọn này */
  outcome: string
  /** Con số để so sánh các lựa chọn với nhau (đồng) */
  figure?: number
}

export interface Step {
  situation: string
  /** Nhãn của con số so sánh, ví dụ "Sau 10 năm" */
  figureLabel?: string
  choices: Choice[]
}

export interface Scenario {
  id: string
  /** Chương mà tình huống này khép lại */
  moduleId: string
  title: string
  who: string
  intro: string
  steps: Step[]
  lesson: string
}

/** Giá trị cuối kỳ khi có sẵn `start`, góp `monthly` mỗi tháng trong `years` năm. */
const fv = (start: number, monthly: number, ratePct: number, years: number) => growthSeries(start, monthly, ratePct, years)[years].value

const tr = 1_000_000

export const scenarios: Scenario[] = [
  {
    id: 'gia-ca-leo-thang',
    moduleId: 'kinh-te',
    title: 'Khi giá cả leo thang',
    who: 'Anh An, 35 tuổi',
    intro: 'An có 100 triệu để trong két "cho chắc". Năm nay giá cả tăng, lãi suất đổi chiều, đô la lên. An phải quyết định ba việc.',
    steps: [
      {
        situation: 'Lạm phát khoảng 4% mỗi năm. An chưa cần dùng 100 triệu này trong 5 năm tới. Nên để ở đâu?',
        figureLabel: 'Sức mua sau 5 năm, tính theo giá hôm nay',
        choices: [
          {
            label: 'Cứ để trong két, không mất đi đâu được',
            grade: 'bad',
            outcome: 'Số tiền vẫn là 100 triệu, nhưng sau 5 năm nó chỉ mua được lượng hàng như khoảng 82 triệu hôm nay. Tiền đứng yên là tiền đang nhỏ đi.',
            figure: purchasingPower(100 * tr, 4, 5),
          },
          {
            label: 'Gửi tiết kiệm kỳ hạn, lãi khoảng 5%/năm',
            grade: 'good',
            outcome: 'Lãi 5% cao hơn lạm phát 4% một chút, nên sức mua được giữ nguyên và nhích lên. Không giàu lên, nhưng không bị móc túi.',
            figure: purchasingPower(fv(100 * tr, 0, 5, 5), 4, 5),
          },
          {
            label: 'Mua vàng hết vì nghe nói giá sắp tăng',
            grade: 'ok',
            outcome: 'Vàng có thể giữ giá trị trong dài hạn, nhưng dồn hết vào một thứ theo tin đồn là đánh cược. Giá vàng có những giai đoạn đi ngang hoặc giảm nhiều năm liền.',
          },
        ],
      },
      {
        situation: 'Ngân hàng Nhà nước tăng lãi suất. An đang định vay 400 triệu mua xe, lãi thả nổi. Anh nên làm gì?',
        choices: [
          {
            label: 'Vay ngay kẻo lãi còn tăng nữa',
            grade: 'bad',
            outcome: 'Lãi thả nổi nghĩa là khoản trả hằng tháng sẽ tăng theo lãi suất. Vay vội khi chưa tính lại là tự đặt mình vào thế bị động.',
          },
          {
            label: 'Tính lại khoản trả hằng tháng với lãi cao hơn 2 điểm phần trăm, rồi mới quyết',
            grade: 'good',
            outcome: 'An thấy nếu lãi tăng thêm 2 điểm, khoản trả vượt quá 35% thu nhập. Anh chọn vay ít hơn và trả trước nhiều hơn.',
          },
          {
            label: 'Vay nhiều hơn để mua xe đẹp hơn, đằng nào cũng vay',
            grade: 'bad',
            outcome: 'Khi lãi suất lên, mỗi đồng vay thêm đều đắt hơn. Đây là lúc nên vay ít đi chứ không phải nhiều lên.',
          },
        ],
      },
      {
        situation: 'Đô la tăng 5% so với tiền đồng, giá xăng và hàng nhập khẩu nhích lên. Trên mạng rộ lên lời khuyên "ôm đô la". An làm gì?',
        choices: [
          {
            label: 'Rút hết tiết kiệm đổi sang đô la',
            grade: 'bad',
            outcome: 'Đoán tỷ giá là việc các chuyên gia cũng thường sai. An mất lãi tiết kiệm, chịu chênh lệch mua bán, và đặt toàn bộ tiền vào một canh bạc.',
          },
          {
            label: 'Giữ kế hoạch, rà lại những khoản chi bị ảnh hưởng như xăng xe, đồ nhập khẩu',
            grade: 'good',
            outcome: 'An không điều khiển được tỷ giá, nhưng điều khiển được ngân sách của mình. Anh điều chỉnh vài khoản chi và giữ nguyên khoản tiết kiệm.',
          },
          {
            label: 'Mua tích trữ thật nhiều hàng hoá trước khi lên giá',
            grade: 'ok',
            outcome: 'Mua sớm vài món chắc chắn cần thì hợp lý. Nhưng tích trữ tràn lan là giam tiền vào những thứ có thể hỏng, lỗi mốt hoặc chẳng bao giờ dùng.',
          },
        ],
      },
    ],
    lesson: 'Bạn không điều khiển được lạm phát, lãi suất hay tỷ giá. Việc của bạn là hiểu chúng tác động tới mình thế nào, rồi điều chỉnh những thứ nằm trong tay.',
  },
  {
    id: 'thang-luong-dau-tien',
    moduleId: 'dong-tien',
    title: 'Những tháng lương đầu tiên',
    who: 'Minh, 24 tuổi, lương 15 triệu',
    intro: 'Minh mới đi làm. Lương 15 triệu, cuối tháng nào cũng gần hết mà không rõ tiền đi đâu.',
    steps: [
      {
        situation: 'Minh muốn biết tiền của mình đi đâu. Nên bắt đầu thế nào?',
        choices: [
          {
            label: 'Ghi lại mọi khoản chi trong đúng một tháng',
            grade: 'good',
            outcome: 'Sau một tháng, Minh phát hiện 3,2 triệu đi vào trà sữa, giao đồ ăn và các gói đăng ký đã quên. Không đo thì không quản được.',
          },
          {
            label: 'Nhẩm ước lượng trong đầu là đủ',
            grade: 'ok',
            outcome: 'Minh đoán được các khoản lớn như tiền nhà, nhưng những khoản nhỏ lặp lại hằng ngày, thứ gây rò rỉ nhiều nhất, thì hoàn toàn bị bỏ sót.',
          },
          {
            label: 'Lương còn thấp, chưa cần quan tâm',
            grade: 'bad',
            outcome: 'Thói quen hình thành lúc lương thấp sẽ theo Minh khi lương cao. Người không quản được 15 triệu cũng sẽ không quản được 50 triệu.',
          },
        ],
      },
      {
        situation: 'Sau một năm, Minh được tăng lương thêm 3 triệu mỗi tháng. Dùng khoản tăng này thế nào?',
        figureLabel: 'Số tiền có thêm sau 5 năm',
        choices: [
          {
            label: 'Mua điện thoại mới trả góp 2,5 triệu mỗi tháng',
            grade: 'bad',
            outcome: 'Khoản tăng lương biến mất ngay trong tháng đầu, đổi lấy một món đồ mất giá từng ngày và một khoản nợ.',
            figure: 0,
          },
          {
            label: 'Tự động chuyển 2 triệu vào tiết kiệm ngay ngày lương, 1 triệu còn lại để thưởng cho mình',
            grade: 'good',
            outcome: 'Minh vẫn được hưởng thành quả, mà sau 5 năm có thêm khoảng 136 triệu nhờ gửi lãi 5%/năm. Dòng tiền dương được khoá lại trước khi kịp tiêu.',
            figure: fv(0, 2 * tr, 5, 5),
          },
          {
            label: 'Cứ để trong tài khoản, cuối tháng còn bao nhiêu thì để dành',
            grade: 'ok',
            outcome: 'Ý định tốt, nhưng tiền nằm trong tài khoản chi tiêu thường tự tìm được lý do để ra đi. Cuối tháng hiếm khi còn lại nhiều.',
          },
        ],
      },
      {
        situation: 'Minh nhận 50 triệu thưởng Tết. Hiện Minh chưa có khoản dự phòng nào.',
        choices: [
          {
            label: 'Đổi xe máy mới cho xứng với công việc',
            grade: 'bad',
            outcome: 'Chiếc xe là tiêu sản: mất giá ngay khi rời cửa hàng và tốn thêm chi phí. Minh vẫn không có đồng dự phòng nào.',
          },
          {
            label: 'Để 42 triệu làm quỹ khẩn cấp ba tháng, 8 triệu tiêu Tết',
            grade: 'good',
            outcome: 'Lần đầu tiên Minh có tấm đệm: ốm đau, mất việc hay xe hỏng sẽ không còn đẩy Minh vào nợ. Mà Tết vẫn vui.',
          },
          {
            label: 'Cho bạn vay lấy lãi cao, không cần giấy tờ',
            grade: 'bad',
            outcome: 'Lãi cao đi kèm rủi ro cao, và khoản vay không giấy tờ giữa bạn bè thường kết thúc bằng việc mất cả tiền lẫn bạn.',
          },
        ],
      },
    ],
    lesson: 'Dòng tiền dương không tự xuất hiện khi lương tăng. Nó xuất hiện khi bạn biết tiền đi đâu và khoá phần để dành trước khi tiêu.',
  },
  {
    id: 'no-the-va-quy-khan-cap',
    moduleId: 'quan-ly-tien',
    title: 'Nợ thẻ và chiếc xe hỏng',
    who: 'Chị Hà, 30 tuổi',
    intro: 'Hà nợ thẻ tín dụng 30 triệu với lãi 28%/năm, có 30 triệu tiết kiệm lãi 5%/năm, và mỗi tháng dư được 4 triệu.',
    steps: [
      {
        situation: 'Hà nên xử lý khoản nợ thẻ thế nào?',
        figureLabel: 'Tiền lãi thẻ phải trả trong năm tới',
        choices: [
          {
            label: 'Giữ nguyên tiết kiệm, mỗi tháng trả thẻ mức tối thiểu',
            grade: 'bad',
            outcome: 'Hà nhận 1,5 triệu lãi tiết kiệm nhưng trả khoảng 8 triệu lãi thẻ mỗi năm. Vừa gửi 5% vừa vay 28% là tự làm mình nghèo đi.',
            figure: 30 * tr * 0.28,
          },
          {
            label: 'Rút 20 triệu trả thẻ, giữ 10 triệu dự phòng, dồn 4 triệu mỗi tháng trả nốt',
            grade: 'good',
            outcome: 'Nợ còn 10 triệu và hết trong ba tháng, tiền lãi chỉ còn vài trăm nghìn. Hà vẫn giữ được một tấm đệm nhỏ cho việc bất ngờ.',
            figure: 0.4 * tr,
          },
          {
            label: 'Rút hết 30 triệu trả sạch thẻ',
            grade: 'ok',
            outcome: 'Hết nợ ngay và không tốn đồng lãi nào. Nhưng Hà không còn đồng dự phòng, chỉ một việc bất ngờ là phải quẹt thẻ trở lại.',
            figure: 0,
          },
        ],
      },
      {
        situation: 'Hai tháng sau, xe máy hỏng nặng, sửa hết 6 triệu.',
        choices: [
          {
            label: 'Vay qua ứng dụng, giải ngân trong 5 phút, lãi "chỉ 0,5% mỗi ngày"',
            grade: 'bad',
            outcome: '0,5% mỗi ngày là hơn 180% mỗi năm. Đây là loại nợ đắt nhất, và thường đi kèm phí phạt cùng cách đòi nợ rất nặng nề.',
          },
          {
            label: 'Dùng tiền dự phòng, rồi bù lại trong hai tháng tới',
            grade: 'good',
            outcome: 'Đây đúng là việc mà quỹ khẩn cấp sinh ra để làm. Không tốn đồng lãi nào, và Hà bù lại quỹ bằng khoản dư hằng tháng.',
          },
          {
            label: 'Quẹt thẻ tín dụng, trả dần',
            grade: 'ok',
            outcome: 'Đỡ hơn vay ứng dụng, nhưng Hà quay lại vòng nợ thẻ 28%/năm mà mình vừa cố thoát ra.',
          },
        ],
      },
      {
        situation: 'Hà đã hết nợ. Một người quen mời mua bảo hiểm nhân thọ kết hợp đầu tư, phí 30 triệu mỗi năm, trong khi thu nhập của Hà là 18 triệu mỗi tháng.',
        choices: [
          {
            label: 'Ký ngay vì nể, và vì "vừa bảo vệ vừa sinh lời"',
            grade: 'bad',
            outcome: 'Mức phí này chiếm gần 14% thu nhập và là cam kết kéo dài nhiều năm. Dừng đóng giữa chừng thường mất phần lớn số tiền đã nộp.',
          },
          {
            label: 'Kiểm tra bảo hiểm y tế trước, tìm gói bảo vệ vừa túi tiền, đọc kỹ hợp đồng trong thời gian cân nhắc',
            grade: 'good',
            outcome: 'Hà chọn một gói bảo vệ sức khoẻ có phí phù hợp và hiểu rõ mình được chi trả những gì. Bảo hiểm là để bảo vệ, còn đầu tư thì làm riêng.',
          },
          {
            label: 'Từ chối mọi loại bảo hiểm, tự để dành là đủ',
            grade: 'ok',
            outcome: 'Tránh được một hợp đồng không hợp. Nhưng quỹ khẩn cấp vài chục triệu không gánh nổi một ca bệnh nặng. Ít nhất Hà cần bảo hiểm y tế.',
          },
        ],
      },
    ],
    lesson: 'Thứ tự đúng: trả nợ lãi cao, giữ một tấm đệm, rồi mới tới bảo vệ và đầu tư. Nợ đắt nhất luôn phải đi trước.',
  },
  {
    id: 'mot-tram-trieu-dau-tien',
    moduleId: 'dau-tu',
    title: '100 triệu đầu tiên',
    who: 'Nam, 28 tuổi',
    intro: 'Nam đã có quỹ khẩn cấp, không nợ, và có 100 triệu chưa cần dùng trong ít nhất 10 năm. Mỗi tháng Nam dư thêm 3 triệu.',
    steps: [
      {
        situation: 'Nam nên bắt đầu thế nào với 100 triệu này?',
        figureLabel: 'Ước tính sau 10 năm (minh hoạ, không bảo đảm)',
        choices: [
          {
            label: 'Dồn hết vào mã cổ phiếu mà người bạn mách là "chắc thắng"',
            grade: 'bad',
            outcome: 'Một công ty có thể sụp vì vô số lý do mà Nam không thể biết trước. Đặt tất cả vào một chỗ theo lời mách là đánh bạc.',
          },
          {
            label: 'Mua quỹ chỉ số và quỹ trái phiếu theo một tỷ lệ cố định, góp thêm 3 triệu mỗi tháng',
            grade: 'good',
            outcome: 'Nam sở hữu một phần của hàng chục doanh nghiệp, rủi ro được trải ra. Với mức 8%/năm làm ví dụ, sau 10 năm có khoảng 770 triệu.',
            figure: fv(100 * tr, 3 * tr, 8, 10),
          },
          {
            label: 'Gửi tiết kiệm toàn bộ và tiền góp hằng tháng',
            grade: 'ok',
            outcome: 'An toàn và dễ ngủ. Nhưng với thời hạn 10 năm, lãi 5%/năm chỉ nhỉnh hơn lạm phát một chút, Nam bỏ lỡ phần lớn sức mạnh của lãi kép.',
            figure: fv(100 * tr, 3 * tr, 5, 10),
          },
        ],
      },
      {
        situation: 'Một năm sau, thị trường giảm 30%. Tài khoản của Nam đỏ rực.',
        choices: [
          {
            label: 'Bán hết để "cắt lỗ", khi nào ổn thì mua lại',
            grade: 'bad',
            outcome: 'Nam biến khoản lỗ trên giấy thành lỗ thật. Và hầu như không ai đoán được lúc nào "ổn": phần lớn đợt hồi phục diễn ra trong vài phiên mà người đứng ngoài bỏ lỡ.',
          },
          {
            label: 'Tiếp tục góp 3 triệu mỗi tháng như kế hoạch',
            grade: 'good',
            outcome: 'Cùng 3 triệu, giờ Nam mua được nhiều chứng chỉ quỹ hơn. Thị trường giảm là lúc người góp đều được mua rẻ.',
          },
          {
            label: 'Vay thêm 200 triệu để "bắt đáy"',
            grade: 'bad',
            outcome: 'Không ai biết đâu là đáy. Nếu thị trường giảm tiếp, Nam vừa lỗ vừa phải trả lãi vay, và có thể bị buộc bán đúng lúc tệ nhất.',
          },
        ],
      },
      {
        situation: 'Đồng nghiệp khoe tài khoản tiền mã hoá đã tăng gấp ba trong vài tháng.',
        choices: [
          {
            label: 'Chuyển một nửa danh mục sang cho kịp sóng',
            grade: 'bad',
            outcome: 'Nam mua vì sợ bỏ lỡ, đúng lúc giá đã tăng mạnh. Thứ tăng gấp ba trong vài tháng cũng có thể mất hai phần ba trong vài tuần.',
          },
          {
            label: 'Nếu muốn thử, chỉ dùng tối đa khoảng 5% và coi như có thể mất hết',
            grade: 'good',
            outcome: 'Nam thoả được sự tò mò mà không đặt kế hoạch 10 năm vào rủi ro. Giới hạn đặt trước là thứ bảo vệ Nam khỏi chính mình.',
          },
          {
            label: 'Bỏ qua, giữ nguyên kế hoạch',
            grade: 'good',
            outcome: 'Kế hoạch của Nam không cần thêm thứ gì để đạt mục tiêu. Không tham gia cũng là một quyết định đầu tư.',
          },
        ],
      },
    ],
    lesson: 'Đa dạng hoá, góp đều và đứng yên khi thị trường hoảng loạn. Ba việc nhàm chán này quyết định phần lớn kết quả dài hạn.',
  },
  {
    id: 'loi-moi-hap-dan',
    moduleId: 'tam-ly',
    title: 'Những lời mời hấp dẫn',
    who: 'Chị Thu, 33 tuổi',
    intro: 'Trong một năm, Thu gặp ba tình huống mà cảm xúc kéo về một phía, còn lý trí cần kéo về phía kia.',
    steps: [
      {
        situation: 'Thu được thêm vào một nhóm chat mời "đầu tư" lãi 1% mỗi ngày, rút được bất cứ lúc nào. Nhiều người trong nhóm khoe ảnh đã nhận lãi.',
        choices: [
          {
            label: 'Bỏ thử 5 triệu xem sao, mất cũng không nhiều',
            grade: 'bad',
            outcome: 'Thu nhận lãi đều trong hai tuần và nạp thêm 50 triệu. Đó chính là kịch bản: lãi ban đầu được trả bằng tiền của người vào sau, để bạn tin và nạp lớn.',
          },
          {
            label: 'Kiểm tra giấy phép, rồi rời nhóm',
            grade: 'good',
            outcome: '1% mỗi ngày là hơn 3.600% mỗi năm nếu cộng dồn. Không hoạt động kinh doanh hợp pháp nào tạo ra mức đó. Thu rời nhóm và báo cho người thân.',
          },
          {
            label: 'Rủ thêm bạn bè để nhận hoa hồng giới thiệu',
            grade: 'bad',
            outcome: 'Thu không chỉ có nguy cơ mất tiền mà còn kéo người thân vào, và có thể phải chịu trách nhiệm khi mô hình sụp đổ.',
          },
        ],
      },
      {
        situation: 'Cổ phiếu Thu mua đã giảm 20%. Thu thấy rất khó chịu mỗi lần mở ứng dụng.',
        choices: [
          {
            label: 'Vay tiền mua thêm thật nhiều để mau về bờ',
            grade: 'bad',
            outcome: 'Thu đang để nỗi đau mất mát điều khiển. Dùng tiền vay để gỡ là cách biến một khoản lỗ vừa phải thành một khoản lỗ lớn.',
          },
          {
            label: 'Đọc lại lý do mua ban đầu xem còn đúng không, rồi mới quyết định giữ hay bán',
            grade: 'good',
            outcome: 'Thu tách quyết định khỏi cảm xúc. Nếu lý do còn nguyên, giá giảm không phải vấn đề. Nếu lý do đã sai, bán là đúng dù đang lỗ.',
          },
          {
            label: 'Cứ giữ, vì chưa bán là chưa lỗ',
            grade: 'ok',
            outcome: 'Đôi khi giữ là đúng, nhưng lý do này thì sai. Khoản lỗ đã có thật dù bán hay chưa. Giá mua của Thu không có ý nghĩa gì với thị trường.',
          },
        ],
      },
      {
        situation: 'Thu được tăng lương 20%.',
        choices: [
          {
            label: 'Chuyển sang căn hộ thuê đắt hơn và đổi xe cho xứng',
            grade: 'bad',
            outcome: 'Sáu tháng sau, Thu lại thấy "không đủ tiêu" dù lương cao hơn hẳn. Mức sống tăng bằng đúng mức lương tăng, khoản để dành vẫn là con số cũ.',
          },
          {
            label: 'Giữ mức sống, tự động chuyển một nửa phần lương tăng vào đầu tư',
            grade: 'good',
            outcome: 'Thu vẫn được hưởng một nửa phần tăng, mà tỷ lệ tiết kiệm nhảy vọt. Đây là cách ít đau nhất để giàu lên theo thời gian.',
          },
          {
            label: 'Vay mua ô tô trả góp vì giờ đã "đủ khả năng"',
            grade: 'bad',
            outcome: 'Phần lương tăng bị khoá vào một khoản nợ dài nhiều năm cho một món đồ mất giá. Thu thấy mình giàu hơn, nhưng tài sản ròng đi xuống.',
          },
        ],
      },
    ],
    lesson: 'Đối thủ lớn nhất trong chuyện tiền bạc thường là cảm xúc của chính mình. Những quy tắc đặt sẵn giúp bạn quyết định đúng lúc đang không tỉnh táo.',
  },
  {
    id: 'lenh-mua-dau-tien',
    moduleId: 'bat-tay-dau-tu',
    title: 'Lệnh mua đầu tiên',
    who: 'Anh Quân, 29 tuổi',
    intro: 'Quân đọc nhiều về đầu tư và muốn bắt đầu ngay. Anh có 15 triệu để dành, nhưng cũng đang nợ thẻ tín dụng 15 triệu.',
    steps: [
      {
        situation: 'Quân có 15 triệu tiền mặt và nợ thẻ 15 triệu với lãi 25%/năm. Nên làm gì với 15 triệu này?',
        choices: [
          {
            label: 'Mua quỹ cổ phiếu ngay, để lâu là lỡ cơ hội',
            grade: 'bad',
            outcome: 'Quân cần quỹ lãi trên 25%/năm chỉ để hoà với tiền lãi thẻ. Chưa kể nếu có việc gấp, anh phải bán quỹ hoặc quẹt thêm thẻ.',
          },
          {
            label: 'Trả hết thẻ trước, sau đó dồn tiền lập quỹ khẩn cấp',
            grade: 'good',
            outcome: 'Quân thôi mất gần 4 triệu tiền lãi mỗi năm, chắc chắn. Vài tháng sau anh có quỹ khẩn cấp và bắt đầu đầu tư trên một nền vững.',
          },
          {
            label: 'Chia đôi: nửa trả thẻ, nửa mua quỹ',
            grade: 'ok',
            outcome: 'Đỡ hơn mua hết, nhưng nửa khoản nợ còn lại vẫn tính lãi 25% trong khi khoản đầu tư khó chắc được mức đó.',
          },
        ],
      },
      {
        situation: 'Vài tháng sau, Quân đã sẵn sàng. Anh chọn nơi mở tài khoản.',
        choices: [
          {
            label: 'Ứng dụng quảng cáo trên mạng xã hội, cam kết lãi cố định 15%/năm',
            grade: 'bad',
            outcome: 'Đầu tư thật không ai cam kết lãi cố định cao như vậy. Quân không tìm thấy tên công ty trên trang của cơ quan quản lý.',
          },
          {
            label: 'Một công ty quản lý quỹ có tên trong danh sách của Uỷ ban Chứng khoán Nhà nước',
            grade: 'good',
            outcome: 'Quân mở tài khoản trực tuyến trong một buổi tối. Tiền mua quỹ được chuyển vào tài khoản đứng tên quỹ tại ngân hàng giám sát.',
          },
          {
            label: 'Chuyển tiền cho một "chuyên gia" quen trên mạng quản lý hộ',
            grade: 'bad',
            outcome: 'Tiền vào tài khoản cá nhân của người khác thì không còn gì bảo vệ. Đây là cách mất tiền phổ biến nhất của người mới.',
          },
        ],
      },
      {
        situation: 'Quân định góp 3 triệu mỗi tháng trong 20 năm và phân vân giữa hai quỹ. Quỹ A: phí quản lý 2%/năm, năm vừa rồi tăng 35%. Quỹ B: quỹ chỉ số, phí 0,7%/năm, nhiều năm bám sát chỉ số.',
        figureLabel: 'Sau 20 năm nếu thị trường cho 9%/năm trước phí (minh hoạ)',
        choices: [
          {
            label: 'Quỹ A, vì năm vừa rồi tăng mạnh nhất',
            grade: 'ok',
            outcome: 'Kết quả một năm chủ yếu nói về may rủi. Còn phí 2% thì chắc chắn bị trừ mỗi năm, dù quỹ thắng hay thua.',
            figure: fv(0, 3 * tr, 7, 20),
          },
          {
            label: 'Quỹ B, vì phí thấp và cách đầu tư rõ ràng',
            grade: 'good',
            outcome: 'Quân không cố đoán quỹ nào sẽ thắng. Anh chọn thứ mình kiểm soát được: chi phí. Chênh lệch phí cộng dồn thành vài trăm triệu.',
            figure: fv(0, 3 * tr, 8.3, 20),
          },
          {
            label: 'Chia đều cho năm quỹ cổ phiếu khác nhau cho chắc',
            grade: 'ok',
            outcome: 'Năm quỹ cổ phiếu cùng thị trường thường nắm những cổ phiếu giống nhau. Quân thêm việc theo dõi mà không thêm được bao nhiêu đa dạng hoá.',
          },
        ],
      },
    ],
    lesson: 'Dọn nền trước, chọn nơi có giấy phép, và ưu tiên phí thấp. Bạn không cần quyết định thông minh, chỉ cần tránh vài quyết định tệ.',
  },
  {
    id: 'tien-mua-nha',
    moduleId: 'ke-hoach',
    title: 'Khoản tiền mua nhà',
    who: 'Vợ chồng Hải và Ngân',
    intro: 'Hải và Ngân muốn có 400 triệu trả trước mua nhà sau 5 năm. Họ đang có 100 triệu.',
    steps: [
      {
        situation: 'Khoản tiền cho mục tiêu 5 năm này nên để ở đâu?',
        choices: [
          {
            label: 'Mua hết cổ phiếu để mau đạt mục tiêu',
            grade: 'bad',
            outcome: 'Cổ phiếu có thể giảm 30–40% đúng năm họ cần tiền, và 5 năm chưa chắc đủ để hồi phục. Thời hạn ngắn không hợp với biến động lớn.',
          },
          {
            label: 'Chủ yếu là tiết kiệm và quỹ trái phiếu',
            grade: 'good',
            outcome: 'Tiền tăng chậm nhưng chắc, và đến ngày cần thì có đủ. Càng gần ngày dùng tiền, sự chắc chắn càng quan trọng hơn lợi nhuận.',
          },
          {
            label: 'Mua vàng cất đi',
            grade: 'ok',
            outcome: 'Vàng có thể giữ giá trị, nhưng giá biến động khá mạnh trong vài năm và chênh lệch mua bán không nhỏ. Không tệ, nhưng khó lên kế hoạch chính xác.',
          },
        ],
      },
      {
        situation: 'Tính ra họ cần góp khoảng 4 triệu mỗi tháng nếu gửi lãi 5%/năm. Làm sao để góp đều?',
        choices: [
          {
            label: 'Cuối tháng còn dư bao nhiêu thì chuyển bấy nhiêu',
            grade: 'bad',
            outcome: 'Tháng có cưới hỏi, tháng có sửa xe. Sau một năm, họ chỉ góp được chưa đến nửa kế hoạch.',
          },
          {
            label: 'Đặt lệnh tự động chuyển 4 triệu vào tài khoản riêng ngay ngày nhận lương',
            grade: 'good',
            outcome: 'Khoản góp diễn ra trước khi kịp tiêu. Họ đặt tên tài khoản là "Nhà 2031" và nhìn con số tăng lên mỗi tháng.',
          },
          {
            label: 'Góp 8 triệu mỗi tháng cho nhanh, rút luôn quỹ khẩn cấp bỏ vào',
            grade: 'ok',
            outcome: 'Quyết tâm đáng khen, nhưng không còn quỹ khẩn cấp thì chỉ một việc bất ngờ là phải rút ngược từ chính khoản mua nhà.',
          },
        ],
      },
      {
        situation: 'Năm thứ ba, họ đã có 270 triệu. Một người quen rủ góp chung mua đất ở tỉnh, "chắc chắn gấp đôi sau một năm".',
        choices: [
          {
            label: 'Rút hết để góp, gấp đôi thì mua nhà sớm hơn',
            grade: 'bad',
            outcome: 'Lời hứa "chắc chắn gấp đôi" là dấu hiệu cảnh báo. Đất góp chung thường khó bán, giấy tờ đứng tên người khác. Mục tiêu 5 năm có thể lùi lại vô thời hạn.',
          },
          {
            label: 'Giữ nguyên kế hoạch, vì chỉ còn hai năm nữa là cần tiền',
            grade: 'good',
            outcome: 'Khoản tiền này đã có tên và có việc của nó. Hai năm sau, Hải và Ngân có đủ tiền trả trước như dự định.',
          },
          {
            label: 'Rút một nửa để thử',
            grade: 'ok',
            outcome: 'Rủi ro giảm một nửa, nhưng mục tiêu cũng bị đe doạ một nửa. Nếu muốn thử cơ hội khác, nên dùng khoản tiền không có mục tiêu gắn kèm.',
          },
        ],
      },
    ],
    lesson: 'Tiền có mục tiêu và thời hạn rõ ràng thì phải được bảo vệ khỏi những cơ hội hấp dẫn. Thời hạn quyết định nơi để tiền.',
  },
  {
    id: 'mo-quan-ca-phe',
    moduleId: 'khoi-nghiep',
    title: 'Mở quán cà phê',
    who: 'Chị Vy, 31 tuổi',
    intro: 'Vy có 300 triệu tiết kiệm, trong đó 60 triệu là quỹ khẩn cấp của gia đình. Chị muốn nghỉ việc văn phòng để mở quán cà phê.',
    steps: [
      {
        situation: 'Vy nên bắt đầu thế nào?',
        choices: [
          {
            label: 'Thuê mặt bằng đẹp, ký ba năm để được giá tốt, đầu tư trọn 300 triệu',
            grade: 'bad',
            outcome: 'Vy cam kết toàn bộ số tiền, kể cả quỹ khẩn cấp, trước khi biết có bao nhiêu khách. Nếu sai, chị không còn đường lùi.',
          },
          {
            label: 'Bán thử bằng xe đẩy gần chỗ định mở trong hai tháng, vốn khoảng 20 triệu',
            grade: 'good',
            outcome: 'Với 20 triệu, Vy biết được khu này mỗi ngày có bao nhiêu người mua, họ thích món gì, giờ nào đông. Và chị vẫn còn việc làm.',
          },
          {
            label: 'Vay thêm 300 triệu để làm quán thật lớn, lớn mới có khách',
            grade: 'bad',
            outcome: 'Quy mô lớn làm chi phí cố định và khoản trả nợ đều lớn, trong khi nhu cầu vẫn chưa hề được kiểm chứng.',
          },
        ],
      },
      {
        situation: 'Bán thử cho thấy mỗi ngày được khoảng 50 ly. Vy tính: quán định mở có chi phí cố định 45 triệu mỗi tháng, lãi gộp 19.000 đồng mỗi ly, nên cần 79 ly mỗi ngày mới hoà vốn.',
        figureLabel: 'Lãi hoặc lỗ mỗi tháng nếu bán 50 ly mỗi ngày',
        choices: [
          {
            label: 'Cứ mở, có quán đàng hoàng thì khách sẽ tự tăng',
            grade: 'bad',
            outcome: 'Với 50 ly mỗi ngày, quán lỗ khoảng 16,5 triệu mỗi tháng. "Khách sẽ tăng" là hy vọng, chưa phải con số.',
            figure: 50 * 30 * 19_000 - 45 * tr,
          },
          {
            label: 'Tìm mặt bằng nhỏ hơn, tự đứng quầy để đưa chi phí cố định về 27 triệu',
            grade: 'good',
            outcome: 'Điểm hoà vốn hạ xuống còn khoảng 48 ly mỗi ngày, thấp hơn mức Vy đã bán được. Quán có lãi ngay từ mức hiện tại.',
            figure: 50 * 30 * 19_000 - 27 * tr,
          },
          {
            label: 'Giảm giá còn 25.000 đồng để hút thêm khách',
            grade: 'bad',
            outcome: 'Lãi gộp mỗi ly còn 14.000 đồng, điểm hoà vốn tăng lên khoảng 108 ly mỗi ngày. Vy phải bán gấp đôi hiện tại chỉ để không lỗ.',
            figure: 50 * 30 * 14_000 - 45 * tr,
          },
        ],
      },
      {
        situation: 'Vy mở quán nhỏ. Sau 8 tháng, doanh số đi ngang và chị đã lỗ tổng cộng 120 triệu. Từ đầu, Vy đã tự đặt giới hạn: tối đa 150 triệu trong 12 tháng.',
        choices: [
          {
            label: 'Vay nóng 200 triệu để cố thêm, bỏ giờ thì phí công',
            grade: 'bad',
            outcome: 'Số tiền đã mất không phải lý do để bỏ thêm. Khoản vay lãi cao biến một thất bại chịu được thành một món nợ kéo dài nhiều năm.',
          },
          {
            label: 'Giữ giới hạn: thử một thay đổi lớn trong bốn tháng còn lại, không đạt thì dừng',
            grade: 'good',
            outcome: 'Vy đổi hẳn sang bán mang đi cho dân văn phòng buổi sáng. Dù kết quả ra sao, chị biết trước mình mất tối đa bao nhiêu và gia đình vẫn an toàn.',
          },
          {
            label: 'Rút quỹ khẩn cấp của gia đình bù vào để quán sống tiếp',
            grade: 'bad',
            outcome: 'Rủi ro kinh doanh giờ lan sang cả gia đình. Nếu quán vẫn không khá lên, Vy mất cả quán lẫn tấm đệm cuối cùng.',
          },
        ],
      },
    ],
    lesson: 'Thử nhỏ, tính điểm hoà vốn trước khi ký, và đặt giới hạn thua lỗ từ đầu. Kinh doanh giỏi không phải là không bao giờ sai, mà là sai với cái giá chịu được.',
  },
]

export const scenarioById: Record<string, Scenario> = Object.fromEntries(scenarios.map((s) => [s.id, s]))
export const scenarioByModule: Record<string, Scenario> = Object.fromEntries(scenarios.map((s) => [s.moduleId, s]))

export const GRADE_POINTS: Record<Grade, number> = { good: 2, ok: 1, bad: 0 }
