export const demoPaths = [
  { id: "ui-ux-starter", slug: "ui-ux-starter", title: "Thiết kế UI/UX từ đầu", summary: "Biến một ý tưởng nhỏ thành prototype có thể bấm thử.", category: "design", session_count: 8 },
  { id: "short-video", slug: "short-video", title: "Dựng video ngắn", summary: "Tập kể chuyện bằng khung hình, nhịp cắt và âm thanh.", category: "creative", session_count: 6 },
  { id: "first-website", slug: "first-website", title: "Làm website đầu tiên", summary: "Từ trang tĩnh đến một sản phẩm nhỏ có người dùng.", category: "technology", session_count: 9 },
  { id: "photo-story", slug: "photo-story", title: "Kể chuyện bằng ảnh", summary: "Thử bố cục, ánh sáng và tạo một bộ ảnh có chủ đề.", category: "creative", session_count: 5 },
  { id: "english-speaking", slug: "english-speaking", title: "Tiếng Anh giao tiếp tự tin", summary: "Tập nói trong tình huống đời thường, từng chút một.", category: "life", session_count: 10 },
  { id: "content-writing", slug: "content-writing", title: "Viết nội dung cuốn hút", summary: "Tìm góc nhìn, viết bản nháp và chỉnh bằng phản hồi.", category: "life", session_count: 7 },
];

export const demoGroups = [
  { id: "first-website-together", slug: "first-website-together", name: "Cùng làm website đầu tiên", skill: "Web development", description: "Mỗi tuần một phần nhỏ · Thân thiện với người mới" },
  { id: "creative-corner", slug: "creative-corner", name: "Creative corner: video & ảnh", skill: "Video / Photography", description: "Chia sẻ bản nháp, góp ý nhẹ nhàng" },
  { id: "english-coffee-chat", slug: "english-coffee-chat", name: "English coffee chat", skill: "English speaking", description: "Gặp trực tuyến cuối tuần · Mọi trình độ" },
];

export const demoProjects = [
  { id: "sample-1", user_id: "demo-1", author: "Minh Anh", skill: "UI/UX", title: "Bản nháp trang giới thiệu quán cà phê", description: "Mình vừa ghép xong bố cục đầu tiên. Đang thử làm menu dễ đọc hơn trên điện thoại — góp ý giúp mình với!", likes: 18, created_at: new Date().toISOString(), sample: true },
  { id: "sample-2", user_id: "demo-2", author: "Quốc Bảo", skill: "VIDEO", title: "Tập cắt video 30 giây đầu tiên", description: "Thử dùng nhịp cắt nhanh hơn. Lần này mình đã hoàn thành thay vì để bản nháp nằm trong máy.", likes: 12, created_at: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(), sample: true },
  { id: "sample-3", user_id: "demo-3", author: "Linh Chi", skill: "BRANDING", title: "Moodboard cho thương hiệu nến nhỏ", description: "Mình gom màu và font theo cảm giác ấm áp. Đang tìm cách để thiết kế nhìn rõ hơn khi thu nhỏ.", likes: 26, created_at: new Date(Date.now() - 22 * 60 * 60 * 1000).toISOString(), sample: true },
];

export const demoTasks = [
  { id: "demo-task-1", title: "Chọn một kỹ năng muốn thử trong tuần này", completed_at: null, due_on: null },
  { id: "demo-task-2", title: "Làm bản nháp đầu tiên trong 25 phút", completed_at: null, due_on: null },
  { id: "demo-task-3", title: "Chia sẻ một câu hỏi để xin góp ý", completed_at: null, due_on: null },
];
