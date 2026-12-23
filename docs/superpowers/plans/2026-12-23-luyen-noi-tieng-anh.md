# Mèo Tập Nói Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans. Steps use checkbox syntax.

**Goal:** Web app cài được, luyện nói tiếng Anh theo cụm câu, chạy miễn phí trên GitHub Pages.
**Architecture:** ES modules tĩnh. Phần lõi thuần (text, srs, store) tách khỏi giao diện và giọng nói. Router theo hash để nút Back của Android hoạt động.
**Tech Stack:** HTML/CSS/JS, Web Speech API, `node --test`, Playwright.
**Spec:** docs/superpowers/specs/2026-12-23-luyen-noi-tieng-anh-design.md

## Global Constraints
- Không framework, không bước build, đường dẫn tương đối (Pages chạy trong thư mục con).
- Đạt khi đúng từ 80% từ cố định; ôn cách 1, 3, 7, 14, 30 ngày; tối đa 5 câu mỗi phiên.
- 10 bài, mỗi bài 5 cụm câu và 2 câu hỏi.

## Review Focus
- Máy nghe trả "3" thay cho "three", "gonna" thay cho "going to": vẫn tính đúng.
- Từ chối micro, mất mạng, không nghe thấy gì: luôn còn đường tự chấm.
- Ôn sớm khi chưa đến hạn: không đẩy lịch ra xa.
- File nhập hỏng hoặc chứa trường lạ: không mất tiến độ cũ.
- Bấm Back khi đang nghe hoặc đang đọc: micro và giọng đọc phải dừng.

## Tasks
- [x] 1. `js/text.js`: `parse(template)`, `plain(template)`, `compare(template, spoken) -> {words,score,pass}`, `hint(template, level)`, `fold(text)`. Test: tests/text.test.js
- [x] 2. `js/srs.js`: `review(card, ok, today)`, `pick(cards, today)`, `addDays`, `dayKey`. Test: tests/srs.test.js
- [x] 3. `js/store.js`: `fresh()`, `clean(raw)`, `load()`, `save()`, `exportText()`, `parseImport(text)`. Test: tests/store.test.js
- [x] 4. `js/lessons.js`: dữ liệu và test cấu trúc. Test: tests/lessons.test.js
- [x] 5. `js/speech.js`: `speak`, `listen`, `stopAll`.
- [x] 6. `js/art.js`, `js/app.js`, `css/app.css`, `index.html`: các màn hình.
- [x] 7. `sw.js`, manifest, icon; e2e trên máy tính và điện thoại, có và không có micro. Test: tests/e2e.cjs
