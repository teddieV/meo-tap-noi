# Hiện trạng và việc còn để ngỏ

## Hiện trạng
- Trang thật và `main` đang ở bản 57. Đợt 1 và đợt 2 của việc nâng cách học đã duyệt, đã gộp. Không còn đợt nào đang làm dở.
- `lang-giay` bằng `main`. Hai nhánh vẽ hình `hinh-tu-bac` và `hinh-tu-vung` đã gộp hết.
- Bản `main` ngay trước bản 57 (bản 56): commit `e6526a8`. Trước bản 56 (bản 55): commit `1673336`. Muốn quay lại thì hoàn tác (revert) commit merge.
- Cách app hoạt động: đọc `README.md` trước.

## Việc còn để ngỏ
Cần người dùng thử:
- Chưa thử trên điện thoại Android thật với đợt này: giọng đọc ở câu "nghe rồi gõ", bàn phím thật che màn, tốc độ gợi ý chính tả trên máy yếu. Micro với giọng người thật cũng chưa thử.

Cần bạn quyết:
- holiday đang dùng chung hình với vacation, fear dùng chung hình với afraid, nhưng hình chưa hợp câu ví dụ của hai từ này. Đề xuất: bỏ dùng chung ở `js/hinh-tu.js`, hai từ hiện bảng chữ tới khi có hình riêng.
- Tag `truoc-dot-2` chưa có trên GitHub (xem Bước 2). Không gấp.

Biết rồi, chưa sửa:
- Chọn "Mới bắt đầu" hoặc "Khá rồi" rồi mất mạng ngay thì chưa học được, vì danh sách từ theo bậc phải tải một lần.
- Tra từ lấy nghĩa đầu của từ điển mở, nên có từ nghĩa đầu lạ hoặc cổ, khác nghĩa trên thẻ (definitely từng bị vậy). Sửa từng từ thì thêm vào `scripts/nghia-thuong-gap.txt` và `data/tu-dien.txt`. Đề xuất nếu làm lớn: từ nào app có dạy theo bậc thì hiện nghĩa trên thẻ trước, như từ theo chủ đề đang làm.
- Bốn từ dễ gõ nhầm chưa có nghĩa ngắn: tory, font, frost, harper. Gõ trúng thì vẫn tính sai, chỉ thiếu dòng giải nghĩa.
- Màn rất nhỏ 320x568: 8 thẻ từ mới câu dài vẫn phải kéo nhẹ mới thấy hết.

# Nhật ký các lần duyệt

Phần dưới ghi theo thời gian, để tra lại vì sao chọn như vậy. Mục nào còn mở thì đã chép lên trên.

## Bước 2: tag "truoc-dot-2"
- GitHub từ chối quyền đẩy tag từ máy đang chạy (lỗi 403), đẩy nhánh thì được. Tag chỉ có trên máy tạm, chưa có trên GitHub.
- Bản main trước đợt 2 là commit `ff7dd0543b413de235eac8ea16a01350057bf3c1`, vẫn nằm trong lịch sử của main nên quay lại lúc nào cũng được.
- Đề xuất: vào GitHub, mục Releases, tạo tag `truoc-dot-2` trỏ vào commit đó.

## Bước 3: bậc A2
- Bốn từ có dấu ❓ ở đầu bảng `thiet-ke/ra-nghia/A2.md`: figure, gas, strike, jelly. Đã chọn sẵn một cách, đang dùng trong app.
- Cụm từ (bus stop, post office…) trước đây không có phiên âm. Nay ghép từ phiên âm từng từ, chưa ghi từ nào nhấn mạnh hơn trong cụm.

## Bước 4: bậc B1 và B2
- Chỗ chưa chắc có dấu ❓ ở đầu hai bảng `thiet-ke/ra-nghia/B1.md` và `B2.md`: charge, firm, monitor (B1); found, fellow (B2). Đã chọn sẵn một cách, đang dùng trong app.
- judge giữ nguyên như bạn đã dặn.

