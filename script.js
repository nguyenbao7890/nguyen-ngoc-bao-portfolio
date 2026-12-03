const translations = {
  vi: {
    metaTitle: "Nguyễn Ngọc Bảo | AI Product Builder Portfolio",
    metaDesc:
      "Portfolio của Nguyễn Ngọc Bảo — AI Product Builder: Rapid Prototyping (Vibe Coding), Thiết kế AI Agent & Workflow, PO Support và Phát triển sản phẩm số thực tế.",
    copiedToast: "Đã sao chép vào bộ nhớ tạm!",
    strings: {
      "nav.role": "AI Product Builder",
      "nav.capabilities": "Năng lực lõi",
      "nav.products": "Sản phẩm Live",
      "nav.experience": "Kinh nghiệm",
      "nav.workflow": "Quy trình Build",
      "nav.contact": "Liên hệ",
      "nav.hire": "Trao đổi ngay",

      "hero.badge": "Sẵn sàng Full-time tại Hà Nội · AI Builder / AI Product Builder",
      "hero.title":
        'Biến insight người dùng thành <span class="text-gradient">sản phẩm AI chạy thật</span> — từ System Prompt, UX Flow đến MVP hoàn chỉnh.',
      "hero.lead":
        "Mình là <strong>Product-minded AI Builder</strong> với 1 năm kinh nghiệm thực chiến giao thoa giữa <strong>Thiết kế Hội thoại &amp; PO Support cho AI Agent</strong> (3 thiết bị tiêu dùng thông minh tại Massko), <strong>Vibe Coding &amp; Web Development</strong> và <strong>Sản xuất Nội dung / Trải nghiệm Tương tác</strong>. Mình dùng AI làm đòn bẩy tốc độ cao nhưng luôn làm chủ logic sản phẩm, chất lượng code và cảm xúc người dùng cuối.",
      "hero.ctaPrimary": "Khám phá Sản phẩm Đã Ship ↓",
      "hero.ctaExp": "Case AI Agent @ Massko",
      "hero.ctaCv": "Xem CV (PDF) ↗",
      "hero.stackLabel": "AI BUILDER TOOLKIT",

      "profile.subtitle": "AI Product Builder · Rapid Prototyping & Agent UX",
      "profile.loc": "Hoàng Mai, Hà Nội",
      "metric.m1": "PO Support & thiết kế Agent UX (2 thiết bị đã ra mắt thương mại)",
      "metric.m2": "Tự chủ end-to-end từ phân tích bài toán → Vibe Coding → Deploy",
      "metric.m3": "Thực chiến AI Conversation Design, Frontend & Nội dung số",
      "metric.m4": "ĐH Giáo dục – ĐHQGHN · Quản trị CN Giáo dục (GPA 3.3/4)",

      "cap.eyebrow": "GIÁ TRỊ CỐT LÕI MANG ĐẾN ĐỘI NGŨ",
      "cap.title": "Ba trụ cột của một AI Generalist mang tư duy Sản phẩm",
      "cap.desc":
        "Không chỉ dừng ở viết PRD trên giấy hay gõ prompt rời rạc — mình kết nối bài toán người dùng thật, tốc độ dựng MVP chạy được ngay và khả năng chuẩn hóa hệ thống AI.",
      "cap.p1.title": "Rapid Prototyping & Vibe Coding có kiểm soát",
      "cap.p1.body":
        "Biến nhanh ý tưởng thành web app, tính năng và landing page chạy thật bằng <strong>Claude Code, Cursor, Google Antigravity, Codex</strong>. Hiểu cấu trúc React/Node/SQL để chủ động review, debug lỗi do AI sinh ra và đảm bảo sản phẩm vận hành ổn định.",
      "cap.p1.b1": "Dựng full-stack MVP (UI/UX, Auth, REST API, Database, LLM)",
      "cap.p1.b2": "Đánh giá, kiểm soát code AI & thiết kế fallback khi lỗi API",
      "cap.p1.b3": "Quản lý Git/GitHub, GitLab & deploy thực tế (Vercel, Render, Netlify)",

      "cap.p2.title": "Thiết kế AI Agent, System Prompt & Tự động hóa",
      "cap.p2.body":
        "Kinh nghiệm thực chiến thiết kế <strong>luồng hội thoại đa lượt, Persona, cấu trúc bộ nhớ người dùng (User Memory)</strong> và trigger hành động cho thiết bị AI tiêu dùng. Dựng workflow tự động hóa bằng <strong>n8n, Mausbot</strong> và LLM API.",
      "cap.p2.b1": "Kiến trúc System Prompt, Intent recognition & Action triggers",
      "cap.p2.b2": "Xây dựng bộ dataset kiểm thử Q&A sát ngôn ngữ tự nhiên đời thực",
      "cap.p2.b3": "Hands-on QA kiểm định chất lượng phản hồi AI trước khi ra mắt",

      "cap.p3.title": "Thực thi Sản phẩm, Nội dung số & Thu hút người dùng",
      "cap.p3.body":
        "Nghiên cứu nhu cầu người dùng &amp; đối thủ, viết <strong>PRD / User Stories</strong>, rà soát UX đa thiết bị. Kết hợp nền tảng Công nghệ Giáo dục &amp; Truyền thông để sản xuất nội dung đa phương tiện (audio, storytelling, gamification) giữ chân người dùng.",
      "cap.p3.b1": "User/Competitor Research, PRD/Backlog & Cross-device UX review",
      "cap.p3.b2": "Sản xuất trải nghiệm Storytelling, Podcast, Gamification & Microcopy",
      "cap.p3.b3": "Đo lường phản hồi, A/B testing & cải tiến dựa trên hành vi thật",

      "prod.eyebrow": "SẢN PHẨM LIVE & BÓC TÁCH QUY TRÌNH XÂY DỰNG",
      "prod.title": "Sản phẩm tự tay Ship & Hệ thống AI thực chiến",
      "prod.desc":
        "Bấm trực tiếp vào các tab trên mỗi thẻ dự án để xem ảnh giao diện thật (click vào ảnh để phóng to toàn màn hình), thử tương tác AI và đọc cách mình kết hợp AI cùng quyết định Product thủ công.",
      "prod.zoomHint": "🔍 Click ảnh để phóng to",
      "prod.openLive": "Mở Website Live ↗",
      "prod.openRepo": "Xem GitHub Repo ↗",
      "tabs.product": "Bài toán & UX Flow",
      "tabs.ai": "Đòn bẩy AI & Prompt",
      "tabs.tech": "Kiến trúc & Làm chủ",

      "prod.bio.viewLiveAi": "App + BiopetAI",
      "prod.bio.viewUi": "Landing UI",
      "prod.bio.viewAi": "Thử Prompt AI",
      "prod.bio.domain": "AI-Integrated EdTech Platform",
      "prod.bio.summary":
        "Nền tảng học tập số Sinh học lớp 10 tích hợp trợ lý <strong>BiopetAI (Gemini 2.5 Flash)</strong> giải đáp kiến thức theo ngữ cảnh tự nhiên ngay trên màn hình học, đi kèm hệ thống khóa học, học liệu PDF, quiz tương tác và dashboard phân quyền.",
      "prod.bio.simWelcome":
        "Xin chào! Mình là BiopetAI 🌱 Hỏi mình bất kỳ khái niệm Sinh học 10 nào theo cách tự nhiên nhất nhé!",
      "prod.bio.simTry": "Thử câu hỏi mẫu của học sinh:",
      "prod.bio.q1": "Vì sao ATP là đồng tiền năng lượng?",
      "prod.bio.q2": "Phân biệt nguyên phân & giảm phân?",
      "prod.bio.q3": "Xem System Prompt thật trong repo",
      "prod.bio.t1.b1":
        "<strong>Nỗi đau người học:</strong> Sinh học 10 giàu khái niệm trừu tượng (tế bào học, chuyển hóa, phân bào); tài liệu chữ thuần túy gây quá tải và thiếu phản hồi tức thì khi học sinh thắc mắc.",
      "prod.bio.t1.b2":
        "<strong>Luồng trải nghiệm khép kín:</strong> <em>Khám phá khóa học → Học bài trực quan &amp; tải PDF → Làm Quiz kiểm tra → Mở BiopetAI hỏi đáp ngay tại góc màn hình</em>.",
      "prod.bio.t1.b3":
        "<strong>Kiến trúc đa vai trò:</strong> Thiết kế page-mapping rõ ràng cho khách truy cập, Học sinh, Phụ huynh theo dõi chuyên cần/điểm số và Admin quản trị khóa học.",
      "prod.bio.t2.b1":
        "<strong>Thiết kế System Prompt cho BiopetAI:</strong> Cấu hình REST controller gọi <code>gemini-2.5-flash</code> kèm ngữ cảnh hội thoại — định hướng AI hiểu câu hỏi đời thường của học sinh, giải thích bằng ví dụ gần gũi và sửa sai nhẹ nhàng không máy móc.",
      "prod.bio.t2.b2":
        "<strong>Vibe Coding tăng tốc thực thi:</strong> Phối hợp <strong>Claude Code, Cursor, Google Antigravity</strong> để dựng hệ thống UI component, cấu trúc hóa học liệu chương bài và debug luồng API/Database.",
      "prod.bio.t3.b1":
        "<strong>Full-stack thực tế:</strong> React 19 + Tailwind CSS + Framer Motion + Recharts (Frontend); Node.js/Express + PostgreSQL/Supabase + JWT Auth + Multer (Backend).",
      "prod.bio.t3.b2":
        "<strong>Quyết định Product thủ công:</strong> Tự chủ phân cấp thông tin học liệu, kiểm soát trạng thái loading/error khi gọi LLM API, quản lý Git và triển khai lên Render.",

      "prod.quyt.viewHome": "Trang chủ",
      "prod.quyt.viewPodcast": "Podcast Player",
      "prod.quyt.viewStory": "Chương Xuân",
      "prod.quyt.domain": "Interactive EQ, Podcast & Digital Journal",
      "prod.quyt.summary":
        "Nền tảng kể chuyện số, rèn luyện trí tuệ cảm xúc (EQ) và viết nhật ký phản chiếu theo lộ trình <strong>4 mùa Xuân – Hạ – Thu – Đông</strong>: kết hợp <strong>Podcast chữa lành có waveform</strong>, truyện ngắn tương tác, bài trắc nghiệm Bản đồ Cảm xúc và bảng chia sẻ ẩn danh cùng cộng đồng.",
      "prod.quyt.t1.b1":
        "<strong>Zero-Friction Onboarding:</strong> Mở thẳng vào hành trình trải nghiệm mà không chặn người dùng bằng form đăng ký nặng nề (sử dụng phiên ẩn danh Firebase kết hợp lưu trữ cá nhân), tối ưu tỷ lệ chạm nội dung ngay từ giây đầu.",
      "prod.quyt.t1.b2":
        "<strong>Luồng cảm xúc đa phương tiện:</strong> Dẫn dắt nhịp nhàng từ <em>Nghe Podcast có hướng dẫn → Đọc truyện ngắn ẩn dụ → Làm bài Test EQ 20 câu (thang Likert) → Viết nhật ký &amp; chia sẻ ẩn danh</em>.",
      "prod.quyt.t1.b3":
        "<strong>Thẩm mỹ biên tập (Product Taste):</strong> Phối hợp font <em>Playfair Display</em> &amp; <em>Be Vietnam Pro</em>, bảng màu kem ấm <code>#FFF9F0</code> – cam quýt <code>#F26622</code> và chuyển cảnh mượt trên mọi kích thước màn hình.",
      "prod.quyt.t2.b1":
        "<strong>Thiết kế Nội dung &amp; Tương tác với AI:</strong> Ứng dụng AI để phân rã khung năng lực EQ thành 4 chương mùa, lên bộ câu hỏi trắc nghiệm phản chiếu và các gợi ý thực hành chữa lành ngắn gọn.",
      "prod.quyt.t2.b2":
        "<strong>Vibe Coding + Giữ chất giọng con người:</strong> Dùng AI coding agents dựng nhanh các module phức tạp (AudioPlayer, EQTest có đồng hồ đếm ngược, JournalModal, StatusFeed), sau đó <strong>tự biên tập lại từng câu chữ</strong> để giữ trọn cảm xúc tự nhiên, không sáo rỗng.",
      "prod.quyt.t3.b1":
        "<strong>Tech Stack hiện đại:</strong> React 19 + TypeScript + Vite 6 + Tailwind CSS v4 + Motion (Framer Motion) + Firebase Auth &amp; Cloud Firestore.",
      "prod.quyt.t3.b2":
        "<strong>Quyết định kỹ thuật tự chủ:</strong> Tách dữ liệu mùa có cấu trúc trong <code>seasonsData.ts</code> để dễ mở rộng, thiết lập Firestore Rules cho StatusFeed ẩn danh và triển khai tự động trên Netlify.",

      "comm.eyebrow":
        "CASE THỰC CHIẾN DOANH NGHIỆP · MASSKO TECHNOLOGY (MASSCOM VIETNAM JSC)",
      "comm.title":
        "Thiết kế AI Agent, Memory & PO Support trên 3 Thiết bị Tiêu dùng Thông minh",
      "comm.badge": "✓ 2 Thiết bị đã Ra mắt Thương mại",
      "comm.c1.title": "Kịch bản hội thoại đa lượt tự nhiên",
      "comm.c1.body":
        "Thiết kế luồng hội thoại đa lượt và kịch bản tương tác bám sát tâm lý, thói quen sinh hoạt hàng ngày của người dùng trên các thiết bị phần cứng tích hợp AI Agent.",
      "comm.c2.title": "Kiến trúc System Prompt & Bộ nhớ người dùng",
      "comm.c2.body":
        "Xây dựng System Prompt, định hình Persona, cấu trúc lưu trữ User Memory và tinh chỉnh Intent / Action Triggers giúp AI phản hồi cá nhân hóa theo ngữ cảnh.",
      "comm.c3.title": "Bộ dữ liệu kiểm thử, QA & Tài liệu ra mắt",
      "comm.c3.body":
        "Phát triển bộ test dataset Intent/Lệnh điều khiển/Q&A sát mẫu giọng nói thực tế; hỗ trợ PO viết tài liệu yêu cầu, review UX trên 3 thiết bị và biên soạn cẩm nang vận hành cho 2 thiết bị thương mại.",

      "exp.eyebrow": "HÀNH TRÌNH THỰC CHIẾN & NỀN TẢNG",
      "exp.title": "Kinh nghiệm làm việc, Học vấn & Giải thưởng",
      "exp.r1.tag": "AI Agent & PO Support",
      "exp.r1.b1":
        "Thiết kế luồng hội thoại đa lượt, System Prompt, Persona và cấu trúc User Memory cho các thiết bị tiêu dùng tích hợp AI Agent.",
      "exp.r1.b2":
        "Xây dựng bộ dữ liệu kiểm thử Intent, Action-command & Q&A bao phủ đa dạng mẫu câu giao tiếp thực tế nhằm nâng độ chính xác nhận diện và thực thi tác vụ.",
      "exp.r1.b3":
        "Phối hợp cùng đội Dev & Design ở vai trò PO Support để viết tài liệu yêu cầu sản phẩm, review UX đầu-cuối trên 3 thiết bị AI, trực tiếp test QA và biên soạn hướng dẫn sử dụng/vận hành cho 2 thiết bị đã ra mắt.",
      "exp.r2.tag": "Web & Vibe Coding",
      "exp.r2.b1":
        "Phát triển tính năng web và giao diện người dùng responsive bằng HTML5, CSS3, JavaScript, SQL cơ bản và tích hợp REST API bên thứ ba.",
      "exp.r2.b2":
        "Áp dụng quy trình Vibe Coding với AI coding agents (Claude, Google Antigravity, Codex) kết hợp Git/GitHub để đẩy nhanh tốc độ dựng UI, chủ động review và debug code do AI sinh ra.",
      "exp.r3.tag": "Gamification & UX",
      "exp.r3.b1":
        "Tái thiết kế và số hóa các chương trình đào tạo truyền thống sang định dạng trực tuyến có hệ thống, xây dựng tính năng tương tác Gamification giúp tăng mức độ gắn kết và trải nghiệm người học.",

      "cred.eduTag": "HỌC VẤN",
      "cred.uni": "Trường Đại học Giáo dục – ĐHQG Hà Nội",
      "cred.major": "Cử nhân Quản trị Công nghệ Giáo dục · 2022 – 2026",
      "cred.honorTag": "GIẢI THƯỞNG & NGOẠI NGỮ",
      "cred.h1.title": "🏆 Giải Nhì Nghiên cứu Khoa học cấp Trường (2025)",
      "cred.h1.desc":
        'Đề tài: "Nâng cao năng lực số cho sinh viên thông qua hoạt động CLB Công nghệ Giáo dục" — ĐH Giáo dục, ĐHQGHN.',
      "cred.h2.title": "🇬🇧 Tiếng Anh Aptis ESOL – B2 CEFR (2026)",
      "cred.h2.desc":
        "Cấp bởi Hội đồng Anh (British Council) — đọc tài liệu kỹ thuật, viết PRD & làm chủ hệ sinh thái AI quốc tế.",
      "cred.h3.title": "🇨🇳 Tiếng Trung HSK 4 & HSKK Trung cấp (2025)",
      "cred.h3.desc":
        "Lợi thế lớn khi benchmark nhanh xu hướng AI apps, video/creative tools và thị trường đa quốc gia.",
      "cred.actTag": "HOẠT ĐỘNG & TRUYỀN THÔNG",
      "cred.a1.title": "Ủy viên BCH Đoàn Khoa Công nghệ Giáo dục (2023 – 2026)",
      "cred.a1.desc":
        "Tổ chức sự kiện học thuật, truyền thông và thúc đẩy phong trào sinh viên toàn khoa.",
      "cred.a2.title": "Ban Truyền thông – CLB Công nghệ Giáo dục (2024 – 2026)",
      "cred.a2.desc":
        "Sản xuất nội dung số, khám phá ứng dụng AI trong học tập và truyền thông đa phương tiện.",

      "wf.eyebrow": "VÒNG LẶP THỰC THI CỦA MÌNH",
      "wf.title": "Quy trình 5 bước từ Insight đến Sản phẩm Vận hành Thật",
      "wf.desc":
        "AI giúp mình rút ngắn khoảng cách từ ý tưởng đến bản chạy thử xuống tính bằng giờ; tư duy Product và kiểm thử thủ công giữ cho sản phẩm đi đúng hướng.",
      "wf.s1.title": "Insight & Chọn bài toán",
      "wf.s1.body":
        "Tìm hiểu nhu cầu người dùng, phân tích đối thủ & xu hướng để xác định giá trị cốt lõi cần kiểm chứng.",
      "wf.s2.title": "UX Flow, PRD & Prompt Spec",
      "wf.s2.body":
        "Thiết kế luồng màn hình, viết User Stories và xây dựng System Prompt / Memory / Intent rõ ràng.",
      "wf.s3.title": "Vibe-Code & Dựng Automation",
      "wf.s3.body":
        "Dùng Claude Code, Cursor, Antigravity, n8n dựng nhanh MVP, kết nối Auth, Database và LLM API.",
      "wf.s4.title": "Review Code & Agent QA",
      "wf.s4.body":
        "Kiểm tra chất lượng code AI tạo ra, rà soát UX đa thiết bị và chạy bộ test dataset bắt lỗi biên.",
      "wf.s5.title": "Ship, Đo lường & Lặp vòng",
      "wf.s5.body":
        "Triển khai thực tế, lắng nghe dữ liệu hành vi & phản hồi người dùng để tối ưu liên tục.",

      "sk.g1": "Vibe Coding & AI Automation",
      "sk.g2": "Product, Agent UX & Content",
      "sk.g3": "Technical & Design Stack",

      "ct.eyebrow": "SẴN SÀNG ĐỒNG HÀNH FULL-TIME TẠI HÀ NỘI",
      "ct.title": "Cùng biến ý tưởng tiếp theo thành sản phẩm AI có người dùng thật.",
      "ct.desc":
        "Mình rất hào hứng được trao đổi sâu hơn về quy trình Vibe Coding, kinh nghiệm thiết kế AI Agent & PO Support tại Massko, hoặc bắt tay ngay vào bài test thực chiến cùng đội ngũ.",
      "ct.emailBtn": "Gửi Email ngay",
      "ct.cvBtn": "Mở CV (PDF) ↗",
      "ct.copyEmail": "Sao chép Email",
      "ct.copyPhone": "Sao chép SĐT: 0975 457 725",
      "ct.phoneLabel": "Điện thoại",
      "ct.locLabel": "Khu vực",
      "ct.locVal": "Hoàng Mai, Hà Nội (Full-time On-site)",

      "footer.copy": "© 2026 Nguyễn Ngọc Bảo · AI Product Builder Portfolio.",
      "footer.top": "Lên đầu trang ↑"
    }
  },

  en: {
    metaTitle: "Nguyen Ngoc Bao | AI Product Builder Portfolio",
    metaDesc:
      "Portfolio of Nguyen Ngoc Bao — Product-minded AI Builder spanning Rapid Prototyping (Vibe Coding), AI Agent Conversation & Memory Design, PO Support, and Full-stack Web MVPs.",
    copiedToast: "Copied to clipboard!",
    strings: {
      "nav.role": "AI Product Builder",
      "nav.capabilities": "Core Pillars",
      "nav.products": "Live Products",
      "nav.experience": "Experience",
      "nav.workflow": "Build Loop",
      "nav.contact": "Contact",
      "nav.hire": "Let's Talk",

      "hero.badge": "Available Full-time in Hanoi · AI Builder / AI Product Builder",
      "hero.title":
        'Turning user insights into <span class="text-gradient">shipped AI products</span> — from System Prompts & UX Flows to working MVPs.',
      "hero.lead":
        "I am a <strong>Product-minded AI Builder</strong> with 1 year of practical experience spanning <strong>AI Agent Conversation Design &amp; PO Support</strong> (across 3 AI-integrated consumer devices at Massko), <strong>Vibe Coding &amp; Web Development</strong>, and <strong>Interactive Content &amp; UX Execution</strong>. I leverage AI to ship fast while owning product logic, code quality, and end-to-end user experience.",
      "hero.ctaPrimary": "Explore Shipped Products ↓",
      "hero.ctaExp": "AI Agent Case @ Massko",
      "hero.ctaCv": "View CV (PDF) ↗",
      "hero.stackLabel": "AI BUILDER TOOLKIT",

      "profile.subtitle": "AI Product Builder · Rapid Prototyping & Agent UX",
      "profile.loc": "Hoang Mai, Hanoi",
      "metric.m1": "PO Support & Agent UX across 3 devices (2 commercially launched)",
      "metric.m2": "Owned end-to-end solo from user problem → Vibe Coding → Deploy",
      "metric.m3": "Hands-on in AI Conversation Design, Frontend & Digital Content",
      "metric.m4": "2nd Prize University Research · VNU-UEd (GPA 3.3/4.0)",

      "cap.eyebrow": "CORE VALUE I BRING TO THE TEAM",
      "cap.title": "Three Pillars of a Product-Minded AI Generalist",
      "cap.desc":
        "Beyond static PRDs or isolated prompts — I connect real user needs, rapid working MVP execution, and disciplined AI system quality control.",
      "cap.p1.title": "Controlled Vibe Coding & Rapid Prototyping",
      "cap.p1.body":
        "Rapidly turn product ideas into working web apps, features, and landing pages with <strong>Claude Code, Cursor, Google Antigravity, and Codex</strong> — backed by React/Node/SQL fundamentals to review, debug, and harden AI-generated code.",
      "cap.p1.b1": "End-to-end MVP builds (UI/UX, Auth, REST APIs, Database, LLM)",
      "cap.p1.b2": "Code auditing, edge-case debugging & graceful API fallbacks",
      "cap.p1.b3": "Git/GitHub, GitLab workflows & cloud deploy (Vercel, Render, Netlify)",

      "cap.p2.title": "AI Agent, System Prompt & Workflow Automation",
      "cap.p2.body":
        "Production experience designing <strong>multi-turn dialogues, Personas, User-Memory schemas</strong>, and action triggers for AI consumer devices, plus workflow automation using <strong>n8n, Mausbot</strong>, and LLM APIs.",
      "cap.p2.b1": "System Prompts, Intent recognition & context-aware triggers",
      "cap.p2.b2": "Real-world speech Intent, Action & Q&A evaluation datasets",
      "cap.p2.b3": "Hands-on Agent QA testing across devices prior to launch",

      "cap.p3.title": "Product Execution, Digital Content & User Growth",
      "cap.p3.body":
        "Conduct user &amp; competitor research, author <strong>PRDs / User Stories</strong>, and review cross-device UX. Combine Educational Technology &amp; media skills to craft engaging storytelling, audio, and gamified experiences.",
      "cap.p3.b1": "User/Competitor Research, PRD/Backlog & Cross-device UX review",
      "cap.p3.b2": "Storytelling, Podcast experiences, Gamification & UX Microcopy",
      "cap.p3.b3": "Feedback measurement, A/B testing & behavior-driven iteration",

      "prod.eyebrow": "LIVE PRODUCTS & BUILD BREAKDOWNS",
      "prod.title": "Solo-Shipped Web Products & Production AI Systems",
      "prod.desc":
        "Switch tabs inside each project card to inspect real live screenshots (click any image to zoom fullscreen), test the AI prompt demo, and review my AI + manual product decisions.",
      "prod.zoomHint": "🔍 Click image to zoom",
      "prod.openLive": "Open Live Website ↗",
      "prod.openRepo": "View GitHub Repo ↗",
      "tabs.product": "Problem & UX Flow",
      "tabs.ai": "AI Leverage & Prompt",
      "tabs.tech": "Stack & Ownership",

      "prod.bio.viewLiveAi": "App + BiopetAI",
      "prod.bio.viewUi": "Landing UI",
      "prod.bio.viewAi": "Try AI Prompt",
      "prod.bio.domain": "AI-Integrated EdTech Platform",
      "prod.bio.summary":
        "An AI-integrated Grade 10 Biology learning platform featuring <strong>BiopetAI (Gemini 2.5 Flash)</strong> for in-context natural Q&amp;A right on the study screen, structured courses, PDF resources, interactive quizzes, and role-based dashboards.",
      "prod.bio.simWelcome":
        "Hi! I'm BiopetAI 🌱 Ask me any Grade 10 Biology concept in plain language!",
      "prod.bio.simTry": "Click a sample student question:",
      "prod.bio.q1": "Why is ATP called energy currency?",
      "prod.bio.q2": "Compare mitosis & meiosis?",
      "prod.bio.q3": "Inspect real System Prompt in repo",
      "prod.bio.t1.b1":
        "<strong>User Pain Point:</strong> Grade 10 Biology is packed with abstract cellular &amp; genetic concepts; plain text overwhelms students without immediate tutor support.",
      "prod.bio.t1.b2":
        "<strong>Closed-Loop UX:</strong> <em>Browse Courses → Visual Lessons &amp; PDF downloads → Interactive Quiz → Ask BiopetAI in-screen</em>.",
      "prod.bio.t1.b3":
        "<strong>Multi-Role Architecture:</strong> Dedicated page-mapping for Public visitors, Students, Parents tracking attendance/scores, and Course Admins.",
      "prod.bio.t2.b1":
        "<strong>BiopetAI System Prompt Design:</strong> Built an Express controller calling <code>gemini-2.5-flash</code> with conversation history — tuned to understand informal student questions, explain via relatable analogies, and gently fix misconceptions.",
      "prod.bio.t2.b2":
        "<strong>Vibe Coding Execution:</strong> Orchestrated <strong>Claude Code, Cursor, and Google Antigravity</strong> to build UI components, structure curriculum modules, and debug API/DB integration.",
      "prod.bio.t3.b1":
        "<strong>Full-stack Architecture:</strong> React 19 + Tailwind CSS + Framer Motion + Recharts (Frontend); Node.js/Express + PostgreSQL/Supabase + JWT Auth + Multer (Backend).",
      "prod.bio.t3.b2":
        "<strong>Manual Product Decisions:</strong> Owned lesson IA hierarchy, LLM latency/error states, Git workflows, and production deployment on Render.",

      "prod.quyt.viewHome": "Home UI",
      "prod.quyt.viewPodcast": "Podcast Player",
      "prod.quyt.viewStory": "Spring Chapter",
      "prod.quyt.domain": "Interactive EQ, Podcast & Digital Journal",
      "prod.quyt.summary":
        "An interactive digital storytelling, Emotional Intelligence (EQ) coaching, and reflective journaling platform structured around <strong>4 Seasons (Spring – Summer – Autumn – Winter)</strong>: featuring a <strong>waveform Podcast player</strong>, short stories, EQ mapping quizzes, and an anonymous community mood feed.",
      "prod.quyt.t1.b1":
        "<strong>Zero-Friction Onboarding:</strong> Drops users straight into the experience without a heavy signup wall (using seamless Firebase anonymous sessions + personal journal persistence), maximizing immediate engagement.",
      "prod.quyt.t1.b2":
        "<strong>Multimedia Emotional Flow:</strong> Guides users naturally through <em>Guided Podcast Listening → Metaphorical Short Story → 20-Item Likert EQ Quiz → Personal Journal &amp; Anonymous Feed</em>.",
      "prod.quyt.t1.b3":
        "<strong>Editorial Product Taste:</strong> Pairs <em>Playfair Display</em> &amp; <em>Be Vietnam Pro</em> with warm cream <code>#FFF9F0</code> &amp; tangerine <code>#F26622</code> tones and fluid motion across desktop and mobile.",
      "prod.quyt.t2.b1":
        "<strong>AI-Assisted Content &amp; Interaction Design:</strong> Leveraged AI to break EQ competencies into 4 seasonal arcs, structure reflective assessment items, and draft guided mindfulness prompts.",
      "prod.quyt.t2.b2":
        "<strong>Vibe Coding + Human Voice Polish:</strong> Built interactive modules (AudioPlayer, timed EQTest, JournalModal, StatusFeed) with AI coding agents, then <strong>manually rewrote every line of Vietnamese copy</strong> to keep an authentic, deeply human tone.",
      "prod.quyt.t3.b1":
        "<strong>Modern Tech Stack:</strong> React 19 + TypeScript + Vite 6 + Tailwind CSS v4 + Motion + Firebase Auth &amp; Cloud Firestore.",
      "prod.quyt.t3.b2":
        "<strong>Technical Ownership:</strong> Architected extensible seasonal schemas in <code>seasonsData.ts</code>, configured Firestore rules for the anonymous StatusFeed, and shipped on Netlify.",

      "comm.eyebrow":
        "COMMERCIAL PRODUCTION CASE · MASSKO TECHNOLOGY (MASSCOM VIETNAM JSC)",
      "comm.title":
        "AI Agent Conversation Design, Memory Architecture & PO Support Across 3 Smart Devices",
      "comm.badge": "✓ 2 Devices Commercially Launched",
      "comm.c1.title": "Natural Multi-Turn Dialogue Scripts",
      "comm.c1.body":
        "Designed multi-turn voice/chat dialogue flows aligned with user psychology and daily routines across AI-integrated consumer hardware.",
      "comm.c2.title": "System Prompts, Persona & User Memory",
      "comm.c2.body":
        "Engineered system prompts, agent personas, and user-memory structures while refining intents and action triggers for personalized context-aware behavior.",
      "comm.c3.title": "Eval Datasets, QA & Launch Documentation",
      "comm.c3.body":
        "Built real-world speech intent, command & Q&A evaluation datasets; supported PO requirements, cross-device UX reviews across 3 devices, QA testing, and user guides for 2 launched devices.",

      "exp.eyebrow": "PRACTICAL JOURNEY & FOUNDATION",
      "exp.title": "Work Experience, Education & Honors",
      "exp.r1.tag": "AI Agent & PO Support",
      "exp.r1.b1":
        "Designed multi-turn dialogue flows, system prompts, agent personas, and user-memory structures across AI Agent-integrated consumer devices.",
      "exp.r1.b2":
        "Developed intent, action-command, and Q&A evaluation datasets covering diverse real-world speech patterns to improve recognition and task execution.",
      "exp.r1.b3":
        "Collaborated with Dev and Design teams in a PO support capacity to document requirements, review end-to-end UX across 3 AI devices, execute Agent QA, and author guides for 2 launched devices.",
      "exp.r2.tag": "Web & Vibe Coding",
      "exp.r2.b1":
        "Built responsive web features and user interfaces using HTML5, CSS3, JavaScript, basic SQL, and third-party REST API integrations.",
      "exp.r2.b2":
        "Applied vibe coding workflows with AI coding agents (Claude, Google Antigravity, Codex) alongside Git/GitHub to accelerate UI delivery and review/debug AI-generated code.",
      "exp.r3.tag": "Gamification & UX",
      "exp.r3.b1":
        "Redesigned and digitized traditional training programs into structured online formats, building interactive gamification features to boost learner engagement and UX.",

      "cred.eduTag": "EDUCATION",
      "cred.uni": "University of Education – Vietnam National University, Hanoi",
      "cred.major": "B.A. in Educational Technology Management · 2022 – 2026",
      "cred.honorTag": "HONORS & LANGUAGES",
      "cred.h1.title": "🏆 Second Prize in University-Level Scientific Research (2025)",
      "cred.h1.desc":
        'Topic: "Enhancing digital competency for students through Educational Technology Club activities" — VNU University of Education.',
      "cred.h2.title": "🇬🇧 Aptis ESOL – B2 Level CEFR (2026)",
      "cred.h2.desc":
        "Issued by British Council — fluent in reading technical docs, authoring PRDs, and operating global AI tools.",
      "cred.h3.title": "🇨🇳 HSK 4 & HSKK Intermediate Chinese (2025)",
      "cred.h3.desc":
        "Strong advantage for benchmarking fast-moving AI apps, creative tools, and cross-border markets.",
      "cred.actTag": "LEADERSHIP & MEDIA",
      "cred.a1.title": "Committee Member – Faculty Youth Union (2023 – 2026)",
      "cred.a1.desc":
        "Organized faculty-wide academic events, student engagement initiatives, and communications.",
      "cred.a2.title": "Communications Team – Educational Technology Club (2024 – 2026)",
      "cred.a2.desc":
        "Produced digital media and explored practical AI adoption in modern learning experiences.",

      "wf.eyebrow": "MY EXECUTION LOOP",
      "wf.title": "5-Step Loop from User Insight to Live Product",
      "wf.desc":
        "AI compresses idea-to-prototype time down to hours; product judgment and manual QA keep every release grounded in real user value.",
      "wf.s1.title": "Insight & Problem Framing",
      "wf.s1.body":
        "Research user pain points, competitors & market trends to isolate the highest-leverage MVP scope.",
      "wf.s2.title": "UX Flow, PRD & Prompt Spec",
      "wf.s2.body":
        "Design screen flows, write clear User Stories, and architect System Prompts, Memory & Intents.",
      "wf.s3.title": "Vibe-Code & Wire Automation",
      "wf.s3.body":
        "Use Claude Code, Cursor, Antigravity & n8n to rapidly ship UI, Auth, Database, and LLM APIs.",
      "wf.s4.title": "Code Review & Agent QA",
      "wf.s4.body":
        "Audit AI-generated code, review cross-device UX, and run evaluation datasets to catch edge cases.",
      "wf.s5.title": "Ship, Measure & Iterate",
      "wf.s5.body":
        "Deploy live, track real user behavior & feedback, and iterate rapidly based on data.",

      "sk.g1": "Vibe Coding & AI Automation",
      "sk.g2": "Product, Agent UX & Content",
      "sk.g3": "Technical & Design Stack",

      "ct.eyebrow": "AVAILABLE FULL-TIME ON-SITE IN HANOI",
      "ct.title": "Let's turn the next bold idea into an AI product real users love.",
      "ct.desc":
        "Excited to walk through my Vibe Coding builds, AI Agent & PO Support work at Massko, or jump straight into a hands-on builder assignment with your team.",
      "ct.emailBtn": "Send Email Now",
      "ct.cvBtn": "Open CV (PDF) ↗",
      "ct.copyEmail": "Copy Email",
      "ct.copyPhone": "Copy Phone: 0975 457 725",
      "ct.phoneLabel": "Phone",
      "ct.locLabel": "Location",
      "ct.locVal": "Hoang Mai, Hanoi (Full-time On-site)",

      "footer.copy": "© 2026 Nguyen Ngoc Bao · AI Product Builder Portfolio.",
      "footer.top": "Back to top ↑"
    }
  }
};

