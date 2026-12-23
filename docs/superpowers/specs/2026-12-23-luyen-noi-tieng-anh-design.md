# App luyện nói tiếng Anh: bản thiết kế

Trạng thái: đã duyệt

## Vì sao làm
App miễn phí cho người tự học, muốn nói được tiếng Anh khi giao tiếp và đi làm. Học linh hoạt, theo cụm câu. Chạy trên Windows và Android.

## Mục tiêu
- Mở app là có bài để nói ngay, không phải tự tìm tài liệu.
- Nói được các cụm câu cốt lõi khi không nhìn chữ, và thay chi tiết của mình vào.
- Ngày chán vẫn làm được một phiên khoảng 5 phút.

## Không làm trong bản đầu
Google Sheet, lịch theo ngày, tài khoản, đồng bộ tự động, widget Android, AI trò chuyện, chấm phát âm.

## Điều phải tránh
- Dồn nợ bài hoặc trách người dùng vì nghỉ học.
- Bắt trả tiền ở bất kỳ bước nào.
- Hiện điểm khiến người dùng tưởng là điểm phát âm.

## Các cách đã cân nhắc
- **A. Web app riêng (đã chọn).** Miễn phí, luyện nói được, không cần tài khoản Claude để học. Đổi lại chưa có widget và mỗi máy lưu tiến độ riêng.
- **B. App trong Claude + Google Sheet + widget.** Gần prompt gốc nhất, nhưng phụ thuộc tài khoản và chưa chắc dùng được micro.
- **C. Anki và video có sẵn.** Học được ngay, nhưng phải tự tìm và ráp bài.

## Màn hình
1. **Bản đồ:** mèo đen đứng ở bài kế tiếp. Mỗi chặng là một vùng đất có cảnh động nhẹ. Hai nút: "Học bài tiếp" và "Chỉ 5 phút". Bài đã học mở lại được bất cứ lúc nào.
2. **Bài học:** bốn bước bên dưới, thoát giữa chừng thì lần sau học tiếp.
3. **Kho câu:** mọi cụm câu đã học, tìm không dấu, bấm để nghe hoặc nói lại.
4. **Cài đặt:** mức trợ giúp, tốc độ và giọng đọc, xuất/nhập tiến độ, link tạo nhắc nhở trên Google Calendar (tùy chọn).

## Một bài học (khoảng 15 phút)
Mỗi bài có 5 cụm câu quanh một tình huống. Mỗi cụm có câu mẫu, nghĩa tiếng Việt, chỗ trống để thay chi tiết và ghi chú dùng khi nào.
1. **Nghe và nhại:** nghe mẫu tốc độ thường hoặc chậm, rồi nói theo.
2. **Che chữ:** chỉ thấy nghĩa tiếng Việt, tự nói tiếng Anh. App tô những từ thiếu hoặc sai.
3. **Thay chi tiết:** nói lại cụm câu với thông tin của mình.
4. **Câu hỏi bất ngờ:** nghe hai câu hỏi chưa báo trước rồi trả lời. App cho biết đã dùng cụm nào, đưa câu trả lời mẫu, và người học tự đánh giá.

**"Chỉ 5 phút":** tối đa 5 câu đến hạn ôn. Nếu không có câu đến hạn thì ôn câu yếu nhất. Chưa học gì thì làm bước 1 của bài đầu.

## Quy tắc
- **Kiểm tra câu nói:** bỏ hoa thường và dấu câu, coi dạng rút gọn như dạng đầy đủ (I'm = I am), so từng từ theo thứ tự. Đạt khi đúng từ 80% số từ cố định. Chỗ trống nhận mọi từ. Ghi rõ đây là kiểm tra từ, không phải phát âm.
- **Ôn lại:** đúng thì cách 1, 3, 7, 14, 30 ngày; sai thì quay về 1 ngày. Mỗi phiên tối đa 5 câu. Câu trễ hạn chờ ở phiên sau, không hiện con số nợ.
- **Mức trợ giúp:** lần đầu có kiểm tra 6 câu, bỏ qua được. Kết quả chọn một trong ba mức gợi ý ở bước 2: hiện chữ cái đầu của mỗi từ, chỉ hiện từ đầu tiên, hoặc không gợi ý. Nội dung bài khởi điểm ở mức B1.
- **Mèo tiến:** khi xong cả bốn bước của một bài. Không có chuỗi ngày liên tiếp để mất.

## Nội dung
Bản đầu gồm 10 bài, 50 cụm câu, 20 câu hỏi bất ngờ, tự soạn, không chép từ giáo trình.
- **Chặng 1, Làng Khởi Hành:** giới thiệu bản thân, kể việc học, điểm mạnh, sở thích, nhờ người khác nói lại.
- **Chặng 2, Rừng Phỏng Vấn:** "Tell me about yourself", vì sao muốn làm ở đây, khoảng trống trong CV, kể một lần giải quyết vấn đề, hỏi lại nhà tuyển dụng.

Dùng thử ổn mới thêm chặng 3 (tuần đầu đi làm) và chặng 4 (nói chuyện hằng ngày). Khi người dùng chọn được nghề thì thêm chặng riêng.

## Cách làm
- HTML, CSS và JavaScript thuần, không framework, không bước build. Bài học nằm trong file dữ liệu riêng để dễ thêm.
- Giọng đọc và nhận dạng giọng nói dùng tính năng có sẵn của trình duyệt (Web Speech API).
- Cài được như app trên Windows và Android. Font Manrope đi kèm app.
- Đăng trên GitHub Pages. Tiến độ lưu trong trình duyệt, không gửi lên repo.
- Chuyển máy bằng file xuất/nhập. Nhập sẽ thay tiến độ hiện tại nên phải hỏi trước.

## Khi có trục trặc
- Không có micro, bị từ chối quyền, mất mạng hoặc trình duyệt không hỗ trợ: vẫn học được, người dùng tự nói rồi tự chấm "Nhớ" hoặc "Chưa nhớ".
- Không có giọng đọc tiếng Anh: hiện chữ và hướng dẫn cài giọng.
- File nhập bị hỏng: báo lỗi, giữ nguyên tiến độ cũ.
- Lần đầu bật micro: nói rõ giọng có thể được gửi tới Google hoặc Microsoft để nhận dạng.

## Kiểm tra trước khi bàn giao
- Test tự động cho so câu, lịch ôn, tiến độ và xuất/nhập.
- Chạy thử trọn một bài trên trình duyệt ở cỡ máy tính và điện thoại, có và không có micro (dùng nhận dạng giả lập).
- Micro và giọng đọc thật phải do người dùng thử trên Windows và Android, vì môi trường dựng app không có.
- Người dùng quen giảm chuyển động thì tắt cảnh động; mọi nút dùng được bằng bàn phím.

## Người làm tự quyết
Bố cục chi tiết, màu sắc, hình vẽ mèo và cảnh vật, cách chia file.