## Bước 5: từ bị xếp cao hơn bậc thật
- 71 từ đã xuất hiện thêm ở đúng bậc: 45 từ ở nhóm "Từ bổ sung A2", 26 từ ở nhóm "Từ bổ sung B1". 52 từ dùng chung thẻ cũ, 19 từ có thẻ riêng vì khác nghĩa hoặc khác cách đọc.
- Bốn từ bỏ lại vì nghĩa ở bậc thấp rất hiếm gặp: counter (phản bác), soil (làm bẩn), oral (kỳ thi nói), slight (sự coi thường). Đề xuất: bỏ luôn.
- Nhóm bổ sung đứng đầu bậc, nên học xong bộ đang dở thì app mời nhóm này trước. Đề xuất: giữ, vì toàn từ hay gặp.

## Bước 6: từ có ở cả chủ đề và bậc
- Làm được mà không phải sửa tiến độ đã lưu: app chỉ coi hai khóa là một lúc đọc. 219 cặp cùng nghĩa đã ghép.
- Máy nào đã học cùng một từ ở cả hai nơi thì cả hai thẻ vẫn còn, app chỉ ôn thẻ của chủ đề vì có câu ví dụ.
- 17 cặp để học riêng vì nghĩa đứng đầu khác nhau: promote, fit, full, hurt, crash, relative, record, coverage, commit, sentence, fine, review, background, book, last, grow, dry. Chưa chắc nhất là hurt, grow và background. Đề xuất: giữ riêng.

## Bước 7: tra từ bằng tiếng Việt
- Gõ có dấu thì tìm đúng dấu, gõ không dấu thì dấu nào cũng được. "con mèo", "con meo" và "mèo" đều ra cat.
- Chữ vừa là tiếng Anh vừa là tiếng Việt không dấu (can, the, ban): app hiện nghĩa tiếng Anh trước, bên dưới có tối đa 3 từ nếu bạn định gõ tiếng Việt.
- Từ do app soạn nghĩa đứng trước từ của từ điển mở. Cuối danh sách đôi khi vẫn có từ lạ hoặc cổ, vì từ điển mở không ghi độ hay gặp.

## Bước 8: trang chính chuyển động
- Đủ đuôi, chớp mắt, một tai, ba đèn lồng, ba cụm cỏ, cửa sổ, và bấm vào mèo thì mèo cười. Thêm 222 KB ảnh cho cả hai khung hình; mỗi máy chỉ tải một khung, điện thoại 90 KB, máy tính 131 KB.
- Bóng của đèn lồng và đuôi trên nền đứng yên, không chạy theo. Biên độ nhỏ nên khó thấy. Đề xuất: để vậy.
- Mới thử bằng Chrome trên máy tính ở nhiều khổ, chưa thử trên điện thoại Android thật.

## Bước 9 và 10: âm thanh và dàn mèo
- Trang nghe thử: `thiet-ke/nguon/am-thanh/nghe-thu.html`. Ảnh dàn mèo: `thiet-ke/nguon/dan-meo.webp`. Cả hai chưa gắn vào app.
- Mèo con được vẽ màu xám xanh vì bạn chưa nói màu. Đề xuất: giữ, để không lẫn với ba con kia.

## Bước 11: tự soát ở 375x667 và 1280
Đã sửa:
- Lỗi nặng do chính bước 8 gây ra: chữ, phiên âm và nút loa văng khỏi thẻ học vì trùng tên kiểu với cảnh động. Đã sửa và thêm test canh lỗi này.
- "Học kiểu cũ" thành "Học từng phần", bỏ chữ "Bản thử mới", tên bộ không còn bị ngắt giữa chừng, màn "Từ đã học" lúc trống dùng thẻ giấy.
- Tra tiếng Việt không còn lấy phần trong ngoặc kép làm nghĩa chính.

Lúc đó chưa sửa, nay đã xong cả bốn (đợt 3, truyện giấy, bản 57):
- Màn còn kiểu cũ: Khóa 10 bài, trang bài học, Luyện nói, Cài đặt, Công thức, IPA, Ngữ pháp. Truyện của Mai còn vẽ người. Đề xuất: làm Khóa 10 bài và trang bài học trước.
- Từ điển mở có nghĩa cổ hoặc thô: gõ "mèo" ra cả "puss", "mistress". Đề xuất: đẩy từ không có trong danh sách bậc xuống cuối, không xóa.
- Gõ "bạn bè" chưa ra "friend". Đề xuất: thêm danh sách nhỏ các cách nói hay gặp.
- Chữ "lướt" cạnh phiên âm khó hiểu. Đề xuất: đổi thành "nói nhanh".