const biopetSimulatorAnswers = {
  vi: {
    atp: {
      q: "Vì sao ATP được gọi là đồng tiền năng lượng của tế bào?",
      a: "Bạn cứ hình dung thế này nhé 💡:\nTiền trong ngân hàng (như đường glucose, lipid) có mệnh giá lớn nhưng tế bào không 'tiêu lẻ' ngay được.\n\n• ATP giống như tiền lẻ tiêu trực tiếp: mọi hoạt động (co cơ, vận chuyển chất, tổng hợp protein) đều lấy năng lượng ngay khi bẻ gãy liên kết photphat cao năng của ATP → ADP.\n• Dùng xong lại 'nạp' lại cực nhanh nhờ hô hấp tế bào!",
      isCode: false
    },
    mitosis: {
      q: "Phân biệt nguyên phân và giảm phân sao cho dễ nhớ?",
      a: "Mẹo nhớ nhanh trong 3 dòng cho bạn nè 🌱:\n1. Nơi xảy ra: Nguyên phân → tế bào sinh dưỡng | Giảm phân → tế bào sinh dục chín.\n2. Kết quả từ 1 tế bào mẹ (2n): Nguyên phân tạo 2 tế bào con GIỐNG HỆT mẹ (2n) | Giảm phân tạo 4 giao tử giảm một nửa NST (n).\n3. Ý nghĩa: Nguyên phân giúp lớn lên & tái tạo mô; Giảm phân tạo sự đa dạng di truyền!",
      isCode: false
    },
    prompt: {
      q: "Xem cấu trúc System Prompt thật trong backend/src/controllers/chatbot.controller.js",
      a: `// Trích từ Biology-Learning/backend/src/controllers/chatbot.controller.js
Bạn là BiopetAI, trợ lý AI trong website học tập Sinh học 10.
PHONG CÁCH TRẢ LỜI:
- Luôn hiểu ý người dùng từ câu hỏi tự nhiên, không bắt hỏi lại nếu đã rõ ý chính.
- Giải thích kỹ, trực quan cho học sinh bằng ví dụ & so sánh đơn giản.
- Nếu học sinh hiểu sai kiến thức, sửa lại nhẹ nhàng, không máy móc.
Model: gemini-2.5-flash | temperature: 0.7 | maxOutputTokens: 1500`,
      isCode: true
    }
  },
  en: {
    atp: {
      q: "Why is ATP called the energy currency of the cell?",
      a: "Think of it like everyday cash 💡:\nGlucose is like gold bars locked in a vault — high value, but too bulky for instant cellular transactions.\n\n• ATP is pocket cash: breaking its terminal phosphate bond (ATP → ADP) releases immediate usable energy for muscle contraction, active transport & synthesis.\n• Better yet, cells continuously recharge ADP back into ATP via cellular respiration!",
      isCode: false
    },
    mitosis: {
      q: "Compare mitosis & meiosis?",
      a: "3-line memory hook 🌱:\n1. Where: Mitosis = somatic (body) cells | Meiosis = germ (reproductive) cells.\n2. Output from 1 diploid cell (2n): Mitosis → 2 identical (2n) cells | Meiosis → 4 genetically diverse haploid (n) gametes.\n3. Purpose: Mitosis = growth & tissue repair; Meiosis = sexual reproduction & variation!",
      isCode: false
    },
    prompt: {
      q: "Inspect real System Prompt in backend/src/controllers/chatbot.controller.js",
      a: `// From Biology-Learning/backend/src/controllers/chatbot.controller.js
Role: BiopetAI — Grade 10 Biology Study Assistant
BEHAVIORAL RULES:
- Parse natural, informal student questions without rigid formatting demands.
- Explain abstract concepts step-by-step using relatable analogies & bullets.
- Gently correct misconceptions without sounding robotic.
Model: gemini-2.5-flash | temperature: 0.7 | maxOutputTokens: 1500`,
      isCode: true
    }
  }
};

