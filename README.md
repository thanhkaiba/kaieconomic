# KaiEconomic

Ứng dụng web học kiến thức **kinh tế, dòng tiền, quản lý tiền và đầu tư** cho người không chuyên.
Mỗi bài học có một hình minh hoạ động, ví dụ bằng tiền Việt, câu hỏi kiểm tra và nguồn sách để đọc thêm.

Toàn bộ chạy trên trình duyệt, không cần máy chủ, không cần đăng nhập. Tiến độ học lưu ngay trên máy của người dùng.

## Có gì trong app

- **30 bài học, 6 chặng**: Kinh tế quanh ta · Dòng tiền cá nhân · Quản lý tiền · Đầu tư căn bản · Tâm lý và cạm bẫy · Lập kế hoạch.
- **30 hình minh hoạ động** tự vẽ bằng SVG, mỗi bài một hình. Ba hình cho phép tương tác (lãi suất, cung cầu, đòn bẩy). Có nút "Xem lại", và tự tắt chuyển động nếu máy bật chế độ giảm chuyển động.
- **8 công cụ tính**: lãi kép, ngân sách 50/30/20, quỹ khẩn cấp, lạm phát, khoản vay (trả góp đều, gốc đều, lãi phẳng), mục tiêu tiết kiệm, tự do tài chính, kiểm tra sức khoẻ tài chính.
- **Ôn tập** ngẫu nhiên, **từ điển** 50 thuật ngữ, điểm kinh nghiệm và chuỗi ngày học.
- **Trang nguồn tham khảo**: sách, nghiên cứu gốc, văn bản và số liệu chính thức. Mỗi bài cũng ghi nguồn ở cuối bài.
- Giao diện sáng và tối, dùng tốt trên điện thoại.

## Chạy thử

Cần Node.js 20.19 trở lên (hoặc 22.12 trở lên).

```bash
npm install
npm run dev        # mở http://localhost:5173
npm test           # kiểm tra các công thức tài chính
npm run build      # tạo bản phát hành trong thư mục dist/
npm run preview    # xem thử bản phát hành
```

Bản build dùng đường dẫn tương đối và `HashRouter`, nên có thể đặt thư mục `dist/` lên bất kỳ dịch vụ
lưu trữ tĩnh nào (GitHub Pages, Netlify, Cloudflare Pages…) mà không cần cấu hình thêm.

## Cấu trúc

```
src/
  data/
    modules/      Nội dung 30 bài học (m1 … m6)
    extras.ts     Hình minh hoạ và nguồn của từng bài
    sources.ts    Danh mục sách, nghiên cứu, số liệu
    photos.ts     Ảnh tư liệu kèm tác giả và giấy phép (tuỳ chọn)
    glossary.ts   Từ điển thuật ngữ
  scenes/         Hình minh hoạ động (SVG + CSS)
  tools/          Các công cụ tính
  lib/
    finance.ts    Công thức tài chính (có kiểm thử trong finance.test.ts)
    store.ts      Lưu tiến độ vào localStorage
  components/     Biểu đồ, câu hỏi, thành phần giao diện
  pages/          Các trang
```

## Thêm nội dung

**Thêm bài học**: thêm một mục `Lesson` vào tệp chặng tương ứng trong `src/data/modules/`, rồi khai báo
hình và nguồn cho bài đó trong `src/data/extras.ts`. TypeScript sẽ báo lỗi nếu nhắc tới một hình hay
công cụ không tồn tại.

**Thêm hình minh hoạ**: viết một component trong `src/scenes/`, đăng ký trong `src/scenes/index.tsx` và
thêm tên vào `SceneId` ở `src/data/extras.ts`. Khung vẽ là 360 × 200, các lớp chuyển động có sẵn trong
`src/scenes/scenes.css` (`pop`, `rise`, `draw`, `grow-y`, `fly`…).

**Thêm ảnh tư liệu**: đặt ảnh vào `public/photos/` và khai báo trong `src/data/photos.ts` theo mã bài học.
Mỗi ảnh bắt buộc ghi tác giả, giấy phép và đường dẫn tới trang gốc. Chỉ dùng ảnh thuộc phạm vi công cộng
hoặc có giấy phép cho phép dùng lại (ví dụ Creative Commons).

## Quy ước tính toán

- Lãi suất nhập theo năm, ghép lãi hằng tháng (lãi tháng = lãi năm ÷ 12).
- Khoản góp thêm được tính vào cuối mỗi tháng.
- Số liệu thị trường và quy định pháp luật trong bài học được ghi kèm năm và nguồn; hãy kiểm tra lại
  trước khi dùng vì chúng thay đổi theo thời gian.

## Lưu ý

Nội dung nhằm mục đích giáo dục, không phải lời khuyên đầu tư hay tư vấn tài chính cá nhân.
Lợi nhuận trong quá khứ không bảo đảm cho tương lai. Với quyết định lớn, hãy hỏi thêm người có chuyên môn.

Hình minh hoạ trong app do dự án tự vẽ. Tên sách và tác giả được trích dẫn để người học tìm đọc bản gốc.
