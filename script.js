const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');
const themeToggle = document.querySelector('.theme-toggle');
const languageToggle = document.querySelector('.language-toggle');
const copyPhoneButton = document.querySelector('[data-copy-phone]');

const i18n = {
  en: {
    title: 'Nguyen Ngoc Bao | AI-assisted Frontend / Web Builder Portfolio',
    description: "Nguyen Ngoc Bao's AI-assisted Frontend / Web Builder portfolio: three deployed websites with live URLs, project-specific GitHub repositories, detailed website-building processes, AI-assisted workflow, UI/UX, planning, Git/GitHub, testing, and deployment.",
    copySuccess: 'Phone number copied',
    languageLabel: 'Switch to Vietnamese'
  },
  vi: {
    title: 'Nguyen Ngoc Bao | Portfolio AI-assisted Frontend / Web Builder',
    description: 'Portfolio AI-assisted Frontend / Web Builder của Nguyen Ngoc Bao: ba website đã triển khai, live URL, GitHub repository riêng cho từng dự án, quy trình xây dựng website, workflow có AI hỗ trợ, UI/UX, lập kế hoạch, Git/GitHub, kiểm thử và triển khai.',
    copySuccess: 'Đã sao chép SĐT',
    languageLabel: 'Chuyển sang tiếng Anh',
    translations: {
      "Projects": "Dự án",
      "AI Workflow": "Quy trình AI",
      "Skills": "Kỹ năng",
      "Contact": "Liên hệ",
      "AI-assisted Frontend / Web Builder": "AI-assisted Frontend / Web Builder",
      "With a background in Educational Technology, I focus on digital learning experience design, multimedia communication, and basic web development. This portfolio is not only a collection of links. It explains how I planned, designed, developed, tested, and deployed each website, and how I used AI tools to speed up the process while still making my own product, UI/UX, content, and technical decisions.": "Với nền tảng Công nghệ Giáo dục, tôi tập trung vào thiết kế trải nghiệm học tập số, truyền thông đa phương tiện và phát triển web cơ bản. Portfolio này không chỉ là một danh sách đường link, mà giải thích cách tôi lên kế hoạch, thiết kế, phát triển, kiểm thử, triển khai từng website và cách tôi dùng AI để tăng tốc quy trình nhưng vẫn tự đưa ra quyết định về sản phẩm, UI/UX, nội dung và kỹ thuật.",
      "View Websites": "Xem website",
      "See My Build Process": "Xem quy trình xây dựng",
      "Call: 0975457725": "Gọi: 0975457725",
      "✓ 3 live websites": "✓ 3 website đã triển khai",
      "✓ Project URLs": "✓ Link dự án",
      "✓ GitHub repositories": "✓ Repository GitHub",
      "✓ AI + UI/UX + Planning": "✓ AI + UI/UX + Lập kế hoạch",
      "AI-assisted Frontend / Web Builder / Educational Technology Graduate": "AI-assisted Frontend / Web Builder / Cử nhân Công nghệ Giáo dục",
      "Email:": "Email:",
      "Phone:": "Điện thoại:",
      "Location:": "Địa điểm:",
      "Hanoi, Vietnam": "Hà Nội, Việt Nam",
      "What this portfolio demonstrates": "Portfolio này thể hiện điều gì",
      "Not just project links — a clear explanation of how each website was built.": "Không chỉ là link dự án — mà là phần giải thích rõ cách từng website được xây dựng.",
      "Each project includes a deployed website, a project-specific GitHub repository, a product overview, key features, code structure, my role, the AI-assisted steps, and the manual decisions I made in UI/UX, planning, content structure, testing, Git/GitHub, and deployment.": "Mỗi dự án gồm website đã triển khai, repository GitHub riêng, tổng quan sản phẩm, tính năng chính, cấu trúc code, vai trò của tôi, các bước có AI hỗ trợ và những quyết định thủ công về UI/UX, lập kế hoạch, cấu trúc nội dung, kiểm thử, Git/GitHub và triển khai.",
      "What recruiters can review": "Nhà tuyển dụng có thể xem gì",
      "Open each live website directly in the browser.": "Mở trực tiếp từng website đã triển khai trên trình duyệt.",
      "Review the GitHub repository for each project instead of a general GitHub profile only.": "Xem repository GitHub riêng của từng dự án thay vì chỉ xem một profile GitHub tổng quát.",
      "Understand how AI was used in requirement analysis, ideation, prompt writing, coding support, debugging, content review, and UX improvement.": "Hiểu cách AI được dùng trong phân tích yêu cầu, lên ý tưởng, viết prompt, hỗ trợ code, debug, rà soát nội dung và cải thiện UX.",
      "See the non-AI skills behind the work: UI/UX design, planning, information architecture, content organization, testing, and deployment.": "Thấy các kỹ năng không phụ thuộc vào AI phía sau sản phẩm: thiết kế UI/UX, lập kế hoạch, kiến trúc thông tin, tổ chức nội dung, kiểm thử và triển khai.",
      "Deployed projects": "Dự án đã triển khai",
      "Three real websites with live URLs and GitHub repositories": "Ba website thật có live URL và repository GitHub",
      "These are the three main products for portfolio/code review. Each one shows a different part of my website-building process: learning design, interface structure, AI-assisted development, testing, and deployment.": "Đây là ba sản phẩm chính để xem portfolio và review code. Mỗi dự án thể hiện một phần khác nhau trong quy trình xây dựng website của tôi: thiết kế học tập, cấu trúc giao diện, phát triển có AI hỗ trợ, kiểm thử và triển khai.",
      "Project 01": "Dự án 01",
      "English learning platform": "Nền tảng học tiếng Anh",
      "A web platform for Grade 9 students to learn English and prepare for the Grade 10 entrance exam. The product is designed around learning units, vocabulary and grammar practice, mock exams, progress tracking, and FoxieAI as a study assistant.": "Một nền tảng web giúp học sinh lớp 9 học tiếng Anh và chuẩn bị cho kỳ thi vào lớp 10. Sản phẩm được thiết kế xoay quanh các unit bài học, luyện từ vựng và ngữ pháp, đề thi thử, theo dõi tiến độ và FoxieAI như một trợ lý học tập.",
      "Open live website": "Mở website live",
      "View project repository": "Xem repository dự án",
      "Read build process": "Đọc quy trình xây dựng",
      "Project 02": "Dự án 02",
      "Grade 10 Biology learning website": "Website học Sinh học lớp 10",
      "Biology Learning Website": "Website học Sinh học",
      "A Grade 10 Biology learning website focused on presenting lessons in a structured, visual, and student-friendly way. It includes learning content, quizzes, dashboard-oriented navigation, role-based pages, and BiopetAI as a learning assistant in the interface.": "Một website học Sinh học lớp 10 tập trung trình bày bài học theo cách có cấu trúc, trực quan và thân thiện với học sinh. Website có nội dung học tập, quiz, điều hướng dạng dashboard, trang theo vai trò và BiopetAI như một trợ lý học tập trong giao diện.",
      "Project 03": "Dự án 03",
      "Digital journal and storytelling website": "Website nhật ký số và kể chuyện",
      "Nhat Ky Qua Quyt": "Nhật Ký Quả Quýt",
      "A personal digital journal and storytelling website focused on emotional reading experience, content flow, lightweight interaction, audio, EQ test, status feed, and seasonal content. This project demonstrates UI/UX thinking, content planning, and turning an abstract idea into a structured web experience.": "Một website nhật ký số và kể chuyện cá nhân, tập trung vào trải nghiệm đọc giàu cảm xúc, luồng nội dung, tương tác nhẹ, âm thanh, bài test EQ, status feed và nội dung theo mùa. Dự án này thể hiện tư duy UI/UX, lập kế hoạch nội dung và cách biến một ý tưởng trừu tượng thành trải nghiệm web có cấu trúc.",
      "Project case studies": "Case study dự án",
      "Detailed website-building process and AI usage": "Quy trình xây dựng website và cách sử dụng AI",
      "This section is written for portfolio/code review. It explains the product goal, planning decisions, development process, AI-assisted workflow, and the manual work I handled myself.": "Phần này được viết để phục vụ portfolio và review code. Nó giải thích mục tiêu sản phẩm, quyết định lập kế hoạch, quy trình phát triển, workflow có AI hỗ trợ và phần việc thủ công tôi tự xử lý.",
      "VocaFox English — English learning platform for Grade 9 students": "VocaFox English — nền tảng học tiếng Anh cho học sinh lớp 9",
      "Live website: vocafox-english.onrender.com · Repository: VocaFox-English": "Website live: vocafox-english.onrender.com · Repository: VocaFox-English",
      "Product goal": "Mục tiêu sản phẩm",
      "Grade 9 students need a structured place to study English and prepare for the Grade 10 entrance exam. I designed VocaFox as a learning flow rather than a simple content website: students can enter the platform, choose units, practice vocabulary and grammar, take mock exams, review progress, and ask FoxieAI when they need explanations.": "Học sinh lớp 9 cần một nơi học tiếng Anh có cấu trúc để chuẩn bị cho kỳ thi vào lớp 10. Tôi thiết kế VocaFox như một luồng học tập thay vì chỉ là website nội dung đơn giản: học sinh có thể vào nền tảng, chọn unit, luyện từ vựng và ngữ pháp, làm đề thi thử, xem tiến độ và hỏi FoxieAI khi cần giải thích.",
      "Key features": "Tính năng chính",
      "Landing page explaining the learning product and its value.": "Landing page giới thiệu sản phẩm học tập và giá trị của nó.",
      "Authentication with Supabase Auth and user roles for student, teacher, and admin experiences.": "Xác thực bằng Supabase Auth và phân vai trò cho trải nghiệm học sinh, giáo viên và admin.",
      "Main tabs such as dashboard, units, exams, practice, progress, teacher, and admin.": "Các tab chính như dashboard, unit, đề thi, luyện tập, tiến độ, giáo viên và admin.",
      "Learning content organized by Grade 9 English units, vocabulary, grammar, practice tasks, and mock exams.": "Nội dung học được tổ chức theo unit tiếng Anh lớp 9, từ vựng, ngữ pháp, bài luyện tập và đề thi thử.",
      "Progress tracking for learning history, completed units, study time, and performance.": "Theo dõi tiến độ gồm lịch sử học, unit đã hoàn thành, thời gian học và hiệu suất.",
      "FoxieAI for study chat and question explanations after practice or exams.": "FoxieAI hỗ trợ chat học tập và giải thích câu hỏi sau luyện tập hoặc thi thử.",
      "Build process": "Quy trình xây dựng",
      "Requirement analysis:": "Phân tích yêu cầu:",
      "defined the target users as Grade 9 students preparing for entrance exams and listed the learning problems they face: scattered materials, lack of practice structure, and limited feedback after exercises.": "xác định người dùng mục tiêu là học sinh lớp 9 chuẩn bị thi vào lớp 10 và liệt kê các vấn đề học tập: tài liệu phân tán, thiếu cấu trúc luyện tập và ít phản hồi sau bài làm.",
      "Product planning:": "Lập kế hoạch sản phẩm:",
      "divided the product into learning units, practice, exams, progress, teacher/admin management, and AI support instead of building one long static page.": "chia sản phẩm thành unit học, luyện tập, đề thi, tiến độ, quản lý giáo viên/admin và hỗ trợ AI thay vì xây một trang tĩnh dài.",
      "UI/UX structure:": "Cấu trúc UI/UX:",
      "planned a dashboard-based interface so students can move quickly between learning, practicing, checking results, and asking questions.": "lên cấu trúc giao diện dạng dashboard để học sinh chuyển nhanh giữa học, luyện tập, xem kết quả và đặt câu hỏi.",
      "Frontend development:": "Phát triển frontend:",
      "built the interface with React, TypeScript, and Vite, then separated repeated UI parts into components.": "xây dựng giao diện bằng React, TypeScript và Vite, sau đó tách các phần UI lặp lại thành component.",
      "Backend and data:": "Backend và dữ liệu:",
      "used Express and Supabase for authentication, data flow, and server-side API handling.": "dùng Express và Supabase cho xác thực, luồng dữ liệu và xử lý API phía server.",
      "AI integration:": "Tích hợp AI:",
      "connected the learning assistant flow with Google GenAI/Gemini-related API handling for chat and explanation features.": "kết nối luồng trợ lý học tập với xử lý API Google GenAI/Gemini cho tính năng chat và giải thích.",
      "Testing and deployment:": "Kiểm thử và triển khai:",
      "checked user flows, button links, responsive layout, API behavior, and deployed the website on Render.": "kiểm tra luồng người dùng, link nút bấm, responsive layout, hành vi API và triển khai website lên Render.",
      "Code structure I can explain in review": "Cấu trúc code tôi có thể giải thích khi review",
      ": coordinates user state, tabs, exams, AI chat, and learning progress.": ": điều phối trạng thái người dùng, tab, đề thi, chat AI và tiến độ học.",
      ": contains UI areas such as Header, Dashboard, Units, Exams, Practice, Progress, Teacher, Admin, and AIChatBox.": ": chứa các khu vực UI như Header, Dashboard, Units, Exams, Practice, Progress, Teacher, Admin và AIChatBox.",
      ": stores learning and exam-related data used by the interface.": ": lưu dữ liệu học tập và đề thi được giao diện sử dụng.",
      ": handles Express server logic, Supabase connection, and Google GenAI/Gemini-related requests.": ": xử lý logic server Express, kết nối Supabase và request liên quan Google GenAI/Gemini.",
      "How I used AI tools": "Cách tôi sử dụng công cụ AI",
      "Learning requirement breakdown:": "Phân rã yêu cầu học tập:",
      "used AI to break Grade 9 English learning into vocabulary, grammar, unit learning, mock exams, error review, and progress tracking.": "dùng AI để chia việc học tiếng Anh lớp 9 thành từ vựng, ngữ pháp, học theo unit, thi thử, xem lỗi và theo dõi tiến độ.",
      "Content planning:": "Lập kế hoạch nội dung:",
      "used AI to draft page sections, learning-unit structure, feature descriptions, sample practice formats, and explanation patterns.": "dùng AI để phác thảo section trang, cấu trúc unit học, mô tả tính năng, mẫu luyện tập và cách giải thích.",
      "Prompt design for FoxieAI:": "Thiết kế prompt cho FoxieAI:",
      "designed the assistant direction so it behaves like a supportive English tutor, gives concise explanations, and stays aligned with exam preparation.": "thiết kế định hướng trợ lý để hoạt động như gia sư tiếng Anh hỗ trợ học sinh, giải thích ngắn gọn và bám sát mục tiêu ôn thi.",
      "Coding support:": "Hỗ trợ code:",
      "used ChatGPT/Claude/Cursor to support component structure, TypeScript debugging, state flow, API request handling, localStorage logic, and responsive UI issues.": "dùng ChatGPT/Claude/Cursor hỗ trợ cấu trúc component, debug TypeScript, luồng state, xử lý API request, logic localStorage và lỗi responsive UI.",
      "Output review:": "Rà soát đầu ra:",
      "checked AI outputs manually, rewrote unnatural wording, adjusted learning explanations, and added fallbacks where AI/API behavior could fail.": "tự kiểm tra output của AI, viết lại câu chữ chưa tự nhiên, chỉnh giải thích học tập và thêm phương án dự phòng khi AI/API có thể lỗi.",
      "Manual work and decisions": "Phần việc và quyết định thủ công",
      "Defined the product direction for Grade 9 students preparing for the Grade 10 entrance exam.": "Xác định hướng sản phẩm cho học sinh lớp 9 chuẩn bị thi vào lớp 10.",
      "Designed the learning flow: learn unit → practice → take exam → review mistakes → ask AI.": "Thiết kế luồng học: học unit → luyện tập → làm đề → xem lỗi → hỏi AI.",
      "Organized layout hierarchy, cards, CTA placement, color rhythm, and responsive behavior.": "Tổ chức phân cấp layout, card, vị trí CTA, nhịp màu và hành vi responsive.",
      "Reviewed content quality, English/Vietnamese wording, and learning logic.": "Rà soát chất lượng nội dung, cách diễn đạt Anh/Việt và logic học tập.",
      "Managed Git/GitHub repository, deployed to Render, and tested the live URL after deployment.": "Quản lý repository Git/GitHub, triển khai lên Render và kiểm tra live URL sau khi deploy.",
      "Biology Learning Website — Grade 10 Biology learning website": "Website học Sinh học — website học Sinh học lớp 10",
      "Live website: biology-learning.onrender.com · Repository: Biology-Learning": "Website live: biology-learning.onrender.com · Repository: Biology-Learning",
      "Grade 10 Biology includes many abstract concepts. If the content is presented as long text only, students may find it difficult to follow. I built this website as a digital learning prototype that turns Biology content into structured chapters, lessons, quizzes, dashboards, and a learning assistant interface.": "Sinh học lớp 10 có nhiều khái niệm trừu tượng. Nếu chỉ trình bày bằng đoạn văn dài, học sinh có thể khó theo dõi. Tôi xây website này như một prototype học tập số, chuyển nội dung Sinh học thành chương, bài học, quiz, dashboard và giao diện trợ lý học tập có cấu trúc.",
      "Landing page for introducing the Biology learning product.": "Landing page giới thiệu sản phẩm học Sinh học.",
      "Login flow and dashboard access.": "Luồng đăng nhập và truy cập dashboard.",
      "Role-based navigation using page mapping for different user types.": "Điều hướng theo vai trò bằng page mapping cho các nhóm người dùng khác nhau.",
      "Learning modules, chapter data, lesson structure, quizzes, marketplace-like resources, and student-related data.": "Module học tập, dữ liệu chương, cấu trúc bài học, quiz, tài nguyên dạng marketplace và dữ liệu liên quan đến học sinh.",
      "Consistent dashboard layout for learning and management areas.": "Layout dashboard nhất quán cho khu vực học tập và quản lý.",
      "BiopetAIChat as a learning assistant inside the interface.": "BiopetAIChat là trợ lý học tập bên trong giao diện.",
      "identified the main learning challenge: Biology content needs to be structured visually and broken into smaller, easier-to-follow parts.": "xác định thách thức học tập chính: nội dung Sinh học cần được cấu trúc trực quan và chia thành phần nhỏ dễ theo dõi hơn.",
      "Information architecture:": "Kiến trúc thông tin:",
      "grouped the product into landing page, login/dashboard, lessons, quizzes, role-based pages, and chatbot support.": "nhóm sản phẩm thành landing page, đăng nhập/dashboard, bài học, quiz, trang theo vai trò và hỗ trợ chatbot.",
      "Learning design:": "Thiết kế học tập:",
      "transformed subject content into a web learning flow: choose chapter → read lesson → check understanding → use support tools.": "chuyển nội dung môn học thành luồng học trên web: chọn chương → đọc bài → kiểm tra hiểu bài → dùng công cụ hỗ trợ.",
      "UI/UX design:": "Thiết kế UI/UX:",
      "created a dashboard-oriented layout to reduce confusion and make learning resources easier to access.": "tạo layout định hướng dashboard để giảm rối và giúp tài nguyên học dễ truy cập hơn.",
      "Development:": "Phát triển:",
      "built the frontend with React/JavaScript, structured page components, and prepared backend/server logic.": "xây frontend bằng React/JavaScript, cấu trúc component theo trang và chuẩn bị logic backend/server.",
      "Testing:": "Kiểm thử:",
      "checked page switching, role-based navigation, UI readability, lesson/quiz display, and dashboard consistency.": "kiểm tra chuyển trang, điều hướng theo vai trò, độ dễ đọc UI, hiển thị bài học/quiz và tính nhất quán của dashboard.",
      "Deployment:": "Triển khai:",
      "deployed the website on Render and tested the live link after deployment.": "triển khai website lên Render và kiểm tra live link sau khi deploy.",
      ": manages landing/login/dashboard states, user role, current page, and displayed component.": ": quản lý trạng thái landing/login/dashboard, vai trò người dùng, trang hiện tại và component hiển thị.",
      ": contains the BiopetAI chatbot area.": ": chứa khu vực chatbot BiopetAI.",
      ": contains data files such as chapters, quizzes, marketplace items, students, and landing page data.": ": chứa các file dữ liệu như chương, quiz, item marketplace, học sinh và dữ liệu landing page.",
      ": organizes pages for public, student, parent, admin, and shared experiences.": ": tổ chức các trang cho public, học sinh, phụ huynh, admin và trải nghiệm dùng chung.",
      ": handles backend startup and database connection checks.": ": xử lý khởi động backend và kiểm tra kết nối database.",
      "Learning content analysis:": "Phân tích nội dung học tập:",
      "used AI to break Biology topics into chapters, lessons, learning goals, and quiz-style checks.": "dùng AI để chia chủ đề Sinh học thành chương, bài học, mục tiêu học tập và kiểm tra dạng quiz.",
      "Content transformation:": "Chuyển đổi nội dung:",
      "used AI to rewrite long learning material into shorter web-friendly explanations.": "dùng AI để viết lại tài liệu học dài thành phần giải thích ngắn hơn, phù hợp với web.",
      "Interface ideation:": "Lên ý tưởng giao diện:",
      "used AI to generate layout ideas for dashboards, lesson cards, landing sections, quizzes, and student support areas.": "dùng AI để tạo ý tưởng layout cho dashboard, card bài học, section landing, quiz và khu vực hỗ trợ học sinh.",
      "used AI tools to suggest component separation, page mapping, reusable layout patterns, and React/JavaScript debugging approaches.": "dùng công cụ AI để gợi ý tách component, mapping trang, pattern layout tái sử dụng và cách debug React/JavaScript.",
      "UX review:": "Review UX:",
      "used AI as a reviewer to identify unclear hierarchy, long text, weak microcopy, and confusing learning flow.": "dùng AI như một reviewer để phát hiện phân cấp chưa rõ, chữ quá dài, microcopy yếu và luồng học gây rối.",
      "Defined the e-learning product structure: landing page, dashboard, lessons, quizzes, and chatbot.": "Xác định cấu trúc sản phẩm e-learning: landing page, dashboard, bài học, quiz và chatbot.",
      "Selected how Biology content should be presented to Grade 10 students without overwhelming them.": "Chọn cách trình bày nội dung Sinh học cho học sinh lớp 10 mà không gây quá tải.",
      "Organized learning data, checked navigation logic, and reviewed user states.": "Tổ chức dữ liệu học tập, kiểm tra logic điều hướng và rà soát trạng thái người dùng.",
      "Adjusted UI spacing, colors, responsive layout, and reading experience manually.": "Tự chỉnh spacing UI, màu sắc, responsive layout và trải nghiệm đọc.",
      "Managed Git/GitHub repository, deployed to Render, and verified the deployed website.": "Quản lý repository Git/GitHub, triển khai lên Render và xác minh website đã deploy.",
      "Nhat Ky Qua Quyt — digital journal, storytelling, and emotional experience website": "Nhật Ký Quả Quýt — website nhật ký số, kể chuyện và trải nghiệm cảm xúc",
      "Live website: nhatkyquaquyt.netlify.app · Repository: nhat-ky-qua-quyt": "Website live: nhatkyquaquyt.netlify.app · Repository: nhat-ky-qua-quyt",
      "This project explores digital storytelling and emotional reading experience. The goal was not to create a complex management system, but to turn an abstract personal concept into a structured website with story sections, journal-style content, audio, interaction, EQ test, status feed, and seasonal content.": "Dự án này khám phá kể chuyện số và trải nghiệm đọc giàu cảm xúc. Mục tiêu không phải tạo một hệ thống quản lý phức tạp, mà là biến một ý tưởng cá nhân trừu tượng thành website có cấu trúc với phần câu chuyện, nội dung dạng nhật ký, âm thanh, tương tác, test EQ, status feed và nội dung theo mùa.",
      "Homepage introducing the concept and emotional tone of the project.": "Trang chủ giới thiệu concept và sắc thái cảm xúc của dự án.",
      "Story sections, journal areas, library, status feed, and seasonal content.": "Các phần câu chuyện, khu vực nhật ký, thư viện, status feed và nội dung theo mùa.",
      "AudioPlayer to support a richer reading experience.": "AudioPlayer hỗ trợ trải nghiệm đọc phong phú hơn.",
      "EQTest and JournalModal to create lightweight personal interaction.": "EQTest và JournalModal tạo tương tác cá nhân nhẹ nhàng.",
      "Components such as StorySection, JournalSection, GuidedSection, RightSidebar, SummerInteractive, and AutumnInteractive.": "Các component như StorySection, JournalSection, GuidedSection, RightSidebar, SummerInteractive và AutumnInteractive.",
      "Static/React-style deployment on Netlify.": "Triển khai dạng static/React trên Netlify.",
      "Concept development:": "Phát triển concept:",
      "defined the website as a digital journal and storytelling experience instead of a standard blog.": "định nghĩa website là trải nghiệm nhật ký số và kể chuyện thay vì blog thông thường.",
      "divided the experience into sections: introduction, story, journal, interactive moments, audio, seasonal content, and reflection.": "chia trải nghiệm thành các phần: giới thiệu, câu chuyện, nhật ký, khoảnh khắc tương tác, âm thanh, nội dung theo mùa và phản chiếu.",
      "UI/UX direction:": "Định hướng UI/UX:",
      "planned spacing, reading rhythm, section order, visual tone, and transitions so users can follow the experience naturally.": "lên spacing, nhịp đọc, thứ tự section, tông hình ảnh và chuyển tiếp để người dùng theo dõi trải nghiệm tự nhiên.",
      "Component development:": "Phát triển component:",
      "separated the interface into reusable components such as audio player, story section, EQ test, status feed, and modal.": "tách giao diện thành component tái sử dụng như audio player, story section, EQ test, status feed và modal.",
      "Content organization:": "Tổ chức nội dung:",
      "stored seasonal content in structured data so the website can be maintained and extended more easily.": "lưu nội dung theo mùa trong dữ liệu có cấu trúc để website dễ bảo trì và mở rộng hơn.",
      "tested reading flow, interaction, responsive behavior, and deployed the website on Netlify.": "kiểm tra luồng đọc, tương tác, responsive behavior và triển khai website lên Netlify.",
      ": includes AboutUs, AudioPlayer, EQTest, JournalModal, JournalSection, Library, StatusFeed, StorySection, SummerInteractive, and AutumnInteractive.": ": bao gồm AboutUs, AudioPlayer, EQTest, JournalModal, JournalSection, Library, StatusFeed, StorySection, SummerInteractive và AutumnInteractive.",
      ": stores structured seasonal content for the storytelling experience.": ": lưu nội dung theo mùa có cấu trúc cho trải nghiệm kể chuyện.",
      ": coordinates the main interface sections.": ": điều phối các section chính của giao diện.",
      "and": "và",
      ": prepare the project for data/user interaction expansion.": ": chuẩn bị dự án cho việc mở rộng dữ liệu/tương tác người dùng.",
      "Concept brainstorming:": "Brainstorm concept:",
      "used AI to explore storytelling directions, content sections, emotional tone, and possible user interactions.": "dùng AI để khám phá hướng kể chuyện, section nội dung, tông cảm xúc và các tương tác người dùng có thể có.",
      "Content structure:": "Cấu trúc nội dung:",
      "used AI to turn scattered ideas into a clearer reading flow with beginning, exploration, interaction, and reflection.": "dùng AI để biến các ý tưởng rời rạc thành luồng đọc rõ hơn với mở đầu, khám phá, tương tác và phản chiếu.",
      "UX writing:": "UX writing:",
      "used AI to suggest titles, short descriptions, microcopy, and transition text, then rewrote them manually to keep a natural tone.": "dùng AI để gợi ý tiêu đề, mô tả ngắn, microcopy và câu chuyển tiếp, sau đó tự viết lại để giữ giọng văn tự nhiên.",
      "Component planning:": "Lập kế hoạch component:",
      "used AI to think through how to split the UI into smaller components such as audio, modal, story, and status feed.": "dùng AI để suy nghĩ cách chia UI thành component nhỏ hơn như audio, modal, story và status feed.",
      "Experience review:": "Review trải nghiệm:",
      "used AI to review clarity, section order, CTA visibility, and whether the website felt like a connected experience instead of a long article.": "dùng AI để review độ rõ ràng, thứ tự section, độ nổi bật CTA và xem website có cảm giác là một trải nghiệm liền mạch thay vì một bài viết dài hay không.",
      "Decided the creative concept, emotional direction, and visual style.": "Quyết định concept sáng tạo, hướng cảm xúc và phong cách hình ảnh.",
      "Organized section order, reading rhythm, white space, colors, and imagery.": "Tổ chức thứ tự section, nhịp đọc, khoảng trắng, màu sắc và hình ảnh.",
      "Reviewed and rewrote content so it did not feel machine-generated.": "Rà soát và viết lại nội dung để không tạo cảm giác máy móc.",
      "Adjusted animation, layout, responsive behavior, and mobile experience.": "Chỉnh animation, layout, responsive behavior và trải nghiệm mobile.",
      "Managed Git/GitHub repository, deployed to Netlify, and tested the final live website.": "Quản lý repository Git/GitHub, triển khai lên Netlify và kiểm tra website live cuối cùng.",
      "My AI-assisted website workflow": "Quy trình xây dựng website có AI hỗ trợ",
      "How I build websites with AI support": "Cách tôi xây dựng website với AI hỗ trợ",
      "AI does not replace the full process. I use AI as a productivity tool, while product direction, final decisions, quality control, UI/UX, testing, and deployment remain my responsibility.": "AI không thay thế toàn bộ quy trình. Tôi dùng AI như một công cụ tăng năng suất, còn định hướng sản phẩm, quyết định cuối cùng, kiểm soát chất lượng, UI/UX, kiểm thử và triển khai vẫn là trách nhiệm của tôi.",
      "Understand requirements": "Hiểu yêu cầu",
      "I identify the website goal, target users, required content, user flow, constraints, and success criteria.": "Tôi xác định mục tiêu website, người dùng mục tiêu, nội dung cần có, user flow, ràng buộc và tiêu chí thành công.",
      "Plan the product": "Lập kế hoạch sản phẩm",
      "I use AI to support sitemap, user flow, content outline, and task breakdown, then choose the final structure myself.": "Tôi dùng AI hỗ trợ sitemap, user flow, outline nội dung và chia nhỏ đầu việc, sau đó tự chọn cấu trúc cuối cùng.",
      "Design UI/UX structure": "Thiết kế cấu trúc UI/UX",
      "I define layout hierarchy, sections, CTAs, responsive behavior, and reading/learning flow. AI is used to generate alternatives and review unclear points.": "Tôi xác định phân cấp layout, section, CTA, responsive behavior và luồng đọc/học. AI được dùng để tạo phương án thay thế và review điểm chưa rõ.",
      "Develop the website": "Phát triển website",
      "I use Cursor, Claude, and ChatGPT to support components, debugging, refactoring, API prompts, backend logic, and technical explanations.": "Tôi dùng Cursor, Claude và ChatGPT để hỗ trợ component, debug, refactor, prompt API, logic backend và giải thích kỹ thuật.",
      "Test and review": "Kiểm thử và review",
      "I test links, buttons, forms, login states, responsive layout, console errors, readability, and content consistency.": "Tôi kiểm tra link, nút, form, trạng thái đăng nhập, responsive layout, lỗi console, độ dễ đọc và tính nhất quán nội dung.",
      "Deploy and improve": "Triển khai và cải thiện",
      "I deploy to Render or Netlify, test the live URL, record issues after deployment, and improve the website based on actual behavior.": "Tôi triển khai lên Render hoặc Netlify, kiểm tra live URL, ghi nhận vấn đề sau deploy và cải thiện website dựa trên hành vi thực tế.",
      "Relevant skills": "Kỹ năng liên quan",
      "AI workflow, UI/UX, planning, web development, and Git/GitHub": "AI workflow, UI/UX, lập kế hoạch, phát triển web và Git/GitHub",
      "AI workflow": "AI workflow",
      "ChatGPT, Claude, Cursor, prompt planning, coding support, content review, debugging, and experience optimization.": "ChatGPT, Claude, Cursor, lập kế hoạch prompt, hỗ trợ code, review nội dung, debug và tối ưu trải nghiệm.",
      "Information hierarchy, section layout, CTA placement, responsive design, reading experience, and learning experience design.": "Phân cấp thông tin, bố cục section, vị trí CTA, responsive design, trải nghiệm đọc và thiết kế trải nghiệm học tập.",
      "Planning": "Lập kế hoạch",
      "Requirement analysis, user flow, sitemap, content outline, task breakdown, and turning ideas into working web products.": "Phân tích yêu cầu, user flow, sitemap, outline nội dung, chia nhỏ đầu việc và biến ý tưởng thành sản phẩm web hoạt động được.",
      "Web development": "Phát triển web",
      "HTML/CSS, React, basic JavaScript/TypeScript, Node/Express, Supabase/Firebase, Netlify, and Render deployment.": "HTML/CSS, React, JavaScript/TypeScript cơ bản, Node/Express, Supabase/Firebase, triển khai Netlify và Render.",
      "Git / GitHub": "Git / GitHub",
      "Repository management, code structure review, README writing, change tracking, and project-specific source code sharing.": "Quản lý repository, review cấu trúc code, viết README, theo dõi thay đổi và chia sẻ source code theo từng dự án.",
      "Digital learning": "Học tập số",
      "Digital learning material design, learning content structure, practice activities, learner experience, and educational product thinking.": "Thiết kế học liệu số, cấu trúc nội dung học tập, hoạt động luyện tập, trải nghiệm người học và tư duy sản phẩm giáo dục.",
      "Ready to discuss my projects, code, and AI-assisted website-building process.": "Sẵn sàng trao đổi về dự án, code và quy trình xây dựng website có AI hỗ trợ.",
      "I can explain how each website was planned, designed, built, tested, deployed, and improved, including how I used AI tools and how I made manual product and UI/UX decisions.": "Tôi có thể giải thích cách từng website được lên kế hoạch, thiết kế, xây dựng, kiểm thử, triển khai và cải thiện, bao gồm cách tôi dùng công cụ AI và cách tôi tự đưa ra quyết định sản phẩm/UI/UX.",
      "Send email": "Gửi email",
      "Call me": "Gọi cho tôi",
      "Copy phone number": "Sao chép số điện thoại",
      "Hoang Mai, Hanoi": "Hoàng Mai, Hà Nội",
      "© 2026 Nguyen Ngoc Bao. AI-assisted Frontend / Web Builder Portfolio.": "© 2026 Nguyen Ngoc Bao. Portfolio AI-assisted Frontend / Web Builder.",
      "Back to top ↑": "Lên đầu trang ↑"
}
  }
};