const storage = {
  get(key) {
    try {
      return window.localStorage.getItem(key);
    } catch {
      return null;
    }
  },
  set(key, val) {
    try {
      window.localStorage.setItem(key, val);
    } catch {
      /* ignore sandbox restrictions */
    }
  }
};

let currentLang = storage.get("nnb_lang") || "vi";

function applyLanguage(lang) {
  currentLang = lang === "en" ? "en" : "vi";
  const pack = translations[currentLang];

  document.documentElement.lang = currentLang;
  document.title = pack.metaTitle;
  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc) metaDesc.setAttribute("content", pack.metaDesc);

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (pack.strings[key]) {
      el.innerHTML = pack.strings[key];
    }
  });

  document.querySelectorAll("[data-lang-pill]").forEach((pill) => {
    pill.classList.toggle("active", pill.getAttribute("data-lang-pill") === currentLang);
  });

  storage.set("nnb_lang", currentLang);
}

/* Theme toggle */
const savedTheme = storage.get("nnb_theme");
if (savedTheme === "dark" || savedTheme === "light") {
  document.documentElement.setAttribute("data-theme", savedTheme);
}

document.getElementById("theme-toggle")?.addEventListener("click", () => {
  const curr = document.documentElement.getAttribute("data-theme") || "light";
  const next = curr === "dark" ? "light" : "dark";
  document.documentElement.setAttribute("data-theme", next);
  storage.set("nnb_theme", next);
});

