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
- Game: `js/village.js` dựng làng 3D (three.js, giấy phép MIT, để sẵn trong `js/vendor/`), `js/games.js` là cách chơi. Audio gốc cắt cho game nằm ở `audio/goc/`; câu không có mốc `at` thì đọc bằng giọng máy.
- Trong `js/games-data.js`, `m1` là Màn 1 (dựa trên student book), `m2` là Màn 2 (nội dung viết thêm).
- Hình minh hoạ: Fluent Emoji 3D (Microsoft, giấy phép MIT).
- Actual Test: mỗi đề là một phần tử trong `js/actual-data.js`, có `listening`, `reading` hoặc cả hai. Tên hiện trên web là tên kỹ năng ghép với `title`, ví dụ `Actual Test 2` thành Listening Actual Test 2 và Reading Actual Test 2. Note và highlight lưu cùng bài đang làm dở, nộp bài thì xoá.
