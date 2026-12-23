# Mẫu màn hình ôn từ

Mẫu này **thay cho** cách dùng `card.webp` và `btn.webp` trong THIET-KE.md. Bỏ hai ảnh đó khỏi app: kéo giãn chúng làm vân giấy to, bẩn và nút bị méo.

## Vì sao bản cũ xấu
- Ảnh giấy bị kéo giãn nên vân lấn át chữ.
- Tám kiểu chữ xếp cách đều nhau, mắt không biết nhìn đâu trước.
- Hai nút hai chất liệu, cỡ khác nhau.
- Nền trống, mất hẳn thế giới làng giấy.

## Luật áp dụng cho mọi màn hình
1. Giấy là **màu phẳng + `van-giay.webp` lặp lại**, co giãn theo nội dung mà không méo. Không kéo giãn ảnh giấy.
2. Mỗi màn hình có một thứ to nhất. Mặt trước: từ tiếng Anh. Mặt sau: nghĩa tiếng Việt.
3. Hai nút trả lời cùng cỡ, cùng chất liệu, nằm ở đáy màn hình trong tầm ngón cái.
4. Nút nghe là nút tròn nhỏ cạnh từ.
5. Màn hình tập trung (ôn, học từ mới, hoàn thành) dùng nền cảnh mờ `nen.webp`. Danh sách và bài đọc dùng nền kem phẳng.
6. Mèo `meo.webp` ngó qua mép thẻ, mỗi màn hình một con.

HTML, CSS, JS đã tách riêng nên hợp CSP của app. Manrope và phiên âm lấy từ app, dữ liệu trong `on-tu.js` chỉ là mẫu.