/* Language toggle */
document.getElementById("lang-toggle")?.addEventListener("click", () => {
  applyLanguage(currentLang === "vi" ? "en" : "vi");
});

/* Mobile menu */
const menuBtn = document.getElementById("menu-toggle");
const mainNav = document.getElementById("main-nav");

menuBtn?.addEventListener("click", () => {
  const isOpen = mainNav?.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", String(Boolean(isOpen)));
});

mainNav?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    mainNav.classList.remove("open");
    menuBtn?.setAttribute("aria-expanded", "false");
  });
});

/* Interactive Case Study Tabs */
document.querySelectorAll(".case-tabs").forEach((tabGroup) => {
  const buttons = tabGroup.querySelectorAll(".case-tab");
  const parentContent = tabGroup.closest(".showcase-content");

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetId = btn.getAttribute("data-tab-target");
      buttons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      parentContent?.querySelectorAll(".case-panel").forEach((panel) => {
        panel.classList.toggle("active", panel.id === targetId);
      });
    });
  });
});

/* Interactive Media Frame Switcher */
document.querySelectorAll(".media-switcher").forEach((switcher) => {
  const buttons = switcher.querySelectorAll(".media-tab");
  const visualCol = switcher.closest(".showcase-visual");

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetId = btn.getAttribute("data-media-target");
      buttons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      visualCol?.querySelectorAll(".media-pane").forEach((pane) => {
        pane.classList.toggle("active", pane.id === targetId);
      });
    });
  });
});

