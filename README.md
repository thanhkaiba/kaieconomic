# KaiEconomic

Ứng dụng điện thoại để học kiến thức **kinh tế, dòng tiền, quản lý tiền và đầu tư** cho người không chuyên.
Mỗi bài học có một hình minh hoạ động, ví dụ bằng tiền Việt, câu hỏi kiểm tra và nguồn sách để đọc thêm.

App được làm dưới dạng PWA (ứng dụng web cài được): cài lên màn hình chính của Android hoặc iPhone, chạy toàn màn hình
và dùng được khi không có mạng. Không cần máy chủ, không cần đăng nhập. Tiến độ học lưu ngay trên máy của người dùng.

## Có gì trong app

- **30 bài học, 6 chặng**: Kinh tế quanh ta · Dòng tiền cá nhân · Quản lý tiền · Đầu tư căn bản · Tâm lý và cạm bẫy · Lập kế hoạch.
- **30 hình minh hoạ động** tự vẽ bằng SVG, mỗi bài một hình, cùng 6 ảnh tư liệu lịch sử có ghi nguồn. Ba hình cho phép tương tác (lãi suất, cung cầu, đòn bẩy). Có nút "Xem lại", và tự tắt chuyển động nếu máy bật chế độ giảm chuyển động.
- **8 công cụ tính**: lãi kép, ngân sách 50/30/20, quỹ khẩn cấp, lạm phát, khoản vay (trả góp đều, gốc đều, lãi phẳng), mục tiêu tiết kiệm, tự do tài chính, kiểm tra sức khoẻ tài chính.
- **Ôn tập** ngẫu nhiên, **từ điển** 50 thuật ngữ, điểm kinh nghiệm và chuỗi ngày học.
- **Trang nguồn tham khảo**: sách, nghiên cứu gốc, văn bản và số liệu chính thức. Mỗi bài cũng ghi nguồn ở cuối bài.
- Giao diện thiết kế cho điện thoại: thanh điều hướng ở đáy, vùng chạm lớn, tránh tai thỏ và thanh cử chỉ, có rung nhẹ khi trả lời
  câu hỏi, giao diện sáng và tối. Trên máy tính, app hiện thành một cột ở giữa màn hình.
- Cài được lên màn hình chính và chạy ngoại tuyến sau lần mở đầu tiên.

## Cài lên điện thoại

App cần được đặt trên một địa chỉ HTTPS (xem phần "Chạy thử" để tạo bản phát hành). Sau khi mở địa chỉ đó trên điện thoại:

- **Android (Chrome)**: bấm nút "Cài ứng dụng" ở trang chủ, hoặc mở menu trình duyệt rồi chọn "Cài đặt ứng dụng".
- **iPhone (Safari)**: bấm nút Chia sẻ rồi chọn "Thêm vào Màn hình chính".

Từ lần mở thứ hai, app chạy được cả khi không có mạng. Khi có bản mới, app tự cập nhật ở lần mở kế tiếp có mạng.

## Bản Android (APK)

Thư mục `android/` là dự án Android tạo bằng Capacitor: bọc bản build trong `dist/` vào một WebView, mọi tệp nằm sẵn trong APK
nên app chạy không cần mạng. Cần JDK 21 và Android SDK (platform 36, build-tools 36), biến môi trường `ANDROID_HOME` trỏ tới SDK.

```bash
npm install
npm run apk        # build web, đồng bộ sang android/, tạo APK
# Kết quả: android/app/build/outputs/apk/debug/app-debug.apk
```

Đây là bản "debug", ký bằng khoá tạm của máy build: cài trực tiếp lên máy Android được (cần cho phép cài từ nguồn ngoài),
nhưng chưa dùng để đưa lên Google Play. Muốn phát hành chính thức cần tạo khoá ký riêng và build bản release.
Bản Android yêu cầu Android 7.0 trở lên; nút Back lùi một trang, ở trang chủ thì thu app về nền.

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
    pwa.ts        Cài app, trạng thái mạng, đăng ký service worker
    native.ts     Phần riêng cho bản Android: nút Back, màu thanh trạng thái
  sw.template.js  Khuôn mẫu service worker; vite.config.ts điền danh sách tệp lúc build
  components/     Biểu đồ, câu hỏi, thành phần giao diện
  pages/          Các trang
android/          Dự án Android (Capacitor); cấu hình ở capacitor.config.ts
public/
  manifest.webmanifest   Khai báo app (tên, biểu tượng, màu, lối tắt)
  icons/                 Biểu tượng app
  photos/                Ảnh tư liệu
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

Hình minh hoạ động trong app do dự án tự vẽ. Tên sách và tác giả được trích dẫn để người học tìm đọc bản gốc.

Sáu ảnh tư liệu trong `public/photos/` lấy từ Wikimedia Commons, thuộc phạm vi công cộng hoặc có giấy phép CC0 / CC BY-SA.
Tác giả, giấy phép và đường dẫn gốc của từng ảnh ghi trong `src/data/photos.ts`, hiện ngay dưới ảnh và ở trang Nguồn tham khảo.
Ảnh siêu lạm phát Đức 1923 dùng giấy phép CC BY-SA 3.0 DE (Bundesarchiv, Bild 102-00104 / Pahl, Georg): khi dùng lại phải ghi công
và giữ nguyên giấy phép.
