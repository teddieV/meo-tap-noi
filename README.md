# Mèo Học Tiếng Anh

App tự học tiếng Anh cho người Việt: từ vựng, ngữ pháp, đọc, nghe, viết ngắn, kèm luyện nói tùy chọn. Miễn phí, chạy trên Chrome hoặc Edge, cài được trên Windows và Android.

- **Chạy thử trên máy:** `npm start`, rồi mở http://localhost:8080
- **Kiểm tra:** `npm test` và `npm run e2e` (cần Playwright)
- **Thêm bài học:** sửa `js/course.js` (bài chính), `js/vocab.js` (từ theo chủ đề) hoặc `js/lessons.js` (luyện nói). Khi đổi file, tăng số trong `CACHE` ở `sw.js`.
- **Đăng lên mạng:** Settings, Pages, Deploy from a branch, chọn nhánh và thư mục `/ (root)`.

Tiến độ nằm trong trình duyệt của người học và không được gửi lên đây. Nhận dạng giọng nói do trình duyệt lo và có thể gửi âm thanh tới Google hoặc Microsoft.

Toàn bộ bài học được soạn riêng cho app. Trừ từ điển, tài liệu của nơi khác chỉ dẫn link. Đừng đưa sách có bản quyền, như bộ đề Cambridge IELTS, vào repo công khai này.

## Nguồn mở

- Từ điển Anh–Việt rút gọn: `data/tu-dien.txt`, CC BY-SA 4.0. Nguồn và những gì đã đổi: `data/NGUON.md`. Tạo lại bằng `scripts/build-dict.py`.
- Phiên âm: ipa-dict, MIT (`data/LICENSE-ipa-dict.txt`).
- Soát lỗi viết: Harper 3.2.0, Apache 2.0 (`lib/harper/LICENSE`). `harper.bin` là bản nén gzip của `harper_wasm_slim_bg.wasm`, không sửa gì.
- Đổi file trong `data/` hoặc `lib/` thì tăng số trong `LIB` ở `sw.js`.

Font Manrope và Baloo 2 theo giấy phép OFL (`fonts/OFL.txt`, `fonts/OFL-Baloo2.txt`).