/* BiopetAI Prompt & Chat Simulator */
const chatLog = document.getElementById("biopet-chat-log");
document.querySelectorAll(".sim-chip").forEach((chip) => {
  chip.addEventListener("click", () => {
    const key = chip.getAttribute("data-question");
    const entry = biopetSimulatorAnswers[currentLang]?.[key];
    if (!entry || !chatLog) return;

    const userMsg = document.createElement("div");
    userMsg.className = "chat-bubble user";
    userMsg.textContent = entry.q;

    const botMsg = document.createElement("div");
    botMsg.className = entry.isCode ? "chat-bubble bot code-prompt" : "chat-bubble bot";
    botMsg.textContent = entry.a;

    chatLog.appendChild(userMsg);
    chatLog.appendChild(botMsg);
    chatLog.scrollTop = chatLog.scrollHeight;
  });
});

/* Fullscreen Screenshot Lightbox */
const lightbox = document.getElementById("image-lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const lightboxClose = document.getElementById("lightbox-close");

function closeLightbox() {
  if (!lightbox) return;
  lightbox.classList.remove("open");
  lightbox.setAttribute("aria-hidden", "true");
}

document.querySelectorAll(".zoomable-img").forEach((img) => {
  img.addEventListener("click", () => {
    if (!lightbox || !lightboxImg) return;
    lightboxImg.src = img.getAttribute("src") || "";
    lightboxImg.alt = img.getAttribute("alt") || "";
    lightbox.classList.add("open");
    lightbox.setAttribute("aria-hidden", "false");
  });
});

lightboxClose?.addEventListener("click", closeLightbox);
lightbox?.addEventListener("click", (e) => {
  if (e.target === lightbox) closeLightbox();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeLightbox();
});

/* Scroll Reveal & Active Nav Highlight */
if (typeof IntersectionObserver !== "undefined") {
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08 }
  );

  document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));

  const navLinks = document.querySelectorAll(".nav-links a[href^='#']");
  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute("id");
          navLinks.forEach((a) => {
            a.classList.toggle("active", a.getAttribute("href") === `#${id}`);
          });
        }
      });
    },
    { rootMargin: "-35% 0px -55% 0px" }
  );

  document.querySelectorAll("main section[id]").forEach((sec) => sectionObserver.observe(sec));
} else {
  document.querySelectorAll(".reveal").forEach((el) => el.classList.add("is-visible"));
}

/* Copy to clipboard with Toast */
const toastEl = document.getElementById("copy-toast");
let toastTimer = null;

function showToast(msg) {
  if (!toastEl) return;
  toastEl.textContent = msg;
  toastEl.classList.add("visible");
  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove("visible"), 2000);
}

document.querySelectorAll("[data-copy]").forEach((btn) => {
  btn.addEventListener("click", async () => {
    const value = btn.getAttribute("data-copy");
    if (!value) return;
    try {
      await navigator.clipboard.writeText(value);
      showToast(`${translations[currentLang].copiedToast} (${value})`);
    } catch {
      showToast(value);
    }
  });
});

/* Initialize */
applyLanguage(currentLang);
