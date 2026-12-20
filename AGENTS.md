# AGENTS.md

Học liệu môn Nhập môn CNTT: bộ PDF/DOCX gốc → `markdown/` (đã convert) + web app ôn tập trắc nghiệm (`app/`).

## Giai đoạn hiện tại: PHÁT TRIỂN FEATURE (thêm câu hỏi)

- **Giai đoạn phát triển tính năng**: việc chính bây giờ là **phát triển/thêm câu hỏi trắc nghiệm mới** vào `app/data.json`.
- **Không cần đọc lại nguồn cũ**: `markdown/Bai-tap-on-thi.md` và `markdown/De-thi-HK1-NMCNTT-24CNTN.md` (và bảng đáp án `đáp_án/`) **đã hoàn tất**, đã được quét sạch vào `data.json`. KHÔNG đọc/chỉnh chúng nữa khi thêm câu hỏi.
- **Format dữ liệu đã hoàn thiện**: schema của `data.json` (xem phần "Web app") là chuẩn cuối cùng — **không thay đổi schema**, chỉ thêm/sửa câu trong đúng cấu trúc hiện có rồi chạy `build_quiz_data.py` để đồng bộ.

## Environment (Windows)
- Python 3.14: `C:\Program Files\Python314\python.exe`. Dùng pwsh.
- **Phải set `$env:PYTHONIOENCODING='utf-8'` trước mọi lệnh python** nếu muốn in tiếng Việt đúng.
- Đường dẫn chứa `[ ]` phải dùng PowerShell `-LiteralPath` hoặc `pathlib.Path`; không dùng `Select-String` trên .py tiếng Việt (console bị mojibake).
- Git: repository đã commit một phần. Trạng thái chưa stage: sửa `answer/`, `markdown/`, sẽ do agent/người quyết commit. Không tự commit trừ khi được yêu cầu.

## Bố cục kho
- `pdfs/` — **nguồn gốc, KHÔNG BAO GIỜ sửa.** 24 tài liệu (PDF + 1 DOCX), dùng `--only` cho thư mục con.
- `markdown/` — output convert (`18 file nội dung + README.md` + thư mục `.assets` ảnh). Sinh ra từ `pdfs/`, có thể tái tạo.
- `app/` — **web app ôn tập** (static: `index.html`, `app.js`, `style.css`, `data.json`, `data_backup.js`). `data.json` là nguồn câu hỏi duy nhất; `data_backup.js` là bản cũ, KHÔNG dùng nữa. Không còn `data.js` (đã xoá — trùng `data.json`).
- `đáp_án/`  — bảng đáp án markdown gốc (`Bai-tap-on-thi.md`, `De-thi-HK1-NMCNTT-24CNTN.md`; đã được quét vào `data.json`). KHÔNG đọc lại nữa — đã hoàn tất.
- `.tools/` — tessdata (`vie.traineddata`) cho OCR.
- `scripts/` — toàn bộ tool, bị `.gitignore`. `requirements.txt` có sẵn.

## Web app (app/)
- **Phải serve qua HTTP**: `python -m http.server 8123 --directory E:\nmcnttck`, mở `http://127.0.0.1:8123/app/index.html`. App dùng `fetch('data.json')` — **open file:// sẽ fail** (trình duyệt chặn fetch), app có hướng dẫn lỗi.
- `data.json` = schema: `{title, sources:{Short→path}, topics:[{id,title,subtitle,count,questions}], sets:[{id,title,subtitle,topics:[topicId]}]}`.
- Câu `{id, stem, options[4], ans(index), ansRaw(chữ), src, note, skip}`. `skip:true` = ẩn khỏi luyện (yêu cầu hình/thiếu DL).
- `app.js` tự **hoán vị đáp án A-D và thứ tự câu mỗi lượt luyện** (`shuffledQuestion` + Fisher-Yates). Ôn nhanh/đáp án hiển thị theo `data.json` gốc.
- Hình minh hoạ: field `image` (path tương đối từ `app/`). Đáp án cần hình (cổng logic NAND...) đã được set `ansRaw:"C"`, `skip:false` — **đừng gán lại "?"**.
- Thêm/sửa đáp án: **sửa trực tiếp `app/data.json`**, KHÔNG tự chạy lại convert từ markdown. Sau khi sửa, chạy `python scripts/build_quiz_data.py` để chuẩn hoá (đánh số lại id, bỏ câu trùng stem) rồi kiểm tra `data.json` hợp lệ.

## Scripts (scripts/, các lệnh phải đặt PYTHONIOENCODING=utf-8)
- `convert_to_markdown.py` — convert PDF/DOCX → markdown. Cờ: `--no-ocr`, `--ocr-lang vie+eng`, `--only "<thư mục>"`, `--clean --fix-text`, `--verify` (kiểm tra link). Tự dùng `.tools/tessdata`. **Full run mất 5–15 phút.**
- `fix_text_quality.py` — sửa chính tả/thiếu dấu cách markdown. `--apply`, `--only style,space,spell`, `--split-min-score`. OCR rules (100+) áp dụng chỉ cho file chứa "Ảnh gốc trang".
- `check_text_quality.py` — audit đọc-chỉ (không sửa): báo glue/cách/OCR. `--detail N`, `--min-freq`.
- `dedupe_markdown.py` — gộp/xoá markdown trùng nội dung. `--apply` để ghi, mặc định chỉ xem trước.
- `build_quiz_data.py` — **chỉ đọc/ghi `app/data.json`** (không còn convert markdown→json). Chuẩn hoá: gộp topic `md-*` trùng vào gốc (map `md-data→num`, `md-cpu→data`...), đánh số lại id, bỏ câu trùng stem. Idempotent — chạy lại an toàn. Sau khi sửa `data.json`, chạy script này để đồng bộ.
- `exam_curated.txt` — dữ liệu câu hỏi NGUỒN cũ, không còn được script đọc (chỉ tham khảo).

## Pipeline chuẩn khi muốn thêm/sửa câu hỏi (giai đoạn phát triển feature)
1. Sửa trực tiếp `app/data.json` (thêm câu mới hoặc sửa câu có sẵn, đúng schema hiện tại).
2. `python scripts/build_quiz_data.py` (chuẩn hoá + đồng bộ), verify bằng `node --check app/app.js` + load `data.json`.
3. KHÔNG cần chạy convert markdown hay `--verify` khi chỉ thêm câu hỏi vào `data.json` (markdown đã hoàn tất). Chỉ chạy `convert_to_markdown.py --verify` nếu có sửa file markdown.

## Gotchas cụ thể
- Notes PDF (`Notes/[NOTES] Nhập Môn CNTT.pdf`) là bản quét viết tay: giữ nguyên dưới dạng ảnh trang (`p####_page.jpg`), **không OCR**.
- `Computer-Science-An-Overview-13th...md` (737 trang) là sách tham khảo tiếng Anh — **KHÔNG so sánh/gộp** với tài liệu khác.
- Câu hỏi bổ sung từ project tham khảo `more_data_for_nmcntt/` đã merge xong vào `data.json` (topic gốc) — project đó **đã xoá**, không tham chiếu nữa; không tạo topic `md-*` mới.
- Khi thêm câu mới: giữ nguyên `schema`, gắn đúng `src` (short key có trong `sources`), ưu tiên thêm vào topic/đáp án sẵn có, `skip:true` chỉ dùng khi câu yêu cầu hình/thiếu dữ liệu.
