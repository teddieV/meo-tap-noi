# Tiến độ vẽ hình từ theo bậc

Mục tiêu: vẽ hết nhóm VẬT từ A1 tới C2, sau đó vẽ thử 12 từ MÈO DIỄN và 12 từ SO SÁNH rồi dừng cho chủ app xem.

## Cách làm một đợt

1. Viết hàm vẽ trong `vat-NN.py` (`@ve('từ')`, khổ x và z từ -1,9 tới 1,9, y càng nhỏ càng gần mắt).
2. `python3.13 thiet-ke/hinh-tu-bac/ve.py từ từ...` ra webp 320px nền trong. Cần `pip install bpy` cho python3.13.
3. `python3 thiet-ke/hinh-tu-bac/doan.py từ từ...` cho phiên `claude -p` sạch đoán mù.
4. Sai thì sửa, tối đa 2 lần. Vẫn sai thì ghi từ vào `bo.txt` và xóa hình.
5. `python3 thiet-ke/hinh-tu-bac/lap-bang.py` để cập nhật danh sách và bảng từ sang file.
6. `git add -f thiet-ke/hinh-tu-bac hinh/tu`, lưu, đẩy lên nhánh `hinh-tu-bac`. Một đợt sai hơn 8 từ ở lần đoán đầu thì dừng.

Từ còn thiếu hình: các dòng "chưa" trong `tu-file.tsv` (nhóm xem ở `danh-sach.tsv`).

## Các đợt

| đợt | số hình | đoán sai lần đầu | sau khi sửa |
|---|--:|---|---|
| vẽ thử | 24 | tea, coffee | đúng hết |
| 1 | 44 | movie, water, music, light, TV | đúng hết |
| 2 | 56 | bag, ice, camp, restaurant, spring, summer, magazine | đúng; camp đoán là campsite, cùng nghĩa nên giữ |
| 3 | 51 | dollar, palace, temple, meat, bath | đúng; bath đoán là bathtub, cùng nghĩa nên giữ |
| 4 | 68 | dish, ribbon, tube, shoe | tube bỏ (luôn đoán ra toothpaste), còn lại đúng |
| 5 | 59 | digital camera, string, kit, market, car park | đúng; car park đoán là parking lot (Anh-Mỹ, cùng nghĩa) nên giữ |
| 6 | 57 | pepper, oak, slice, bug, toast, treasure, sauce, wool, blanket | 9 từ sai, quá ngưỡng 8 nên dừng hỏi; sửa ở đợt sửa |
| 7 | 59 | spaceship, envelope | sửa 1 lần, đúng |
| sửa | 28 | slice | sửa thêm 1 lần, đúng. Gồm 13 từ người dùng nêu và 15 hình A1 lệch câu ví dụ: button, brush, bag, ice, coat, hair; đổi màu cho khớp câu: apple, butterfly, jacket, leaf, skirt, shirt, pants, grape, cloth |
| B1 | 46 | document, pipe, spider | document, spider sửa 1 lần, pipe sửa 2 lần, đúng. gym đoán đúng nhưng hình rối nên vẽ lại |
| B2 | 57 | rocket, spray, blade, cathedral, nut, stick | sửa 1 lần, đúng. trunk, mill đoán đúng nhưng hình xấu nên vẽ lại |
| C | 13 | pedestal | sửa 1 lần, đúng. Hết nhóm VẬT |
| thử mèo diễn + so sánh | 24 | full, long, eat, inside, big (hỏi kiểu chỉ danh từ) | câu hỏi trong doan.py ghi "any noun" nên ép động từ, tính từ thành danh từ. Đổi thành mọi từ loại thì còn full, long, chef sai. long, chef sửa 1 lần, full sửa 2 lần, đúng |
| MÈO DIỄN 1: việc hằng ngày, cảm xúc | 42 | upset, confident, party, touch, disappointed, exercise | party, touch, disappointed, exercise sửa 1 lần, confident sửa 2 lần, đúng. upset bỏ. So câu: passenger (tàu, không phải taxi), pain (đau lưng), drink (bỏ chai) vẽ lại |
| MÈO DIỄN 2: thể thao | 31 | rugby, stretch | sửa 1 lần, đúng |
| MÈO DIỄN 3: nghề, cảm xúc | 38 | musician | sửa 1 lần, đúng. clown, barber đoán đúng nhưng hình rối nên vẽ lại |
| MÈO DIỄN 4: việc nhà, đi lại | 32 | hide, hurry, baby, kiss | xem đợt vét |
| MÈO DIỄN 5 | 25 | cheer, beg, slide | xem đợt vét |
| MÈO DIỄN 6 | 23 | measure, receptionist, reporter, search | xem đợt vét |
| MÈO DIỄN 7 | 26 | parade | xem đợt vét. graduate, kiss đoán đúng nhưng hình lỗi nên vẽ lại |
| MÈO DIỄN vét | 20 | measure, beg, cheer, wipe, kiss | wipe sửa 1 lần, measure, cheer sửa 2 lần, đúng. beg, kiss, upset bỏ. Hết nhóm MÈO DIỄN, 99 từ không vẽ ghi lý do trong bo.txt |
| SO SÁNH 1 | 24 | elderly, old, worn, low | elderly, old tách thành hai hình, worn sửa 1 lần, đúng. low chưa đạt |
| SO SÁNH 2 | 22 | frozen, grilled, fried | grilled, fried sửa 1 lần, frozen sửa 2 lần, đúng |
| SO SÁNH 3 | 22 | underwater, indoor, alone | sửa 1 lần, đúng |
| SO SÁNH 4 | 24 | pregnant, damaged, outer, inner, middle, next to, plain, upper | sửa 1 lần, đúng, riêng inner chưa đạt |
| SO SÁNH 5 | 24 | liquid, forward, face to face, along, sandy, without, toward, together, more, elastic | sai 10, vượt mức 8 nên dừng. Xem đợt vét |
| SO SÁNH vét | 13 | elastic, low, smooth, forward, sandy, without | 9 từ đúng, face to face vẽ lại cho hợp câu. low, forward, elastic, without sửa 2 lần không đạt, bỏ. Hết cả ba nhóm |
| Duyệt lại | 8 | outer, solid, smile | theo góp ý của người duyệt. big, hot, inside, between, raw vẽ lại, đúng. outer, solid bỏ. smile bản cười hiền ra happy nên giữ hình cũ, bản nháp ở nhap-smile.txt |
