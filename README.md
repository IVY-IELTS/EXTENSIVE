# IVY IELTS Extensive

Web học khoá Extensive (đầu vào 5.5, đầu ra 6.5+). Web tĩnh, không cần cài đặt hay build.

- `index.html`: Listening (11 unit) và Reading (10 unit): Learn, Game, Practice, Review, Pre, Post, Vocabulary Test. Có tab Actual Test (Listening, Reading)
- `writing.html`: Writing Task 1 (5 unit) và Task 2 (6 unit)

## Sửa nội dung

| Muốn sửa | Mở file |
|---|---|
| Từ vựng, Vocabulary Test, chant | `js/data.js` |
| Bài Pre, Post của Listening, Reading | `data/L1-pre.json` … `data/R10-post.json` |
| Bối cảnh, đoạn đọc, đoạn nghe và câu hỏi trong game | `js/games-data.js` |
| Đề Actual Test, đáp án (`key`) | `js/actual-data.js`, audio và hình ở `actual/` |
| Bảng quy đổi band | đầu file `js/actual.js` (`AT_LV`) |
| Từ vựng Writing | `js/writing-units.js` |
| Bài Writing | `content/` |

Trong file bài tập, `⟦0⟧` là ô trả lời số 0 và đáp án nằm ở mục `a` theo cùng thứ tự (đếm từ 0).

## Lưu ý

- Bài làm lưu trên trình duyệt của học viên. Học viên bấm "Nộp kết quả" rồi sao chép gửi cô.
- Đáp án nằm trong các file dữ liệu để web tự chấm, nên người rành kỹ thuật có thể xem được.
- Audio Listening phát từ Google Drive, cần giữ chế độ chia sẻ công khai. Audio Reading nằm trong `audio/`.
- Muốn chạy thử trên máy: `python3 -m http.server` rồi mở `http://localhost:8000` (mở thẳng file sẽ không tải được bài Pre, Post).
- Game: mỗi unit tối đa 12 trò, câu nào cũng có giới hạn thời gian và nút gợi ý. `js/games.js` là cách chơi và danh sách trò của từng unit, `js/village.js` dựng cảnh 3D (three.js, giấy phép MIT, để sẵn trong `js/vendor/`), `js/arcade.js` là Ghép thẻ, Đua thuyền, Spelling Bee, `js/core.js` có Đấu trường, Mưa thiên thạch, Đố vui, `js/play.js` là 10 trò luyện kỹ năng (Người đưa hàng, Xưởng chế tạo, Khách đổi ý, Trạm thu ý, Domino, Bẻ ghi tàu, Bảng tin, Ai nói dối, Soát báo, Bắn bóng bay), giao diện ở `play.css`.
- Muốn sửa nội dung các trò luyện kỹ năng: mở `js/play-data.js`, tìm mã unit (ví dụ `PRE-L3`). Riêng Bắn bóng bay lấy câu ở mục `4` trong `js/games-data.js`.
- Nội dung câu hỏi game: `js/games-data.js` (`syn` là từ gần nghĩa: đáp án đúng đứng đầu, sau đó là từ gây nhiễu). Audio gốc cắt cho game ở `audio/goc/`; câu không có mốc `at` thì đọc bằng giọng máy.
- Đáp án Writing Task 2: mục `key` trong `content/t2-u1..6.json`, theo mã ô trả lời; `x` là chấm đúng/sai, `s` là câu mẫu để so, `n` là gợi ý trả lời.
- Hình minh hoạ: Fluent Emoji 3D (Microsoft, giấy phép MIT).