# Đợt 3

## Bước 1: sửa trước khi merge
- 128 thẻ theo bậc và 12 thẻ nền tảng đổi nghĩa hoặc tách ghi chú. Ghi chú như "belong to: thuộc về ai" nằm ở ô riêng, chỉ hiện sau khi trả lời hoặc lật thẻ.
- Từ mượn như pizza, taxi, video nay được tả bằng tiếng Việt ("bánh Ý nướng, mặt phủ phô mai"), vì để nguyên thì lộ đáp án. Có cả virus, vitamin, vaccine, guitar.
- Hai từ giữ nguyên dù hơi giống tiếng Anh: balcony (ban công) và carrot (cà rốt), vì tiếng Việt chỉ có một cách gọi. Đề xuất: giữ.
- Trọng âm của 106 cụm do mình ghi theo quy tắc: danh từ ghép nhấn từ đầu, cụm động từ nhấn từ sau. cmudict không có trọng âm của cụm nên không đối chiếu được bằng máy. Vài cụm người Mỹ đọc cả hai kiểu, ví dụ ice cream, first floor.
- hurt gộp một thẻ lúc đọc, không sửa dữ liệu đã lưu. Máy học cả hai thẻ thì ôn thẻ học xa hơn, bằng nhau thì ôn thẻ có câu ví dụ.
- Tra tiếng Việt: từ hiếm nay nằm cuối, kể cả khi khớp trọn cụm. Riêng khi không có từ thường nào khớp thì từ hiếm vẫn được lên đầu.

## Bước 2: đưa lên bản thật
- Bản main ngay trước lần merge này (bản 27): commit `c337c839032ec8ae4cea8a8e6b80b285c35e2ec6`. Muốn quay lại thì hoàn tác (revert) commit merge, hoặc trỏ main về commit này.

## Bước 3: âm thanh
- "Trả lời đúng B, sai C" kêu ở mọi chỗ app chấm (gõ từ, ngữ pháp, đọc hiểu, nghe chép). Nút "Nhớ" và "Chưa nhớ" khi lật thẻ chỉ có tiếng bấm, vì đó là bạn tự chấm.
- Đang bật micro thì tiếng động cũng im, để máy khỏi nghe nhầm.
- Đỉnh tiếng to nhất khoảng 0,17 trên thang 1. Mình đo được tiếng của app, không đo được giọng đọc của máy bạn, nên cần bạn nghe thử trên điện thoại.

## Bước 4: dàn mèo
- Mèo cam đứng ở màn chọn chủ đề và trang của từng chủ đề. Mèo tam thể đứng ở màn chọn bậc và trang của từng bộ. Vào học là mèo đen.
- Mèo con ngủ ở màn mới "Mèo con đang ngủ": hiện khi mở lượt ôn mà không có gì đến hạn. Vì thế nút "Ôn thêm" ở trang chính nay dừng ở màn này trước, thêm một lần bấm. Đề xuất: giữ, vì chưa đến hạn thì học từ mới có ích hơn ôn lại.

## Bước 5: Khóa 10 bài, trang bài học, truyện
- Mẫu vẽ trước nằm ở `thiet-ke/mau/khoa-hoc.html`.
- Bản đồ vẽ tay cũ thay bằng con đường giấy nối 10 ô bài. Mỗi bài mượn hình của một chủ đề gần nhất, ví dụ "Ly cà phê từ đâu đến" dùng tô phở của Ăn uống. Chưa có hình cà phê riêng.
- Xong một bài thì nhãn đỏ trượt sang bài kế tiếp, thay cho mèo đi bộ.
- Câu hỏi ngữ pháp, đọc hiểu, nghe chép dùng thẻ giấy như lượt ôn. Bài đọc, quy tắc và bài viết để nền kem phẳng.
- Truyện: Mai là mèo tam thể đeo nơ đỏ, Mực vẫn là mèo đen của Mai. Lời truyện không đổi chữ nào. Tranh truyện là hình vẽ phẳng có thêm bóng và vân giấy, chưa phải giấy dựng 3D như trang chính.

