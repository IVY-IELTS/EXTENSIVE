# IVY IELTS Extensive

Web học khoá Extensive (đầu vào 5.5, đầu ra 6.5+). Web tĩnh, không cần cài đặt hay build.

- `index.html`: Listening (11 unit) và Reading (10 unit): Learn, Game, Practice, Review, Pre, Post, Vocabulary Test. Có tab Actual Test (Listening, Reading)
- `writing.html`: Writing Task 1 (5 unit) và Task 2 (6 unit)
- `teacher.html`: trang giáo viên (lớp, tài khoản học sinh, giao bài, điểm danh, báo cáo)

## Tài khoản và trang giáo viên

- Bật bằng cách dán cấu hình Firebase vào `js/firebase-config.js`. Để `null` thì web chạy không cần tài khoản, tiến độ chỉ lưu trên máy.
- Lớp, tài khoản và điểm lưu ở Firebase chung với web IVY Vocab. Quyền xem do Rules của Firebase đó quyết định; web này không cần sửa Rules. Cách lưu ghi ở phần giữa `js/fb.js`. Lớp Extensive có mã bắt đầu bằng `EXT-`.
- Cả web bị khoá cho đến khi đăng nhập (`<body class="locked">`): học sinh dùng tài khoản cô cấp ở `teacher.html`, giáo viên dùng email giáo viên của web Vocab. Đây là khoá ở giao diện; repo và các tệp dữ liệu vẫn công khai với người biết địa chỉ tệp.
- Giáo viên đăng nhập bằng tài khoản giáo viên của web Vocab. Thêm hoặc khoá giáo viên: làm ở mục Quản trị của trang giáo viên Vocab.
- `js/teacher-demo.js`: lớp mẫu với dữ liệu bịa, mở bằng địa chỉ `teacher.html#mau`.
- `js/cloud.js` đăng nhập học sinh, đồng bộ tiến độ, ghi nhật ký học; `js/cloud-writing.js` cho trang Writing; `js/teacher.js` và `js/teacher-report.js` cho trang giáo viên.

## Sửa nội dung

| Muốn sửa | Mở file |
|---|---|
| Từ vựng, Vocabulary Test, chant | `js/data.js` (`example` là câu trên flashcard, `gap` là câu dùng cho bài điền từ) |
| Bài Pre, Post của Listening, Reading | `data/L1-pre.json` … `data/R10-post.json` |
| Bối cảnh, đoạn đọc, đoạn nghe và câu hỏi trong game | `js/games-data.js` |
| Đề Actual Test: danh sách, tên, tháng | `js/actual-data.js` |
| Đề Actual Test: câu hỏi, bài đọc, đáp án (`key`) | `actual/data/<id>-listening.json`, `actual/data/<id>-reading.json`; hình ở `actual/img/`, audio ở `actual/audio/` |
| Actual Test: lời giải (`ex`), chỗ có đáp án trong bài (`ev`), lời thoại kèm giây (`tr`) | `actual/ex/<id>-listening.json`, `actual/ex/<id>-reading.json`; trang hiển thị `js/actual-review.js` |
| Ẩn hoặc hiện một đề Actual Test | thêm hoặc bỏ `"hide": 1` ở `js/actual-data.js` (đề hiện ra phải có tệp trong `actual/ex/`) |
| Lời giải thích sau mỗi câu của Ai nói dối và các game Xưởng | `js/play-why.js` |
| Bảng quy đổi band | đầu file `js/actual.js` (`AT_LV`) |
- `js/post-exam.js`: các bài Post nhóm Further practice thuộc dạng đề IELTS, mở bằng giao diện của Actual Test (dữ liệu vẫn ở `data/<unit>-post.json`)
| Từ vựng Writing | `js/writing-units.js` |
| Bài Writing | `content/` |

Trong file bài tập, `⟦0⟧` là ô trả lời số 0 và đáp án nằm ở mục `a` theo cùng thứ tự (đếm từ 0).

## Lưu ý

- Bài làm lưu trên trình duyệt của học viên. Học viên bấm "Nộp kết quả" rồi sao chép gửi cô.
- Đáp án nằm trong các file dữ liệu để web tự chấm, nên người rành kỹ thuật có thể xem được.
- Audio Listening phát từ Google Drive, cần giữ chế độ chia sẻ công khai. Audio Reading nằm trong `audio/`.
- Muốn chạy thử trên máy: `python3 -m http.server` rồi mở `http://localhost:8000` (mở thẳng file sẽ không tải được bài Pre, Post).
- Game: mỗi unit tối đa 12 trò, câu nào cũng có giới hạn thời gian và nút gợi ý. `js/games.js` là cách chơi và danh sách trò của từng unit, `js/stage.js` là 5 cảnh sân khấu (đấu quái, bắc cầu, thắp đèn, công phá lâu đài, sút bóng), `js/arcade.js` là Ghép thẻ, Đua thuyền, Spelling Bee, `js/core.js` có Đấu trường, Mưa thiên thạch, Đố vui, `js/play.js` là 10 trò luyện kỹ năng (Người đưa hàng, Xưởng chế tạo, Khách đổi ý, Trạm thu ý, Domino, Bẻ ghi tàu, Bảng tin, Ai nói dối, Soát báo, Bắn bóng bay), giao diện ở `play.css`.
- Muốn sửa nội dung các trò luyện kỹ năng: mở `js/play-data.js`, tìm mã unit (ví dụ `PRE-L3`). Riêng Bắn bóng bay lấy câu ở mục `4` trong `js/games-data.js`.
- Nội dung câu hỏi game: `js/games-data.js` (`syn` là từ gần nghĩa: đáp án đúng đứng đầu, sau đó là từ gây nhiễu). Audio gốc cắt cho game ở `audio/goc/`; câu không có mốc `at` thì đọc bằng giọng máy.
- Đáp án Writing Task 2: mục `key` trong `content/t2-u1..6.json`, theo mã ô trả lời; `x` là chấm đúng/sai, `s` là câu mẫu để so, `n` là gợi ý trả lời.
- Hình từ vựng chưa có bản 3D dùng Fluent Emoji 3D (Microsoft, giấy phép MIT) trong `pics/`.
- Đồ họa 3D tự dựng bằng Blender, để trong `g3/`: `i` hình thay emoji (tên tệp là mã emoji), `w` minh họa từ vựng (`<unit>-<từ>.webp`), `s` nhân vật và đồ vật, `b` bối cảnh, `l` cảnh từng bước của game quy trình, `a` âm thanh. Danh sách tệp ở `js/g3-list.js`: thêm hình mới thì thêm tên vào đây. `js/em3d.js` tự thay emoji trong chữ bằng hình; `js/g3.js` là nhân vật, hiệu ứng nổ vỡ và âm thanh đúng, sai, nổ, thắng, nước; giao diện ở `g3.css`.
