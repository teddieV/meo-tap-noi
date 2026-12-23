# Nguồn dữ liệu

`tu-dien.txt` là bản rút gọn và chỉnh sửa của [English-Vietnamese Dictionary](https://github.com/skypediacode/english-vietnamese-dictionary) (Skypedia, 2026), dựa trên [MinhQND Dictionary](https://github.com/minhqnd/dictionary), Wiktionary, vntk/dictionary và dữ liệu của Hồ Ngọc Đức.

Giấy phép: [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). File `tu-dien.txt` cũng theo giấy phép này.

Đã thay đổi: chỉ giữ từ thông dụng, bỏ câu ví dụ, bỏ một số nghĩa cổ, sắp lại loại từ, thêm nghĩa thường gặp tự soạn (`scripts/nghia-thuong-gap.txt`), thay phiên âm bằng giọng Mỹ từ [ipa-dict](https://github.com/open-dict-data/ipa-dict).

ipa-dict: The MIT License, Copyright (c) 2016 dohliam. `js/ipa.js` cũng lấy từ nguồn này.

Độ thông dụng của từ: [wordfreq](https://github.com/rspeer/wordfreq) (chỉ dùng lúc tạo file).

## Từ theo bậc

`tu-theo-bac.txt` lấy danh sách từ và bậc từ hai nguồn, qua [olp-en-cefrj](https://github.com/openlanguageprofiles/olp-en-cefrj):

- A1–B2: The CEFR-J Wordlist Version 1.5. Compiled by Yukio Tono, Tokyo University of Foreign Studies. Retrieved from http://www.cefr-j.org/download.html on 1/20/2020.
- C1–C2: Octanove Vocabulary Profile C1/C2 Version 1.0, Octanove Labs, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/).

Đã thay đổi: bỏ từ hiếm, gộp từ trùng, thêm nghĩa tiếng Việt tự soạn (`scripts/bac/`), thêm phiên âm từ ipa-dict, xếp từ hay gặp lên trước. File `tu-theo-bac.txt` theo giấy phép CC BY-SA 4.0. Tạo lại bằng `scripts/build-levels.py`.