## Bước 6: Luyện nói, Cài đặt và các màn tra cứu
- Luyện nói: thẻ giấy, micro ở đáy màn, mèo vểnh tai khi đang nghe. Trước bài đầu tiên có một thẻ riêng xin dùng micro, để lời báo về giọng nói không bị nút che.
- Cài đặt: mỗi mục một tờ giấy, trên máy tính xếp hai cột.
- Luyện thêm: năm ô có hình, mượn hình chủ đề có sẵn.
- IPA, Ngữ pháp, Công thức: giữ nền phẳng, chỉ đổi kiểu chữ, góc, nút. Riêng câu bài tập của ba màn này dùng thẻ giấy như lượt ôn.

## Bước 7: tự soát cả app
- Mở 166 màn ở 375x667 và 1280: không lỗi, không tràn ngang, không ảnh vỡ, không màn nào quá một mèo dẫn.
- Nâng cấp từ bản 37 đang chạy thật và từ bản 27: tiến độ, từ tự thêm, bài viết còn nguyên. Mất mạng ngay sau lần mở đầu vẫn học được.
- Tìm ra khi soát và đã sửa: micro đè lên câu trả lời mẫu, lời xin micro bị nút che.
- Chưa thử trên điện thoại Android thật, chưa nghe tiếng thật, chưa thử micro với giọng người thật.

## Sửa trước khi đưa đợt 3 lên bản thật
- Bản main ngay trước lần merge này (bản 37): commit `2ab176f337a32fb5acbe0b03c9a47aecf26e770e`. Muốn quay lại thì hoàn tác (revert) commit merge.
- "Ôn thêm" ở trang chính vào ôn luôn. Màn mèo con chỉ còn hiện khi mở lượt ôn bằng đường khác mà không có gì đến hạn.
- Bảng IPA theo giọng Mỹ, 46 âm, ký hiệu giống hệt trên thẻ, bỏ ɒ và dấu ː. "Luyện phân biệt âm" bỏ các cặp không đúng với giọng Mỹ hoặc có từ đọc được hai cách (cut/cart, live/leave, lead/read).
- 386 mục hiếm trong từ điển ghi kiểu Anh-Anh được đổi cách ghi lúc hiện, không sửa dữ liệu. Ba mục ghi hỏng (cybersecurity, ICC, Luftwaffe) thì không hiện phiên âm.
- Bài "Ly cà phê từ đâu đến" có hình ly cà phê phin riêng.
- Đã chốt: giữ nguyên balcony, carrot và trọng âm các cụm. Truyện của Mai để sau.

## Đợt 4: phần học từ (đã duyệt, bản 43)
- Bản main ngay trước lần merge này (bản 42): commit `50ea4d8be0b41a3fc1b9cecb86599af0e4d50b2e`. Muốn quay lại thì hoàn tác (revert) commit merge.
- Lọc: từ bấm “Chưa biết” lưu ngay vào danh sách riêng `chua`, tách khỏi `cards` nên không bị tính là đã học. Vào lại thì lọc nốt, lọc hết rồi thì học tiếp. Bản cũ không biết mục này thì chỉ bỏ qua nó.
- Ôn: từ quên hỏi lại cuối lượt tới khi nhớ, lịch tính lần trả lời đầu. Câu ngữ pháp không hỏi lại. Nhớ dưới một nửa thì ghi “Mai mình ôn lại nhé”, mèo nghiêng đầu.
- Số cần ôn từng lệch ở ba chỗ, đều có test: từ gộp “hurt” trả lời sai thì bị đếm lại dưới khóa kia (giờ câu trả lời ghi vào cả hai thẻ, không sửa dữ liệu cũ); khóa không còn trong danh sách vẫn bị đếm; trang chính để mở qua đêm không đếm lại.
- Tên nhóm ở A1: Nền tảng 1–7, Hay dùng 1–5, Bộ 1 trở đi. Khóa của bộ và của từ giữ nguyên.
- Câu ví dụ nằm ở `js/cau-vi-du.js`. Bản 43 có 50 câu A1 đầu tiên, đã duyệt giọng văn.

