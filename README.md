# Mèo Học Tiếng Anh

App tự học tiếng Anh cho người Việt: ngữ pháp theo bậc A1–C2, từ vựng theo chủ đề, từ vựng theo bậc, tra từ, bảng IPA và bảng công thức. Có thêm khóa 10 bài và phần luyện nói. Miễn phí, chạy trên Chrome hoặc Edge, cài được trên Windows và Android.

- **Chạy thử trên máy:** `npm start`, rồi mở http://localhost:8080
- **Kiểm tra:** `npm test` và `npm run e2e` (cần Playwright)
- **Thêm bài học:** ngữ pháp ở `js/ngu-phap-a.js`, `-b.js`, `-c.js`; từ theo chủ đề ở `js/vocab-more.js`; từ theo bậc ở `scripts/bac/` rồi chạy `scripts/build-levels.py`; bảng công thức ở `js/cong-thuc.js`; bảng IPA ở `js/am.js`; khóa 10 bài ở `js/course.js`; luyện nói ở `js/lessons.js`. Đừng đổi id hay thứ tự của từ và câu đã có, vì tiến độ của người học lưu theo id. Khi đổi file, tăng số trong `CACHE` ở `sw.js`.
- **Đăng lên mạng:** Settings, Pages, Deploy from a branch, chọn nhánh và thư mục `/ (root)`.

Tiến độ nằm trong trình duyệt của người học và không được gửi lên đây. Nhận dạng giọng nói do trình duyệt lo và có thể gửi âm thanh tới Google hoặc Microsoft.

Toàn bộ bài học được soạn riêng cho app. Trừ từ điển, tài liệu của nơi khác chỉ dẫn link. Đừng đưa sách có bản quyền, như bộ đề Cambridge IELTS, vào repo công khai này.

## Nguồn mở

- Từ điển Anh–Việt rút gọn: `data/tu-dien.txt`, CC BY-SA 4.0. Nguồn và những gì đã đổi: `data/NGUON.md`. Tạo lại bằng `scripts/build-dict.py`.
- Phiên âm: ipa-dict, MIT (`data/LICENSE-ipa-dict.txt`).
- Từ theo bậc: `data/tu-theo-bac.txt`, bậc lấy từ CEFR-J 1.5 và Octanove Vocabulary Profile C1/C2 (CC BY-SA 4.0), nghĩa tự soạn. Chi tiết: `data/NGUON.md`.
- Soát lỗi viết: Harper 3.2.0, Apache 2.0 (`lib/harper/LICENSE`). `harper.bin` là bản nén gzip của `harper_wasm_slim_bg.wasm`, không sửa gì.
- Từ dễ gõ nhầm và từ đồng âm: `js/tu-khac.js`, tạo lại bằng `scripts/build-tu-khac.mjs` khi thêm từ mới. Độ thông dụng lấy từ wordfreq, nghĩa ngắn tự soạn ở `scripts/tu-khac-nghia.txt`.
- Đổi file trong `data/` hoặc `lib/` thì tăng số trong `LIB` ở `sw.js`.

Font Manrope (`fonts/OFL.txt`) và Baloo 2 (`fonts/OFL-Baloo2.txt`) theo giấy phép OFL.
