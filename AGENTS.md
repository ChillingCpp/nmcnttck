# AGENTS.md

Học liệu môn Nhập môn CNTT: bộ PDF/DOCX gốc → `markdown/` (đã convert) + web app ôn tập trắc nghiệm (`app/`).

## Environment (Windows)
- Python 3.14: `C:\Program Files\Python314\python.exe`. Dùng pwsh.
- **Phải set `$env:PYTHONIOENCODING='utf-8'` trước mọi lệnh python** nếu muốn in tiếng Việt đúng.
- Đường dẫn chứa `[ ]` phải dùng PowerShell `-LiteralPath` hoặc `pathlib.Path`; không dùng `Select-String` trên .py tiếng Việt (console bị mojibake).
- Git: repository đã commit một phần. Trạng thái chưa stage: sửa `answer/`, `markdown/`, sẽ do agent/người quyết commit. Không tự commit trừ khi được yêu cầu.

## Bố cục kho
- `pdfs/` — **nguồn gốc, KHÔNG BAO GIỜ sửa.** 24 tài liệu (PDF + 1 DOCX), dùng `--only` cho thư mục con.
- `markdown/` — output convert (`18 file nội dung + README.md` + thư mục `.assets` ảnh). Sinh ra từ `pdfs/`, có thể tái tạo.
- `app/` — **web app ôn tập** (static: `index.html`, `app.js`, `style.css`, `data.json`, `data_backup.js`). `data.json` là nguồn câu hỏi duy nhất; `data_backup.js` là bản cũ, KHÔNG dùng nữa. Không còn `data.js` (đã xoá — trùng `data.json`).
- `answer/` — bảng đáp án markdown (đã được quét vào `data.json`; không đụng tới trừ khi muốn đổi đáp án nguồn).
- `more_data_for_nmcntt/` — project tham khảo, có `content/*.js` chứa câu hỏi bổ sung (đã merge một phần); thư mục reference, KHÔNG sửa.
- `.tools/` — tessdata (`vie.traineddata`) cho OCR.
- `scripts/` — toàn bộ tool, bị `.gitignore`. `requirements.txt` có sẵn.

## Web app (app/)
- **Phải serve qua HTTP**: `python -m http.server 8123 --directory E:\nmcnttck`, mở `http://127.0.0.1:8123/app/index.html`. App dùng `fetch('data.json')` — **open file:// sẽ fail** (trình duyệt chặn fetch), app có hướng dẫn lỗi.
- `data.json` = schema: `{title, sources:{Short→path}, topics:[{id,title,subtitle,count,questions}], sets:[{id,title,subtitle,topics:[topicId]}]}`.
- Câu `{id, stem, options[4], ans(index), ansRaw(chữ), src, note, skip}`. `skip:true` = ẩn khỏi luyện (yêu cầu hình/thiếu DL).
- `app.js` tự **hoán vị đáp án A-D và thứ tự câu mỗi lượt luyện** (`shuffledQuestion` + Fisher-Yates). Ôn nhanh/đáp án hiển thị theo `data.json` gốc.
- Hình minh hoạ: field `image` (path tương đối từ `app/`). Đáp án cần hình (cổng logic NAND...) đã được set `ansRaw:"C"`, `skip:false` — **đừng gán lại "?"**.
- Thêm/sửa đáp án: **sửa trực tiếp `app/data.json`**, KHÔNG tự chạy lại convert từ markdown.

## Scripts (scripts/, các lệnh phải đặt PYTHONIOENCODING=utf-8)
- `convert_to_markdown.py` — convert PDF/DOCX → markdown. Cờ: `--no-ocr`, `--ocr-lang vie+eng`, `--only "<thư mục>"`, `--clean --fix-text`, `--verify` (kiểm tra link). Tự dùng `.tools/tessdata`. **Full run mất 5–15 phút.**
- `fix_text_quality.py` — sửa chính tả/thiếu dấu cách markdown. `--apply`, `--only style,space,spell`, `--split-min-score`. OCR rules (100+) áp dụng chỉ cho file chứa "Ảnh gốc trang".
- `check_text_quality.py` — audit đọc-chỉ (không sửa): báo glue/cách/OCR. `--detail N`, `--min-freq`.
- `dedupe_markdown.py` — gộp/xoá markdown trùng nội dung. `--apply` để ghi, mặc định chỉ xem trước.
- `build_quiz_data.py` — **chỉ đọc/ghi `app/data.json`** (không còn convert markdown→json). Chuẩn hoá: gộp topic `md-*` trùng vào gốc (map `md-data→num`, `md-cpu→data`...), đánh số lại id, bỏ câu trùng stem. Idempotent — chạy lại an toàn. Sau khi sửa `data.json`, chạy script này để đồng bộ.
- `exam_curated.txt` — dữ liệu câu hỏi NGUỒN cũ, không còn được script đọc (chỉ tham khảo).

## Pipeline chuẩn khi muốn sửa đáp án/nguồn
1. Sửa `app/data.json` (hoặc `answer/*.md` để đổi đáp án nguồn).
2. `python scripts/build_quiz_data.py` (đồng bộ + chuẩn hoá), verify bằng `node --check app/app.js` + load `data.json`.
3. Phải chạy `--verify` nếu sửa markdown: `python scripts/convert_to_markdown.py --verify → "1132 link, hỏng 0"`.

## Gotchas cụ thể
- Notes PDF (`Notes/[NOTES] Nhập Môn CNTT.pdf`) là bản quét viết tay: giữ nguyên dưới dạng ảnh trang (`p####_page.jpg`), **không OCR**.
- `Computer-Science-An-Overview-13th...md` (737 trang) là sách tham khảo tiếng Anh — **KHÔNG so sánh/gộp** với tài liệu khác.
- Nhiều câu hỏi thuộc chủ đề lặp giữa `bai-tap` và `more_data` — đã merge; không tạo topic `md-*` mới.
