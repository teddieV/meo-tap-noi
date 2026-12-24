# Làng giấy của Mèo: luật UX và UI

Mở `ban-mau.html` để xem chất hình. File này thay cho mọi bản art direction trước đó (tranh khắc gỗ, Mèo thắp đèn).

Tên app là **Mèo Học Tiếng Anh**. “Làng giấy” chỉ là phong cách hình, không phải tên app.

Gói gốc có `ban-mau.html`, `hinh/`, `font/`, `nguon/`. Các phần đó không nằm trong repo, chủ dự án giữ file zip. Hình và font nào cần thì chép vào thư mục của app.

App dùng chủ yếu để **ôn từ vựng**. Mọi quyết định ưu tiên việc: mở app, ôn xong, thoát ra trong vài phút.

## 1. UX

### Trang chính, theo thứ tự từ trên xuống
1. Cảnh làng giấy, bên trên là một thẻ giấy ghi số từ đến hạn và nút **Ôn ngay**.
   - Có mục đến hạn: ghi đúng loại, ví dụ "10 từ và 2 câu ngữ pháp cần ôn", nút "Ôn ngay". Câu luyện nói không tính, vì có chỗ ôn riêng.
   - Không có từ đến hạn: "Hôm nay đã ôn xong", nút "Học 5 từ mới". Lấy tiếp chủ đề đang học dở, chưa có thì lấy chủ đề Công việc.
   - Người mới: "Bắt đầu với 5 từ", nút "Học thử".
2. Ô tra từ.
3. Từ theo chủ đề.
4. Từ theo bậc.
5. Ngữ pháp, bảng IPA, bảng công thức, luyện thêm: gọn lại, nằm cuối.

Trên điện thoại 375px, nút chính phải thấy được mà không cần cuộn, tính cả thanh trình duyệt. Bản mẫu để nút sát đáy màn 375×667, nên cắt cảnh thấp lại và kéo thẻ lên.

### Một lượt ôn
- Mỗi màn hình một từ, một việc. Có số thứ tự, ví dụ 3/10.
- Trả lời xong hiện ngay: đúng hay sai, nghĩa, phiên âm, câu ví dụ, nút nghe.
- Mỗi lượt 5 mục.
- Hết lượt: nói nhớ được mấy từ và khi nào ôn lại. Còn mục đến hạn thì nút ghi rõ số còn lại, ví dụ "Ôn tiếp, còn 7 mục".
- Thoát giữa chừng thì các từ đã trả lời vẫn được lưu.
- Bàn phím: Enter để tiếp tục. Không gán phím tắt khi đang gõ chữ.

### Mọi màn hình phải có đủ trạng thái
Đang tải, trống, lỗi mạng, xong. Câu báo lỗi nói rõ người học cần làm gì.

### Lỗi phải sửa trước khi làm giao diện (đã sửa, có test)
1. `srs.js`, hàm `pick`: khi không có thẻ đến hạn, "Ôn thêm" luôn trả về đúng 5 thẻ cũ.
2. `home.js`: số mục đến hạn đếm cả câu luyện nói, nhưng "Chỉ 5 phút" không ôn chúng, nên số này không về 0.
3. `siftScreen`: bấm nhầm "Biết rồi" thì không hoàn tác được.

## 2. UI

### Chất liệu
- Hình là **ảnh dựng 3D từ mô hình giấy**, nằm trong `hinh/`. Không vẽ lại bằng SVG hay CSS, vì sẽ trở về kiểu vector phẳng. Hình mới thì dựng bằng `nguon/lang-giay.py`, cùng đèn với mèo, và phải nhận ra được ở 64px.
- Nhân vật trong app là mèo, không vẽ người.
- Hình chủ đề luôn đặt trên nền kem. Trắng phải sáng và ấm, chỗ xám dùng xám ấm, không dùng tím nhạt; mép cắt tay hơi lệch.
- Màn chưa có mẫu thì tự thiết kế, lấy `mau-on-tu/` làm chuẩn chất lượng. Mẫu đã duyệt nằm trong `mau/`.
- Chữ luôn là chữ HTML đặt trên ảnh giấy, không nằm trong ảnh.
- Giấy có vân dùng cho: cảnh trang chính, thẻ từ, nút chính, màn hình hoàn thành.
- Giấy là màu phẳng cộng `van-giay.webp` lặp lại 240px. Không kéo giãn ảnh thẻ hay ảnh nút, vì vân sẽ bẩn và nút bị méo.
- Mỗi màn chỉ một thứ to nhất. Màn tập trung (ôn, học từ mới) dùng nền cảnh mờ, nút ở đáy, một con mèo; danh sách và bài đọc dùng nền kem phẳng.
- Thẻ giấy phải giãn theo chữ. Không dùng thẻ cỡ cố định như bản mẫu, vì cụm dài kèm câu ví dụ sẽ tràn.
- Danh sách, bảng, ô nhập và phần đọc dài dùng nền phẳng màu kem, không vân.
- Mỗi màn hình một con mèo.

