// Phần "trình bày" của mỗi bài: hình minh hoạ động, chú thích và nguồn tham khảo.

export type SceneId =
  | 'trao-doi' | 'suc-mua' | 'lai-suat' | 'cung-cau' | 'chu-ky' | 'ty-gia'
  | 'be-nuoc' | 'tai-san' | 'tai-san-rong' | 'thu-nhap'
  | 'chia-lo' | 'tra-truoc' | 'cai-o' | 'lai-phang' | 'gop-quy'
  | 'cau-tuyet' | 'rui-ro' | 'giay-no' | 'co-phan' | 'ro-quy' | 'ba-kenh' | 'gio-trung' | 'dinh-ky'
  | 'cam-xuc' | 'ponzi' | 'don-bay' | 'loi-song'
  | 'len-nui' | 'cay-tien' | 'bac-thang'
  | 'nen-mong' | 'hai-cua' | 'dat-lenh' | 'phi-an-mon' | 'tu-dong'
  | 'thu-nho' | 'lai-gop' | 'hoa-von' | 'duong-bang' | 'nguon-von' | 'la-chan'

export interface LessonExtra {
  scene: SceneId
  /** Chú thích ngắn dưới hình */
  caption: string
  /** id trong data/sources.ts */
  sources: string[]
}

export const extras: Record<string, LessonExtra> = {
  'tien-la-gi': {
    scene: 'trao-doi',
    caption: 'Đổi hàng trực tiếp chỉ thành công khi hai người cần đúng thứ của nhau. Tiền cho phép giá trị đi vòng qua nhiều người.',
    sources: ['mankiw'],
  },
  'lam-phat': {
    scene: 'suc-mua',
    caption: 'Cùng 250.000 đồng, mỗi năm mua được ít bát phở hơn. Minh hoạ với lạm phát 4%/năm và giá khởi điểm 50.000 đồng một bát.',
    sources: ['mankiw', 'gso'],
  },
  'lai-suat': {
    scene: 'lai-suat',
    caption: 'Bấm để đổi lãi suất và xem người vay, người gửi và nền kinh tế phản ứng ra sao.',
    sources: ['mankiw', 'sbv'],
  },
  'cung-cau': {
    scene: 'cung-cau',
    caption: 'Bấm chọn tình huống: cán cân nghiêng về bên nào thì giá chạy theo bên đó.',
    sources: ['mankiw'],
  },
  'chu-ky-kinh-te': {
    scene: 'chu-ky',
    caption: 'Kinh tế lên xuống theo chu kỳ, nhưng xu hướng dài hạn là đi lên.',
    sources: ['dalio', 'mankiw', 'gso'],
  },
  'ty-gia': {
    scene: 'ty-gia',
    caption: 'Hiệu ứng dây chuyền: đô la lên giá lan dần tới mâm cơm.',
    sources: ['mankiw', 'sbv'],
  },
  'dong-tien-la-gi': {
    scene: 'be-nuoc',
    caption: 'Vòi chảy vào là thu nhập, lỗ thoát là chi tiêu. Bể đầy hay cạn tuỳ vào chênh lệch giữa hai dòng, không tuỳ vào vòi to hay nhỏ.',
    sources: ['kiyosaki', 'stanley'],
  },
  'tai-san-tieu-san': {
    scene: 'tai-san',
    caption: 'Tài sản bỏ tiền vào ví. Tiêu sản lấy tiền ra khỏi ví.',
    sources: ['kiyosaki'],
  },
  'gia-tri-rong': {
    scene: 'tai-san-rong',
    caption: 'Ví dụ vợ chồng Minh: có 2,76 tỷ, nợ 1,62 tỷ, tài sản ròng 1,14 tỷ.',
    sources: ['stanley'],
  },
  'cac-loai-thu-nhap': {
    scene: 'thu-nhap',
    caption: 'Ban đêm người đi làm ngừng kiếm tiền, còn cây tài sản vẫn ra quả.',
    sources: ['kiyosaki', 'housel'],
  },
  'ngan-sach': {
    scene: 'chia-lo',
    caption: 'Mỗi đồng thu nhập được giao một nhiệm vụ ngay khi về tài khoản.',
    sources: ['warren', 'eker'],
  },
  'tra-cho-minh-truoc': {
    scene: 'tra-truoc',
    caption: 'Cùng một mức lương, chỉ đổi thứ tự: tiết kiệm trước hay tiêu trước.',
    sources: ['clason', 'thaler'],
  },
  'quy-khan-cap': {
    scene: 'cai-o',
    caption: 'Mưa thì lúc nào cũng có thể đến. Chiếc ô phải có sẵn từ trước.',
    sources: ['ramsey'],
  },
  'no-tot-no-xau': {
    scene: 'lai-phang',
    caption: 'Vay 12 triệu trong 12 tháng, cùng "1%/tháng". Dư nợ giảm dần: lãi nhỏ dần theo gốc còn lại. Lãi phẳng: tháng nào cũng trả lãi như thể chưa trả đồng gốc nào.',
    sources: ['ramsey'],
  },
  'bao-hiem': {
    scene: 'gop-quy',
    caption: 'Nhiều người góp một khoản nhỏ, người gặp biến cố lớn được chi trả.',
    sources: ['luat-bh'],
  },
  'lai-kep': {
    scene: 'cau-tuyet',
    caption: '100 triệu với lãi kép 8%/năm. Quả cầu lớn chậm lúc đầu và rất nhanh về cuối.',
    sources: ['housel', 'clason'],
  },
  'rui-ro-loi-nhuan': {
    scene: 'rui-ro',
    caption: 'Càng lên cao bên phải, lợi nhuận kỳ vọng càng lớn và giá càng rung lắc mạnh. Vị trí chỉ mang tính minh hoạ.',
    sources: ['malkiel', 'graham', 'hose'],
  },
  'tiet-kiem-trai-phieu': {
    scene: 'giay-no',
    caption: 'Bạn đưa tiền gốc, nhận lãi định kỳ và nhận lại gốc khi đến hạn, nếu người vay còn khả năng trả.',
    sources: ['div', 'sbv', 'ssc'],
  },
  'co-phieu': {
    scene: 'co-phan',
    caption: 'Doanh nghiệp lớn lên thì miếng bánh của bạn cũng lớn theo, dù tỷ lệ sở hữu không đổi.',
    sources: ['graham', 'hose', 'tt111'],
  },
  'quy-etf': {
    scene: 'ro-quy',
    caption: 'Tiền của nhiều người gom vào một rổ, rổ đó mua cổ phần của rất nhiều doanh nghiệp.',
    sources: ['bogle', 'malkiel', 'ssc'],
  },
  'vang-bds-crypto': {
    scene: 'ba-kenh',
    caption: 'Ba kiểu chuyển động giá khác nhau. Đường vẽ chỉ minh hoạ tính chất, không phải dữ liệu thật.',
    sources: ['malkiel', 'kindleberger'],
  },
  'da-dang-hoa': {
    scene: 'gio-trung',
    caption: 'Một giỏ rơi là mất tất cả. Nhiều giỏ thì rơi một giỏ vẫn còn những giỏ khác.',
    sources: ['markowitz', 'brinson', 'malkiel'],
  },
  dca: {
    scene: 'dinh-ky',
    caption: 'Mỗi tháng 2 triệu. Giá càng thấp, số chứng chỉ quỹ mua được càng nhiều.',
    sources: ['graham', 'bogle'],
  },
  'bay-tam-ly': {
    scene: 'cam-xuc',
    caption: 'Cảm xúc của đám đông theo một vòng giá. Lúc ai cũng hưng phấn là lúc rủi ro cao nhất.',
    sources: ['kahneman', 'kahneman-tversky', 'kindleberger', 'thaler'],
  },
  'lua-dao': {
    scene: 'ponzi',
    caption: 'Tiền của tầng dưới chảy lên trả cho tầng trên. Hết người mới là sụp.',
    sources: ['zuckoff', 'kindleberger', 'ssc', 'sbv'],
  },
  'don-bay': {
    scene: 'don-bay',
    caption: 'Kéo thanh trượt để đổi mức tăng giảm của giá và xem vốn của bạn thay đổi thế nào ở từng mức vay.',
    sources: ['graham', 'kindleberger'],
  },
  'lam-phat-loi-song': {
    scene: 'loi-song',
    caption: 'Thu nhập tăng như nhau. Bên trái chi tiêu bám sát thu nhập, bên phải chỉ tăng một nửa phần lương tăng.',
    sources: ['stanley', 'housel', 'robin'],
  },
  'muc-tieu': {
    scene: 'len-nui',
    caption: 'Ba chặng đường, ba nơi để tiền khác nhau.',
    sources: ['robin'],
  },
  'tu-do-tai-chinh': {
    scene: 'cay-tien',
    caption: 'Tự do tài chính là lúc quả hái mỗi năm (khoảng 4% vườn cây) đủ cho chi tiêu cả năm.',
    sources: ['bengen', 'trinity', 'robin'],
  },
  'lo-trinh': {
    scene: 'bac-thang',
    caption: 'Bảy bậc thang. Mỗi bậc là chỗ đứng vững cho bậc kế tiếp.',
    sources: ['ramsey', 'housel', 'bogle'],
  },
  'san-sang-dau-tu': {
    scene: 'nen-mong',
    caption: 'Đầu tư là tầng hai. Bốn cây cột của tầng một phải đứng vững trước đã.',
    sources: ['ramsey', 'housel'],
  },
  'mo-tai-khoan': {
    scene: 'hai-cua',
    caption: 'Hai cánh cửa dẫn tới hai loại sản phẩm. Cửa nào cũng phải có tên trong danh sách cấp phép.',
    sources: ['ssc', 'luat-ck'],
  },
  'mua-lan-dau': {
    scene: 'dat-lenh',
    caption: 'Bạn đặt số tiền, quỹ chốt giá cuối ngày giao dịch rồi mới tính ra số chứng chỉ quỹ. Ví dụ với 2 triệu đồng và NAV 25.000 đồng.',
    sources: ['bogle', 'tt98'],
  },
  'phi-va-thue': {
    scene: 'phi-an-mon',
    caption: 'Có sẵn 100 triệu, góp 3 triệu mỗi tháng trong 25 năm. Chênh 1% phí mỗi năm thành khoảng 700 triệu. Phép tính minh hoạ.',
    sources: ['bogle', 'malkiel', 'tt111'],
  },
  'tu-dong-hoa': {
    scene: 'tu-dong',
    caption: 'Tiền tự chảy từ lương sang đầu tư mỗi tháng. Mỗi năm một lần, tỷ lệ được kéo về mức đã chọn.',
    sources: ['thaler', 'graham', 'bogle'],
  },
  'thu-truoc-khi-mo': {
    scene: 'thu-nho',
    caption: 'Cùng một câu hỏi "có ai mua không?", một bên trả 15 triệu để biết, bên kia trả 300 triệu.',
    sources: ['ries', 'fitzpatrick'],
  },
  'lai-gop-moi-don-vi': {
    scene: 'lai-gop',
    caption: 'Cùng một ly 30.000 đồng. Thêm phí ứng dụng giao hàng, phần để lại cho quán co hẳn lại. Mức phí 25% chỉ là ví dụ.',
    sources: ['berman', 'gerber'],
  },
  'diem-hoa-von': {
    scene: 'hoa-von',
    caption: 'Chi phí cố định 45 triệu mỗi tháng, mỗi ly để lại 19.000 đồng. Hai đường gặp nhau ở khoảng 79 ly mỗi ngày.',
    sources: ['berman'],
  },
  'dong-tien-kinh-doanh': {
    scene: 'duong-bang',
    caption: 'Đơn hàng có lãi 40 triệu, nhưng tiền phải chi ngay còn tiền thu về sau 60 ngày. Khoảng trống ở giữa là thứ giết doanh nghiệp.',
    sources: ['berman'],
  },
  'von-va-gioi-han': {
    scene: 'nguon-von',
    caption: 'Bốn nguồn vốn, mỗi nguồn một cái giá. Và một vạch dừng được kẻ sẵn từ trước khi bắt đầu.',
    sources: ['kahneman', 'ries', 'gerber'],
  },
  'phap-ly-va-thue': {
    scene: 'la-chan',
    caption: 'Khi việc kinh doanh nợ nần: hộ kinh doanh không có vách ngăn với tài sản gia đình, công ty TNHH có vách ngăn ở mức vốn điều lệ.',
    sources: ['luat-dn', 'thue-hkd', 'luat-tndn'],
  },
}
