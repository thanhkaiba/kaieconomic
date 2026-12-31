// Ảnh tư liệu lấy từ Wikimedia Commons, hiển thị trong bài học kèm tác giả và giấy phép.
// Chỉ dùng ảnh thuộc phạm vi công cộng hoặc có giấy phép Creative Commons cho phép dùng lại.
// Ảnh đã được thu nhỏ để tải nhanh trên điện thoại; nội dung không chỉnh sửa.

export interface Photo {
  /** Đường dẫn tới tệp trong thư mục public/photos */
  src: string
  alt: string
  caption: string
  /** Tác giả hoặc nơi lưu giữ */
  credit: string
  license: string
  /** Trang nội dung giấy phép, nếu giấy phép yêu cầu dẫn link */
  licenseUrl?: string
  /** Trang gốc của ảnh */
  sourceUrl: string
}

const PD = 'phạm vi công cộng'

/** lessonId → ảnh tư liệu của bài */
export const photos: Record<string, Photo[]> = {
  'tien-la-gi': [
    {
      src: 'photos/tien-da-yap.jpg',
      alt: 'Một đĩa đá lớn có lỗ tròn ở giữa nằm trên bãi cỏ',
      caption:
        'Tiền đá trên quần đảo Yap (Micronesia). Những đĩa đá nặng thường nằm yên một chỗ: khi đổi chủ, cộng đồng chỉ cần cùng ghi nhớ ai đang sở hữu nó. Tiền có giá trị vì mọi người cùng công nhận.',
      credit: 'Scot Nelson',
      license: 'CC0 1.0',
      licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/',
      sourceUrl: 'https://commons.wikimedia.org/wiki/File:Yap_stone_money_1.jpg',
    },
  ],
  'lam-phat': [
    {
      src: 'photos/sieu-lam-phat-duc-1923.jpg',
      alt: 'Một người đàn ông dán những tờ tiền giấy lên tường thay giấy dán tường',
      caption:
        'Đức, năm 1923. Trong thời siêu lạm phát, tiền giấy mất giá đến mức đem dán tường còn rẻ hơn mua giấy dán tường.',
      credit: 'Bundesarchiv, Bild 102-00104 / Pahl, Georg',
      license: 'CC BY-SA 3.0 DE',
      licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/de/deed.en',
      sourceUrl: 'https://commons.wikimedia.org/wiki/File:Bundesarchiv_Bild_102-00104,_Inflation,_Tapezieren_mit_Geldscheinen.jpg',
    },
  ],
  'chu-ky-kinh-te': [
    {
      src: 'photos/pho-wall-1929.jpg',
      alt: 'Đám đông chật kín con phố trước toà nhà Sở giao dịch chứng khoán New York',
      caption:
        'Đám đông tụ tập trước Sở giao dịch chứng khoán New York sau cú sụp đổ thị trường tháng 10 năm 1929, sự kiện thường được xem là mốc mở đầu cuộc Đại suy thoái.',
      credit: 'Chính phủ Hoa Kỳ, qua Cơ quan An sinh Xã hội (SSA)',
      license: PD,
      sourceUrl: 'https://commons.wikimedia.org/wiki/File:Crowd_outside_nyse.jpg',
    },
  ],
  'tiet-kiem-trai-phieu': [
    {
      src: 'photos/dot-rut-tien-1931.jpg',
      alt: 'Đám đông vây kín trước cửa ngân hàng American Union Bank',
      caption:
        'Người gửi tiền vây quanh ngân hàng American Union Bank ở New York trong một đợt rút tiền hàng loạt đầu thời Đại suy thoái. Ngân hàng này ngừng hoạt động ngày 30/6/1931. Bảo hiểm tiền gửi ra đời sau những đợt hoảng loạn như vậy.',
      credit: 'Cục Lưu trữ Quốc gia Hoa Kỳ (National Archives)',
      license: PD,
      sourceUrl: 'https://commons.wikimedia.org/wiki/File:American_union_bank.gif',
    },
  ],
  'bay-tam-ly': [
    {
      src: 'photos/con-sot-hoa-tulip.jpg',
      alt: 'Bức tranh vẽ bầy khỉ mặc quần áo người thế kỷ 17 đang mua bán hoa tulip',
      caption:
        '«Châm biếm cơn sốt hoa tulip», tranh của Jan Brueghel Con, khoảng năm 1640. Những người đầu cơ được vẽ thành bầy khỉ: cân củ hoa, đếm tiền, rồi bị đưa ra toà vì nợ. Cơn sốt hoa tulip ở Hà Lan vỡ vào tháng 2 năm 1637.',
      credit: 'Jan Brueghel Con, Bảo tàng Frans Hals (Haarlem)',
      license: PD,
      sourceUrl: 'https://commons.wikimedia.org/wiki/File:Jan_Brueghel_the_Younger,_Satire_on_Tulip_Mania,_c._1640.jpg',
    },
  ],
  'lua-dao': [
    {
      src: 'photos/ponzi-1920.jpg',
      alt: 'Charles Ponzi mặc vest ngồi viết tại bàn làm việc',
      caption:
        'Charles Ponzi tại bàn làm việc, tháng 8 năm 1920. Ông hứa trả lãi 50% sau 45 ngày, nhưng thực chất lấy tiền của người đến sau trả cho người đến trước. Mô hình sụp đổ ngay trong tháng đó và từ đấy mang tên ông.',
      credit: 'Leslie Jones, Thư viện Công cộng Boston',
      license: PD,
      sourceUrl:
        'https://commons.wikimedia.org/wiki/File:Charles_Ponzi_working_at_desk_(4x3_cropped_border,_no_text,_boosted_contrast).jpg',
    },
  ],
}

/** Tất cả ảnh, dùng cho trang Nguồn tham khảo */
export const allPhotos: Photo[] = Object.values(photos).flat()