const safeStorage = {
  get(key) {
    try { return window.localStorage.getItem(key); } catch { return null; }
  },
  set(key, value) {
    try { window.localStorage.setItem(key, value); } catch { /* Storage can be unavailable in previews. */ }
  }
};

const getNormalizedText = (text) => text.replace(/\s+/g, ' ').trim();
const textNodes = [];

const collectTextNodes = () => {
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
    acceptNode(node) {
      const parent = node.parentElement;
      if (!parent || ['SCRIPT', 'STYLE', 'CODE'].includes(parent.tagName)) return NodeFilter.FILTER_REJECT;
      return getNormalizedText(node.nodeValue) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
    }
  });

  while (walker.nextNode()) {
    const node = walker.currentNode;
    textNodes.push({ node, original: getNormalizedText(node.nodeValue) });
  }
};

const updateLanguageToggle = (lang) => {
  if (!languageToggle) return;
  languageToggle.textContent = lang === 'vi' ? 'VI / EN' : 'EN / VI';
  languageToggle.setAttribute('aria-pressed', String(lang === 'vi'));
  languageToggle.setAttribute('aria-label', i18n[lang].languageLabel);
  languageToggle.title = i18n[lang].languageLabel;
};

const applyLanguage = (lang) => {
  const safeLang = lang === 'vi' ? 'vi' : 'en';
  document.documentElement.lang = safeLang;
  document.title = i18n[safeLang].title;

  const metaDescription = document.querySelector('meta[name="description"]');
  if (metaDescription) metaDescription.setAttribute('content', i18n[safeLang].description);

  textNodes.forEach((entry) => {
    const translation = i18n[safeLang].translations?.[entry.original];
    entry.node.nodeValue = translation || entry.original;
  });

  updateLanguageToggle(safeLang);
  safeStorage.set('portfolio-language', safeLang);
};

