# Mèo Học Tiếng Anh: tài liệu phát triển

Trang giới thiệu cho người ngoài ở `README.md`. Đường dẫn trong file này tính từ thư mục gốc của repo. Ảnh của trang giới thiệu nằm ở `docs/hinh/`, app không tải chúng.

App tự học tiếng Anh cho người Việt: ngữ pháp theo bậc A1–C2, từ vựng theo chủ đề, từ vựng theo bậc, tra từ, bảng IPA và bảng công thức. Có thêm khóa 10 bài và phần luyện nói. Miễn phí, chạy trên Chrome hoặc Edge, cài được trên Windows và Android.

- **Chạy thử trên máy:** `npm start`, rồi mở http://localhost:8080
- **Kiểm tra:** `npm test` và `npm run e2e` (cần Playwright)
- **Kiểm tra** chạy lần lượt, đừng chạy hai bộ e2e cùng lúc vì máy chậm thì báo hỏng oan. Trọn bộ e2e mất hơn 2 phút; chạy riêng vài phần: `ONLY=kinds,afterReview node tests/e2e.cjs`.
- **Thêm bài học:** ngữ pháp ở `js/ngu-phap-a.js`, `-b.js`, `-c.js`; từ theo chủ đề ở `js/vocab-more.js`; từ theo bậc ở `scripts/bac/` rồi chạy `scripts/build-levels.py`; bảng công thức ở `js/cong-thuc.js`; bảng IPA ở `js/am.js`; khóa 10 bài ở `js/course.js`; luyện nói ở `js/lessons.js`. Đừng đổi id hay thứ tự của từ và câu đã có, vì tiến độ của người học lưu theo id. Khi đổi file, tăng số trong `CACHE` ở `sw.js`.
- **Đăng lên mạng:** trang thật https://teddiev.github.io/meo-tap-noi/ lấy từ nhánh `main` (GitHub Pages, thư mục gốc). Làm trên `lang-giay`, chủ app duyệt rồi mới gộp vào `main`. Vài phút sau trang tự lên bản mới, xem số trong `CACHE` ở `sw.js`.

## Cách học (bản 59)

- **Lịch ôn** (`js/srs.js`): 1, 3, 7, 14, 30 ngày. Sai thì về mốc đầu. Không đổi các mốc này.
- **Kiểu câu khi ôn** (`js/kieu-on.js`) đổi theo `step` của thẻ: 0 và 1 nhìn nghĩa, 2 nghe rồi gõ, từ 3 nhìn hình và câu. Thiếu giọng, hình hay câu thì tự về kiểu nhìn nghĩa. Tắt được trong Cài đặt.
- **Chấm gần đúng** (`js/chinh-ta.js`): sai một chữ, sai dạng, cụm thiếu một từ hoặc sai giới từ thì cho gõ lại một lần. Gõ ra từ khác có thật thì sai luôn.
- **Trang chính mời gì** (`js/home.js`): có mục đến hạn thì ôn, không thì theo trình độ đã chọn (`path` trong tiến độ). `nextLesson()` cho nút học tiếp ở cuối lượt ôn. Quên quá nửa lượt thì nút chính là "Về trang chính".
- **Từ đã học** (`bankScreen` trong `js/study.js`, đếm ở `js/on-tap.js`): nhớ lâu là `step` từ 3; hay quên là đang học mà sai từ hai lần; từ bấm "Biết rồi" có hạn `9999-12-31` và không tính vào hai số trên.
- **Từ có hai khóa** (`js/trung.js`): cùng một từ ở chủ đề và ở bậc được coi là một lúc đọc, không sửa dữ liệu đã lưu.
- **Tra từ** (`js/look.js`, `js/dict.js`, `js/viet-anh.js`): gợi ý khi sai chính tả, tách từng từ trong cụm, tra ngược tiếng Việt xếp từ hay gặp trước. Từ app dạy thì nghĩa trên thẻ đứng đầu (`withCards` ở `js/bac.js`); chưa tải được danh sách bậc thì tra như cũ. Từ có cả thẻ Nền tảng và thẻ theo bậc thì gộp một dòng, Nền tảng trước; từ nào cần bậc trước thì ghi ở `LINES`. Gợi ý nghĩa khi tự thêm từ dùng cùng quy tắc.
- Trường mới trong tiến độ phải đi qua `clean()` ở `js/store.js`, và file tiến độ cũ vẫn phải nhập được.

Thiết kế ở `thiet-ke/THIET-KE.md`. Việc còn để ngỏ và lý do các lựa chọn ở `CHO-DUYET.md`.

Tiến độ nằm trong trình duyệt của người học và không được gửi lên đây. Nhận dạng giọng nói do trình duyệt lo và có thể gửi âm thanh tới Google hoặc Microsoft.

Toàn bộ bài học được soạn riêng cho app. Trừ từ điển, tài liệu của nơi khác chỉ dẫn link. Đừng đưa sách có bản quyền, như bộ đề Cambridge IELTS, vào repo công khai này.

## Nguồn mở

- Từ điển Anh–Việt rút gọn: `data/tu-dien.txt`, CC BY-SA 4.0. Nguồn và những gì đã đổi: `data/NGUON.md`. Tạo lại bằng `scripts/build-dict.py`.
- Phiên âm: ipa-dict, MIT (`data/LICENSE-ipa-dict.txt`).
- Từ theo bậc: `data/tu-theo-bac.txt`, bậc lấy từ CEFR-J 1.5 và Octanove Vocabulary Profile C1/C2 (CC BY-SA 4.0), nghĩa tự soạn. Chi tiết: `data/NGUON.md`.
- Soát lỗi viết: Harper 3.2.0, Apache 2.0 (`lib/harper/LICENSE`). `harper.bin` là bản nén gzip của `harper_wasm_slim_bg.wasm`, không sửa gì.
- Từ dễ gõ nhầm và từ đồng âm: `js/tu-khac.js`, tạo lại bằng `scripts/build-tu-khac.mjs` khi thêm từ mới. Độ thông dụng lấy từ wordfreq, nghĩa ngắn tự soạn ở `scripts/tu-khac-nghia.txt`.
- Từ hay gặp để xếp thứ tự khi tra: `js/tu-hay-gap.js`, tạo lại bằng `scripts/build-hay-gap.mjs`. Hai script này cần một file tần suất, mỗi dòng là từ, TAB, điểm zipf, lấy từ `wordfreq` của Python (`top_n_list` và `zipf_frequency`).
- Đổi file trong `data/`, `lib/`, `nhac/` hoặc `hinh/truyen/` thì tăng số trong `LIB` ở `sw.js`, máy người học sẽ tải lại từ điển (3,5 MB) một lần. Vẽ lại hình trong `hinh/tu/` thì tăng `PICS`.

Font Manrope (`fonts/OFL.txt`) và Baloo 2 (`fonts/OFL-Baloo2.txt`) theo giấy phép OFL.
