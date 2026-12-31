// Ảnh tư liệu lấy từ nguồn mở, hiển thị trong bài học kèm tác giả và giấy phép.

export interface Photo {
  /** Đường dẫn tới tệp trong thư mục public/photos */
  src: string
  alt: string
  caption: string
  /** Tác giả hoặc nơi lưu giữ */
  credit: string
  license: string
  /** Trang gốc của ảnh */
  sourceUrl: string
}

/** lessonId → ảnh tư liệu của bài */
export const photos: Record<string, Photo[]> = {}
