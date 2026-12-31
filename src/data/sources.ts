// Danh mục nguồn tham khảo: sách, nghiên cứu và dữ liệu chính thức mà nội dung bài học dựa vào.

export type SourceKind = 'book' | 'paper' | 'data'

export interface Source {
  id: string
  kind: SourceKind
  author: string
  title: string
  /** Tên bản dịch tiếng Việt (nếu có) */
  viTitle?: string
  year?: string
  /** Vì sao nguồn này đáng đọc / nó được dùng cho ý nào */
  note: string
  url?: string
}

export const sources: Source[] = [
  // ---- Sách ----
  {
    id: 'mankiw',
    kind: 'book',
    author: 'N. Gregory Mankiw',
    title: 'Principles of Economics',
    viTitle: 'Kinh tế học vi mô / Kinh tế học vĩ mô',
    year: '1997',
    note: 'Một trong những giáo trình kinh tế học nhập môn phổ biến nhất thế giới: chức năng của tiền, cung cầu, GDP, lạm phát, lãi suất, tỷ giá.',
  },
  {
    id: 'dalio',
    kind: 'book',
    author: 'Ray Dalio',
    title: 'How the Economic Machine Works (phim hoạt hình 30 phút) & Principles for Navigating Big Debt Crises',
    year: '2013 / 2018',
    note: 'Cách giải thích trực quan về chu kỳ tín dụng và chu kỳ kinh tế.',
  },
  {
    id: 'kiyosaki',
    kind: 'book',
    author: 'Robert T. Kiyosaki',
    title: 'Rich Dad Poor Dad',
    viTitle: 'Cha giàu, cha nghèo',
    year: '1997',
    note: 'Cách phân biệt tài sản và tiêu sản theo dòng tiền, khái niệm thu nhập thụ động.',
  },
  {
    id: 'clason',
    kind: 'book',
    author: 'George S. Clason',
    title: 'The Richest Man in Babylon',
    viTitle: 'Người giàu có nhất thành Babylon',
    year: '1926',
    note: 'Nguồn gốc của nguyên tắc "trả cho mình trước": giữ lại ít nhất một phần mười thu nhập.',
  },
  {
    id: 'warren',
    kind: 'book',
    author: 'Elizabeth Warren & Amelia Warren Tyagi',
    title: 'All Your Worth: The Ultimate Lifetime Money Plan',
    year: '2005',
    note: 'Cuốn sách đưa ra quy tắc ngân sách 50/30/20.',
  },
  {
    id: 'eker',
    kind: 'book',
    author: 'T. Harv Eker',
    title: 'Secrets of the Millionaire Mind',
    viTitle: 'Bí mật tư duy triệu phú',
    year: '2005',
    note: 'Phương pháp quản lý tiền bằng 6 chiếc lọ (55/10/10/10/10/5).',
  },
  {
    id: 'ramsey',
    kind: 'book',
    author: 'Dave Ramsey',
    title: 'The Total Money Makeover',
    year: '2003',
    note: 'Phương pháp trả nợ "quả cầu tuyết" và ý tưởng xây quỹ khẩn cấp theo từng bước.',
  },
  {
    id: 'housel',
    kind: 'book',
    author: 'Morgan Housel',
    title: 'The Psychology of Money',
    viTitle: 'Tâm lý học về tiền',
    year: '2020',
    note: 'Hành vi quan trọng hơn kiến thức; sức mạnh của thời gian trong lãi kép; "sự giàu có là thứ bạn không nhìn thấy".',
  },
  {
    id: 'graham',
    kind: 'book',
    author: 'Benjamin Graham',
    title: 'The Intelligent Investor',
    viTitle: 'Nhà đầu tư thông minh',
    year: '1949',
    note: 'Phân biệt đầu tư với đầu cơ, khái niệm biên an toàn. Hình ảnh thị trường ngắn hạn là "máy bỏ phiếu", dài hạn là "cái cân" là ý của Graham trong Security Analysis (1934), được Warren Buffett diễn đạt lại.',
  },
  {
    id: 'malkiel',
    kind: 'book',
    author: 'Burton G. Malkiel',
    title: 'A Random Walk Down Wall Street',
    viTitle: 'Bước đi ngẫu nhiên trên phố Wall',
    year: '1973',
    note: 'Vì sao rất khó đoán thị trường, và vì sao quỹ chỉ số hợp với nhà đầu tư cá nhân.',
  },
  {
    id: 'bogle',
    kind: 'book',
    author: 'John C. Bogle',
    title: 'The Little Book of Common Sense Investing',
    year: '2007',
    note: 'Người sáng lập quỹ chỉ số đầu tiên dành cho nhà đầu tư cá nhân (1976) giải thích tác động của phí lên lợi nhuận dài hạn.',
  },
  {
    id: 'kahneman',
    kind: 'book',
    author: 'Daniel Kahneman',
    title: 'Thinking, Fast and Slow',
    viTitle: 'Tư duy nhanh và chậm',
    year: '2011',
    note: 'Sợ mất mát, hiệu ứng neo, quá tự tin và các thiên kiến khi ra quyết định.',
  },
  {
    id: 'thaler',
    kind: 'book',
    author: 'Richard H. Thaler & Cass R. Sunstein',
    title: 'Nudge',
    viTitle: 'Cú hích',
    year: '2008',
    note: 'Sức mạnh của lựa chọn mặc định và tự động hoá việc tiết kiệm; kế toán tâm lý (tiền "dễ đến").',
  },
  {
    id: 'stanley',
    kind: 'book',
    author: 'Thomas J. Stanley & William D. Danko',
    title: 'The Millionaire Next Door',
    year: '1996',
    note: 'Khảo sát cho thấy người thật sự giàu thường sống dưới mức thu nhập của họ.',
  },
  {
    id: 'robin',
    kind: 'book',
    author: 'Vicki Robin & Joe Dominguez',
    title: 'Your Money or Your Life',
    year: '1992',
    note: 'Quy đổi món đồ ra "số giờ làm việc"; nền tảng của phong trào tự do tài chính.',
  },
  {
    id: 'kindleberger',
    kind: 'book',
    author: 'Charles P. Kindleberger',
    title: 'Manias, Panics, and Crashes: A History of Financial Crises',
    year: '1978',
    note: 'Lịch sử các cơn sốt và bong bóng tài sản, vai trò của đám đông và tín dụng.',
  },
  {
    id: 'zuckoff',
    kind: 'book',
    author: 'Mitchell Zuckoff',
    title: "Ponzi's Scheme: The True Story of a Financial Legend",
    year: '2005',
    note: 'Câu chuyện về Charles Ponzi (Boston, 1920), người mà mô hình lừa đảo được đặt tên theo.',
  },
  // ---- Nghiên cứu ----
  {
    id: 'kahneman-tversky',
    kind: 'paper',
    author: 'Daniel Kahneman & Amos Tversky',
    title: 'Prospect Theory: An Analysis of Decision under Risk',
    year: 'Econometrica, 1979',
    note: 'Nghiên cứu gốc về sợ mất mát: mất mát gây tác động tâm lý lớn hơn khoản được tương đương (các ước lượng về sau: khoảng gấp đôi).',
  },
  {
    id: 'markowitz',
    kind: 'paper',
    author: 'Harry Markowitz',
    title: 'Portfolio Selection',
    year: 'The Journal of Finance, 1952',
    note: 'Nền tảng toán học của đa dạng hoá: kết hợp các tài sản không cùng biến động làm giảm rủi ro danh mục.',
  },
  {
    id: 'brinson',
    kind: 'paper',
    author: 'Gary Brinson, L. Randolph Hood & Gilbert Beebower',
    title: 'Determinants of Portfolio Performance',
    year: 'Financial Analysts Journal, 1986',
    note: 'Phân bổ tài sản giải thích phần lớn biến động kết quả của một danh mục.',
  },
  {
    id: 'bengen',
    kind: 'paper',
    author: 'William P. Bengen',
    title: 'Determining Withdrawal Rates Using Historical Data',
    year: 'Journal of Financial Planning, 1994',
    note: 'Nghiên cứu khởi nguồn của quy tắc 4%, dựa trên dữ liệu thị trường Mỹ.',
  },
  {
    id: 'trinity',
    kind: 'paper',
    author: 'Philip Cooley, Carl Hubbard & Daniel Walz',
    title: 'Retirement Savings: Choosing a Withdrawal Rate That Is Sustainable ("Trinity Study")',
    year: 'AAII Journal, 1998',
    note: 'Kiểm tra tỷ lệ rút tiền bền vững trên nhiều giai đoạn 15–30 năm của thị trường Mỹ.',
  },
  // ---- Dữ liệu và văn bản chính thức ----
  {
    id: 'gso',
    kind: 'data',
    author: 'Cục Thống kê, Bộ Tài chính (trước tháng 3/2025 là Tổng cục Thống kê)',
    title: 'Chỉ số giá tiêu dùng (CPI) và số liệu GDP Việt Nam',
    note: 'Nguồn chính thức về lạm phát và tăng trưởng kinh tế của Việt Nam.',
    url: 'https://www.nso.gov.vn',
  },
  {
    id: 'sbv',
    kind: 'data',
    author: 'Ngân hàng Nhà nước Việt Nam',
    title: 'Lãi suất điều hành, tỷ giá trung tâm, danh sách tổ chức tín dụng được cấp phép',
    note: 'Dùng để tra cứu lãi suất, tỷ giá và kiểm tra tổ chức có được phép hoạt động hay không.',
    url: 'https://www.sbv.gov.vn',
  },
  {
    id: 'div',
    kind: 'data',
    author: 'Ngân hàng Nhà nước Việt Nam',
    title: 'Thông tư 05/2026/TT-NHNN về hạn mức trả tiền bảo hiểm',
    year: '2026',
    note: 'Hạn mức bảo hiểm tiền gửi tối đa 350 triệu đồng (gồm gốc và lãi) cho một người tại một tổ chức tham gia bảo hiểm tiền gửi, áp dụng từ 13/7/2026, thay mức 125 triệu của Quyết định 32/2021/QĐ-TTg.',
    url: 'https://www.div.gov.vn',
  },
  {
    id: 'ssc',
    kind: 'data',
    author: 'Uỷ ban Chứng khoán Nhà nước',
    title: 'Danh sách công ty chứng khoán, công ty quản lý quỹ được cấp phép',
    note: 'Nơi kiểm tra giấy phép trước khi mở tài khoản hoặc mua chứng chỉ quỹ.',
    url: 'https://www.ssc.gov.vn',
  },
  {
    id: 'hose',
    kind: 'data',
    author: 'Sở Giao dịch Chứng khoán TP. Hồ Chí Minh (HOSE)',
    title: 'Dữ liệu chỉ số VN-Index và quy chế giao dịch',
    note: 'VN-Index đóng cửa năm 2022 ở 1.007,09 điểm, giảm 32,78% so với cuối năm 2021. Biên độ giao dịch cổ phiếu trên HOSE là ±7%.',
    url: 'https://www.hsx.vn',
  },
  {
    id: 'tt111',
    kind: 'data',
    author: 'Quốc hội; Bộ Tài chính',
    title: 'Luật Thuế thu nhập cá nhân số 109/2025/QH15 và Thông tư 111/2013/TT-BTC',
    year: '2025',
    note: 'Thuế 0,1% trên giá trị mỗi lần chuyển nhượng chứng khoán của cá nhân, theo Thông tư 111/2013/TT-BTC. Từ 1/7/2026 áp dụng Luật Thuế thu nhập cá nhân mới (109/2025/QH15); hãy kiểm tra văn bản hiện hành trước khi tính thuế.',
  },
  {
    id: 'luat-bh',
    kind: 'data',
    author: 'Quốc hội',
    title: 'Luật Kinh doanh bảo hiểm số 08/2022/QH15',
    year: '2022',
    note: 'Quy định thời gian cân nhắc 21 ngày với hợp đồng bảo hiểm có thời hạn trên một năm.',
  },
]

export const sourceById: Record<string, Source> = Object.fromEntries(sources.map((s) => [s.id, s]))