menuToggle?.addEventListener('click', () => {
  const isOpen = navLinks?.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(Boolean(isOpen)));
});

document.querySelectorAll('.nav-links a').forEach((link) => {
  link.addEventListener('click', () => {
    navLinks?.classList.remove('open');
    menuToggle?.setAttribute('aria-expanded', 'false');
  });
});

const savedTheme = safeStorage.get('portfolio-theme');
if (savedTheme) document.documentElement.setAttribute('data-theme', savedTheme);

themeToggle?.addEventListener('click', () => {
  const current = document.documentElement.getAttribute('data-theme');
  const next = current === 'dark' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', next);
  safeStorage.set('portfolio-theme', next);
});

collectTextNodes();
const savedLanguage = safeStorage.get('portfolio-language') || 'en';
applyLanguage(savedLanguage);

languageToggle?.addEventListener('click', () => {
  const current = safeStorage.get('portfolio-language') || document.documentElement.lang || 'en';
  const next = current === 'vi' ? 'en' : 'vi';
  applyLanguage(next);
});

copyPhoneButton?.addEventListener('click', async () => {
  const phone = copyPhoneButton.getAttribute('data-copy-phone') || '0975457725';
  try {
    await navigator.clipboard.writeText(phone);
    const oldText = copyPhoneButton.textContent;
    const currentLanguage = safeStorage.get('portfolio-language') || document.documentElement.lang || 'en';
    copyPhoneButton.textContent = i18n[currentLanguage]?.copySuccess || 'Phone number copied';
    setTimeout(() => { copyPhoneButton.textContent = oldText; }, 1600);
  } catch {
    alert(`Số điện thoại: ${phone}`);
  }
});
