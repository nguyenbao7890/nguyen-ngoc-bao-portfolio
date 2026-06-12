# Portfolio AI-Native Web Builder - Nguyen Ngoc Bao

Đây là website portfolio tiếng Việt để ứng tuyển vị trí AI-Native Web Builder. Portfolio tập trung vào 3 yêu cầu chính:

1. Tối thiểu 3 website đã deploy thực tế.
2. Mỗi dự án có URL và GitHub repo riêng.
3. Mỗi dự án có mô tả chi tiết về cách ứng dụng AI trong quá trình thực hiện, đồng thời nêu rõ các kỹ năng thủ công như UI/UX, Planning, Git/GitHub và deploy.

## Cách chạy local trong VS Code

Cách 1: dùng Live Server

1. Mở folder này bằng VS Code.
2. Mở `index.html`.
3. Click chuột phải → `Open with Live Server`.

Cách 2: dùng Python server

```bash
python -m http.server 5500
```

Sau đó mở:

```text
http://localhost:5500
```

## Cách thay ảnh cá nhân

1. Chuẩn bị ảnh cá nhân, ưu tiên ảnh chân dung rõ mặt.
2. Đặt vào thư mục `assets`.
3. Đổi tên thành `profile-photo.jpg`.
4. Trong `index.html`, tìm dòng:

```html
<img src="assets/profile-placeholder.svg" alt="Khu vực đặt ảnh cá nhân của Nguyen Ngoc Bao" />
```

5. Đổi thành:

```html
<img src="assets/profile-photo.jpg" alt="Ảnh cá nhân Nguyen Ngoc Bao" />
```

## Cách thay ảnh dự án

Hiện tại 3 ảnh dự án là ảnh minh họa SVG. Nên thay bằng screenshot thật trước khi gửi nhà tuyển dụng.

Tên ảnh gợi ý:

- `assets/vocafox-screenshot.png`
- `assets/biology-screenshot.png`
- `assets/quaquyt-screenshot.png`

Sau đó sửa đường dẫn ảnh trong `index.html`.

## Cách deploy Netlify

1. Đăng nhập Netlify.
2. Chọn `Add new site` → `Deploy manually`.
3. Kéo thả toàn bộ folder này lên Netlify.
4. Copy URL sau khi deploy.
5. Dán URL đó vào CV tại dòng Portfolio.

## Lưu ý trước khi nộp

- Không để nút chết.
- Kiểm tra 3 link website live.
- Kiểm tra 3 link GitHub repo.
- Thay ảnh cá nhân nếu muốn portfolio chuyên nghiệp hơn.
- Thay ảnh minh họa bằng screenshot thật của dự án.
- Đọc lại phần mô tả AI để chắc chắn đúng với cách bạn thực sự đã làm.