## Câu ví dụ A1 và A2 (đã duyệt, bản 44)
- Bản main ngay trước lần merge này (bản 43): commit `41ea27232df0ba18d66106adea413e70ef5bf26d`. Muốn quay lại thì hoàn tác (revert) commit merge.
- 856 câu A1 và 1.057 câu A2. Bảng đủ câu nằm trong `thiet-ke/`.
- Từ mượn có bản dịch gần giống tiếng Anh (inch, cola, guitar…): dịch tự nhiên, lúc gõ thì giấu bản dịch, trả lời xong mới hiện. Trong file, bản dịch đó bắt đầu bằng dấu ~.
- Từ cùng nghĩa (fridge/refrigerator, no one/nobody…): ghi ở cột thứ tư, ngay cạnh câu, chỉ nhận từ đặt vào đúng câu đó vẫn đúng. Gõ trúng thì app nhắc chữ đầu và cho gõ lại, không tính sai.

## Rà nghĩa và phiên âm C1, C2 (đã duyệt, bản 46)
- Chỗ chưa chắc có dấu ❓ ở đầu hai bảng `thiet-ke/ra-nghia/C1.md` và `C2.md`: obscure, stray, elastic, plaster (C1); scroll, counsel, splinter (C2). Đã duyệt cả 7 từ.

## Câu ví dụ B1 tới C2 và bản thử (đã duyệt, bản 46)
- 760 câu B1, 679 câu B2, 321 câu C1, 225 câu C2. Bảng ở `thiet-ke/cau-vi-du-*.md`, câu chưa chắc nằm đầu bảng.
- Dung lượng: tải lần đầu thêm 112 KB (1.814 lên 1.926 KB), mở lần đầu và mở lại không chậm hơn. Vì vậy không tách câu theo bậc.
- estate: đã duyệt đổi nghĩa thành "khu đất rộng; tài sản, di sản". Nghĩa bất động sản thuộc về thẻ real estate.
- Bản thử, chưa gắn vào app: cảnh giấy của Mai ở `thiet-ke/ban-thu/truyen`, ba bản nhạc ở `thiet-ke/ban-thu/nhac`. Mã tạo ra chúng nằm trong `thiet-ke/nguon`.
- Bản main ngay trước lần merge này (bản 44): commit `c13a87f51a9c96e7bad17966a8fe7f10a9d9c378`. Muốn quay lại thì hoàn tác (revert) commit merge.
- Dòng "Sách khác ghi là iː" ở bảng IPA: giữ.

## Truyện giấy và nhạc nền (bản 47, đã duyệt)
- Bản main ngay trước đó (bản 46): commit `56d16da`. Muốn quay lại thì hoàn tác (revert) commit merge.
- Truyện của Mai: đủ 5 cảnh giấy, áo xanh. Dựng bằng `thiet-ke/nguon/truyen-mai.py`, cắt bằng `truyen-ghep.py`, ảnh ở `hinh/truyen` (khoảng 530 KB).
- Nhạc nền bản C, tắt sẵn, bật trong Cài đặt. Chỉ có ở trang chính, truyện và Cài đặt, tự im khi app đọc hay nghe.
- Ảnh truyện và nhạc chỉ tải khi dùng tới, tải rồi thì giữ trên máy. Chưa mở truyện lần nào mà mất mạng thì truyện chỉ có chữ.