### Màu
| Vai trò | Mã |
|---|---|
| Nền trang | #FBF5E6 |
| Nền tối quanh cảnh | #10343A |
| Chữ chính | #2C2430 |
| Chữ phụ | #5C5160 |
| Nút chính, nghĩa của từ | #8E261C tới #C9402E |
| Xanh lá, đúng | #235A52 |
| Vàng, nhấn nhẹ | #E9B24A |

Chữ thường phải đạt tương phản ít nhất 4.5:1. Chữ kem #FFF3DA trên #C9402E chỉ đạt 4.48, nên chữ nhỏ đặt trên đỏ đậm hơn, gần #8E261C. Vàng #E9B24A không dùng làm màu chữ trên nền kem. Đúng và sai không chỉ phân biệt bằng màu, phải có cả chữ.

### Chữ
- **Baloo 2** (trong `font/`): 800 cho tiêu đề và từ tiếng Anh, 600 cho nút.
- **Manrope** (đã có trong app): phần đọc, câu ví dụ, danh sách.
- Phiên âm giữ font đang dùng.

### Chuyển động
- Thẻ mới đung đưa nhẹ một lần, dưới 0.5 giây. Không có gì lặp mãi.
- Người bật "giảm chuyển động" thì tắt hết.

## 3. Kỹ thuật
- Không đổi khóa `meo-tap-noi` hay cấu trúc `localStorage`.
- CSP hiện chỉ cho tài nguyên từ chính web, và chặn script lẫn thẻ style viết trong HTML. Bản mẫu có cả hai và tải font từ Google, nên đừng chép nguyên; tách CSS, JS ra file và dùng font trong `font/`.
- Font, `nen.webp`, `meo.webp`, `van-giay.webp` thêm vào `FILES` trong `sw.js` và tăng số phiên bản cache.
- Điện thoại chỉ tải `tall.webp`, máy tính chỉ tải `wide.webp`. Vì vậy không đưa hai ảnh này vào `FILES`; máy dùng ảnh nào thì lưu sẵn ảnh đó để xem khi mất mạng.
- Trang chính chuyển động: `js/lang.js` đặt các lớp trong `hinh/dong/` lên ảnh tĩnh. Làm lại lớp: chạy `lang-giay.py` chế độ `wide lop` và `tall lop`, rồi `ghep-lop.py`. Đổi cảnh thì phải xuất lại lớp, nếu không sẽ lệch.
- Không thêm thư viện.
- `nguon/lang-giay.py` là mã dựng cảnh bằng Blender, chỉ dùng khi cần xuất hình mới. Không đưa vào web.

## 4. Thứ tự làm
Làm trên nhánh `lang-giay`, mỗi bước một commit, push nhánh rồi dừng cho chủ dự án xem. GitHub Pages lấy từ `main`, nên không merge vào `main` khi chủ dự án chưa nói.

1. Sửa 3 lỗi ở mục 1. **Đã xong.**
2. Màu, chữ, nút, thẻ dùng chung. **Đã xong.** Thẻ giấy là lớp `.flash`, nút giấy là `.btn.main` trong `css/app.css`.
3. Trang chính. **Đã xong.** Cảnh lấy `hinh/tall.webp` hoặc `hinh/wide.webp`; thẻ mời treo hai khuy, mép xé bằng `hinh/khuy.webp`, `hinh/mep-ngang.webp`, `hinh/mep-doc.webp` lặp lại nên thẻ vẫn giãn theo chữ.
4. Lượt ôn: **thẻ ôn và gõ đáp án đã xong.** Màn hình hoàn thành và nút “Ôn tiếp, còn N mục” **đã xong**, mọi màn báo xong dùng chung `finished()` trong `js/ui.js`.
5. Chủ đề: **đã xong.** Bậc: **đã xong.** Tra từ: **đã xong.**
6. Các trang còn lại.

Màn chọn chủ đề đã vào app theo `mau/chu-de.html?v=a`. 20 hình đã duyệt: bản nét ở `mau/hinh-net/`, bản dùng trong app là `hinh/chu-de/<mã chủ đề>.webp`, 320px, có trong `FILES` để xem khi mất mạng.

## 5. Coi là xong khi
- [ ] Từ trang chính tới từ đầu tiên cần ôn chỉ mất một lần bấm.
- [ ] Ở 375px, nút chính hiện sẵn và không trang nào tràn ngang.
- [ ] Dùng được hết lượt ôn chỉ bằng bàn phím.
- [ ] Đủ trạng thái trống, lỗi mạng, xong.
- [ ] Tiến độ cũ còn nguyên sau khi cập nhật.
- [ ] Mở được khi mất mạng, sau lần đầu.
- [ ] Console không có lỗi mới.
