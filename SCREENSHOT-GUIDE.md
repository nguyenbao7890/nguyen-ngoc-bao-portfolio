# Hướng dẫn thêm screenshot thật vào portfolio

Portfolio hiện có ảnh minh họa để bố cục không bị trống. Trước khi nộp, bạn nên thay bằng ảnh thật từ 3 website đã deploy.

## Cách chụp ảnh trên Windows

1. Mở website cần chụp.
2. Bấm `Windows + Shift + S`.
3. Chọn vùng giao diện đẹp nhất.
4. Lưu ảnh vào folder `assets`.

## Tên file nên dùng

- VocaFox English: `vocafox-screenshot.png`
- Biology Learning: `biology-screenshot.png`
- Nhật Ký Quả Quýt: `quaquyt-screenshot.png`

## Cách sửa trong HTML

Trong `index.html`, tìm:

```html
assets/vocafox-preview.svg
assets/biology-preview.svg
assets/quaquyt-preview.svg
```

Đổi thành:

```html
assets/vocafox-screenshot.png
assets/biology-screenshot.png
assets/quaquyt-screenshot.png
```

## Nên chụp phần nào?

- Với VocaFox: chụp landing page hoặc dashboard có FoxieAI/progress.
- Với Biology Learning: chụp landing page hoặc dashboard bài học/quiz.
- Với Nhật Ký Quả Quýt: chụp phần story/journal có giao diện đẹp nhất.