## Đọc theo (bản 48, đã duyệt)
- Màn `#/doctheo`: Từ hôm nay, 20 chủ đề, 6 bậc, mỗi lượt 5 câu, lần sau đọc tiếp 5 câu kế. Mã ở `js/doc-theo.js`, nhịp chữ ở `js/nhip.js`.
- "Từ hôm nay" suy ra từ lịch ôn sẵn có, không lưu thêm gì vào tiến độ. Lựa chọn, tốc độ giọng và lượt kế tiếp nằm trong `settings.follow`.
- Bản 55: thêm 170 hình của 10 chủ đề Gia đình, Thể thao, Truyền thông, Pháp luật, Tiền bạc, Khoa học, Văn hóa, Thành phố, Nghệ thuật, Xã hội. Đủ 20 chủ đề. Những từ quá trừu tượng (crime, policy, theory…) để bảng chữ.
- Bản 54: thêm hình mèo diễn và so sánh ở 6 bậc, 3 chủ đề Giáo dục, Công nghệ, Môi trường; bật between, big, hot, inside. 6 từ trong khóa 10 bài dùng chung hình (`COURSE` trong `js/hinh-tu.js`): frightened, burn, pack, repair, deliver, worried. Không nối book, grow, dry vì khác nghĩa.
- Bản 53: hình từng từ ở thẻ từ mới, thẻ ôn, lật thẻ (mặt sau) và tra từ. Câu nghe chỉ hiện hình sau khi trả lời.
- Bản 51: thêm nút "Câu sau". Hàng trên là câu trước, phát, câu sau; hàng dưới là ba nút bật tắt.
- Đọc theo không đổi lịch ôn, không tính là đã học từ. Có test.
- Hình từng từ: `hinh/tu/<mã chủ đề>/<từ>.webp`, nền trong suốt 320px. Thêm hình thì chạy `npm run hinh`, script tự điền `DRAWN` và từ dùng chung hình. Hình chờ sửa ghi ở `scripts/hinh-cho-sua.txt`. Vẽ lại hình đã lên trang thì tăng `PICS` trong `sw.js`. Chưa có hình thì bảng chỉ có chữ. Bản 55 có đủ 20 chủ đề và 6 bậc, không còn hình nào chờ sửa.
- Từ "glass" (A1): nghĩa đứng đầu là cái ly, câu ví dụ mới. Vì đổi file trong `data/` nên từ điển (3,5 MB) phải tải lại một lần.

## Nâng cách học, đợt 1 (đã duyệt, bản 56)
- Cụm thiếu một từ (apply) hoặc sai giới từ (apply to) thì nhắc và cho gõ lại một lần, không lộ đáp án.
- Thẻ từ mới câu dài tự thu hình, chữ giữ nguyên cỡ.
- Danh sách từ dễ gõ nhầm có 1.885 từ, nghĩa ngắn tự soạn. Từ hiếm, tên riêng và cách viết của Anh (favourite) thì coi là sai chính tả nhẹ, được gõ lại. Đã duyệt.
- Câu nhìn hình vẫn gợi chữ cái đầu, vì nhiều câu điền từ khác vẫn hợp nghĩa. Đã duyệt.
- Gõ đúng từ gốc khi câu cần dạng khác (resign, resigned) vẫn tính là đúng như trước.
- Gõ gần đúng áp dụng cả khi học từ mới và khi luyện, không riêng lượt ôn.
- Chọn "Mới bắt đầu" hoặc "Khá rồi" rồi mất mạng ngay thì chưa học được, vì danh sách từ theo bậc phải tải một lần.

## Nâng cách học, đợt 2 (đã duyệt, bản 57)
- Ôn hết mà quên quá nửa thì nút chính là "Về trang chính", "Học 5 từ mới" là nút phụ. Còn mục đến hạn thì vẫn là "Ôn tiếp".
- Câu ví dụ đã đủ cho mọi từ của 6 bậc, nên bỏ dòng "đang được viết thêm dần". Có test canh.
- definitely: nghĩa đầu là "chắc chắn, nhất định", cả trên thẻ lẫn lúc tra. Vì đổi file trong `data/` nên từ điển phải tải lại một lần.
- Hay quên: từ đang học mà đã sai từ hai lần. Nhớ lại được tới mốc 14 ngày thì ra khỏi mục này.
- "Tất cả" trong màn Từ đã học có cả từ bấm "Biết rồi" (ghi nhãn "Đã biết") và câu luyện nói, nên có thể nhiều hơn đang học cộng nhớ lâu.
- Người chọn học theo bậc thì cuối lượt ôn nút ghi "Học từ mới" hoặc "Học tiếp … từ", vì phải lọc trước, chưa biết là mấy từ.
- Từ chửi, từ miệt thị vẫn tra được bằng tiếng Anh, chỉ không hiện khi tra bằng tiếng Việt.
- Thứ tự từ hay gặp lấy từ js/tu-hay-gap.js. Chạy lại: node scripts/build-hay-gap.mjs <file tần suất>.
