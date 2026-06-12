# VocaFox English

Website học tiếng Anh cho học sinh lớp 9 và ôn thi chuyển cấp vào lớp 10.

- Website: https://vocafox-english.onrender.com/
- GitHub: https://github.com/nguyenbao7890/VocaFox-English

## Mục tiêu dự án

VocaFox English được xây dựng để giúp học sinh lớp 9 ôn tập tiếng Anh theo lộ trình rõ ràng: học từ vựng, ôn ngữ pháp, luyện đề, theo dõi tiến độ và hỏi trợ lý FoxieAI khi chưa hiểu bài.

## Chức năng chính

- Landing page giới thiệu nền tảng.
- Đăng ký / đăng nhập bằng Supabase Auth.
- Phân vai học sinh, giáo viên và admin.
- Dashboard học tập.
- Unit học liệu lớp 9.
- Luyện đề và bài tập thực hành.
- Theo dõi tiến độ học tập bằng biểu đồ.
- FoxieAI hỗ trợ chat và giải thích câu hỏi.

## Tech stack

- React 19
- TypeScript
- Vite
- Express
- Supabase
- Google GenAI / Gemini API
- Recharts
- Render

## Cách ứng dụng AI trong dự án

AI được dùng ở hai lớp:

1. Trong sản phẩm: FoxieAI hỗ trợ trả lời câu hỏi học tập và giải thích lỗi sai.
2. Trong quá trình phát triển: ChatGPT/Claude/Cursor hỗ trợ phân tích yêu cầu, tạo outline học liệu, thiết kế prompt, gợi ý component, debug TypeScript/API và review giao diện.

## Phần tự thực hiện thủ công

- Xác định đối tượng học sinh lớp 9.
- Thiết kế flow học tập và cấu trúc chức năng.
- Sắp xếp UI, CTA, responsive layout.
- Kiểm tra nội dung, logic bài tập và deploy.
