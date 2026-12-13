# QuizGame (trước là Thành Quiz Game, MLN111 ♡ Quiz Y2K)

Web app ôn trắc nghiệm MLN111, MLN122, IPR102, HOD102 và MLN131 (tài liệu trả phí) (không cần build, chạy offline).

- Học mới 30 câu chưa làm · Đền ôn tập theo mức ghi nhớ · Ngôi đền huyền thoại (100 câu, HighScore)
- **Giải đề**: làm lần lượt toàn bộ câu trong phạm vi; tiến độ tự lưu để làm tiếp
- **📕 Ôn câu sai**: câu sai khi giải đề vào kho ngay; ôn lại theo thứ tự đã sai, đúng thì gỡ khỏi kho, sai thì giữ cho lượt sau
- **Trích Study Guide** sau mỗi câu, ở mọi chế độ: thẻ kiến thức liên quan, dòng sát ý được tô sáng, bấm để mở đúng thẻ
- **🧭 Hành trình DVLS**: phần riêng 134 câu Chương 3 (5 phần, nhiều kiểu câu), chọn bằng chip phạm vi
- **Bốn môn** (IPR102 mới ở v0.3.28, HOD102 mới ở v0.3.36): chip **MLN111 · Triết học** / **MLN122 · KTCT Mác-Lênin** / **IPR102 · Sở hữu trí tuệ** / **HOD102 · Lịch sử thiết kế** ở trang chủ; mỗi môn có phạm vi chương, Giải đề và kho câu sai riêng (xu, nông trại, huy hiệu dùng chung). MLN122: 525 câu chia 6 chương theo Schedule môn, đủ giải thích đáp án + Study Guide riêng (`study-guide-mln122.html`)
- **⚖️ IPR102 · Quyền sở hữu trí tuệ**: 372 câu (đề tiếng Anh đã đối chiếu với PDF gốc) chia 6 chương theo chủ đề, kèm lộ trình học trong `data/ipr102/KE-HOACH-HOC.md`. Mỗi câu có **bản dịch tiếng Việt**: nút **🇻🇳 Dịch** hiện dưới đề và từng phương án khi đang làm; sau khi chọn luôn có khung dịch kèm ✓/✗. Cả 372 câu có lời giải «Vì sao đúng». 27 câu mà đáp án của đề có nghi vấn được gắn ⚠️. Chưa có Study Guide riêng
- **🎨 HOD102 · Lịch sử thiết kế** (mới ở v0.3.36): 296 câu (đề tiếng Anh trích từ HOD102.pdf bằng toạ độ cột, nguồn Quizlet «HOD102 by Dan Chu Be») chia 5 chương theo dòng thời gian: Ch.1 Cổ đại, Trung cổ & Phục hưng (36) · Ch.2 Khai sáng & Cách mạng công nghiệp (56) · Ch.3 Aesthetic, Arts & Crafts, Art Nouveau (57) · Ch.4 Bauhaus, De Stijl, Constructivism, Art Deco (67) · Ch.5 Sau 1945: Good Design, Pop, Hậu hiện đại, số (80). Có bản dịch tiếng Việt (`q.vi`) và lời giải 💡 cho từng câu; 11 câu nhiều đáp án («Check two options» / «all that apply»); 8 câu có `k` (đáp án của đề nghi vấn). Câu 293 (đề không có đáp án) và 298 (PDF bị cắt cụt) không đưa vào; 27 câu gốc kèm hình minh họa (đề không có hình) được đánh dấu trong lời dịch. Có nút **🕰 Timeline HOD102** (v0.3.38) mở `hod-timeline.html`: đường thời gian 9 mốc, bấm mốc xem sự kiện, phong cách, nhân vật; bấm nhân vật xem ảnh tác phẩm (ảnh Wikipedia, cần mạng; dữ liệu `data/hod102/timeline-spec.json` → `python tools/build-hod-timeline.py` sinh `js/hod/timeline-data.js`; khi sửa JS/CSS nhớ tăng `?v=` trong hod-timeline.html). Có nút **📄 Tóm tắt HOD102** ở trang chủ (v0.3.37) mở `study-guide-hod102.html`: tóm tắt 1 trang (mốc thời gian, bảng phong cách, ai–làm gì, câu chốt). **Hình trong đề** (v0.3.40): 38 câu có `q.img` (ảnh trích từ HOD102.pdf bằng PyMuPDF, lưu `assets/hod/q<n>.jpg`, ánh xạ ở `data/hod102/images.json`); hiện dưới đề, bấm để phóng to; PDF không có hình cho câu 99, 103, 125, 145, 235 và hình câu 141 trong PDF bị nhầm (không dùng). Nguồn: `data/hod102/questions.json` + `data/hod102/vi/p*.jsonl` → `node tools/build-hod102.js` sinh `js/data/questions-hod102.js` + `data/hod102/HOD102_VI.md`.
- **🔒 MLN131 · Tài liệu trả phí** (mới ở v0.3.41): 464 câu Chủ nghĩa xã hội khoa học (chỉ tiếng Việt, trích từ Quiz_MLN131.pdf, nguồn Quizlet «MLN131 - CHUẨN NHUNG HOÀNG») chia 7 chương, có lời giải 💡, lý do sai từng phương án và mục giáo trình; Study Guide riêng ở `study-guide-mln131.html` (từ v0.3.44, mở bằng cùng mật khẩu, nội dung mã hóa chung với đề; nguồn `data/mln131/guide.json`, lý do sai ở `data/mln131/notes/w*.txt`). Phải nhập mật khẩu mới mở. Vì repo công khai nên ngân hàng đề được **mã hóa** (AES-256-GCM, khóa PBKDF2) trong `js/data/mln131.enc.js`; nguồn chưa mã hóa và mật khẩu nằm ở `data/mln131/` **không đưa lên git** (nhớ tự sao lưu thư mục này). Sửa nội dung hoặc đổi mật khẩu (`data/mln131/password.txt`) → `node tools/build-mln131.js`. Người đã biết mật khẩu vẫn đọc và chép được nội dung; đổi mật khẩu không thu hồi được bản đã phát hành trong lịch sử git
- **🏃 Chạy rừng** (Endless Run Quiz, mới ở v0.3.31): nhân vật tự chạy, mỗi chướng ngại là một câu đã học (45 giây); đúng thì né, sai/hết giờ thì ngã (khiên cứu 1 lần); hộp bí mật sau 3–5 câu đúng ra khiên / điểm ×2 / thú map **Rừng nhiệt đới** (30 thú, 3 tầng). Engine server-authoritative tách riêng (`js/run/run-server.js`, 28 unit test: `node tools/test-run-server.js`). Tài liệu, giả định, API, cân bằng: `docs/ENDLESS-RUN.md`; schema backend: `docs/run-schema.sql`
- **🔁 Làm lại câu sai**: cuối lượt Học mới / Ôn tập / Ngôi đền, làm lại đúng những câu vừa sai; sai nữa thì xếp cuối hàng, xong khi đúng hết (không đổi thống kê, xu)
- **Chọn nhiều chương**: chip **✚ Tự chọn nhiều chương** cho tick bất kỳ chương nào để học mới, ôn tập, giải đề; danh sách nhớ riêng từng môn
- **📜 Câu chuyện KTCT** (chỉ MLN122): học qua truyện có tương tác. Mỗi cảnh: tình huống → tự thử (chọn, xếp, mô phỏng) → «Athena gọi tên» (bảng dịch truyện ↔ thuật ngữ + khung «Theo giáo trình» lấy từ Study Guide + cảnh báo chỗ ẩn dụ sai) → quiz chốt bằng câu trong ngân hàng đề (đi vào ôn tập như thường). Có hình minh họa (sơ đồ, thanh chồng, mốc thời gian) và lựa chọn xáo ngẫu nhiên mỗi lần. Đủ 6 hồi theo 6 chương (35 cảnh, phủ 72/72 thẻ Study Guide, 235 câu chốt)
- Nông trại, gacha, huy hiệu; tiến trình lưu trong trình duyệt (có Sao lưu/Khôi phục `.json`)

## Cấu trúc
```
index.html          # chỉ còn khung HTML, nạp css/ và js/
study-guide-mln122.html # Study Guide môn MLN122 (cùng khuôn, neo thẻ: study-guide-mln122.html#c3a-0)
study-guide.html    # Study Guide ôn thi (mở từ khung trích sau mỗi câu, neo tới từng thẻ: study-guide.html#tc-0)
tools/build-guide.js # sinh js/data/guide.js + guide-mln122.js từ hai trang Study Guide — chạy lại sau khi sửa Study Guide
tools/build-mln122.js # sinh js/data/questions-mln122.js từ data/mln122/questions.json (chương c = 1–6, f = giữ thứ tự đáp án) + data/mln122/notes/c1–c6.json (giải thích e/w/s/k theo số câu) — báo lỗi nếu thiếu giải thích
tools/test-story.js  # kiểm tra công thức mô phỏng (đối chiếu ví dụ số trong slide) + độ phủ thẻ Study Guide và câu chốt của từng hồi — chạy sau khi sửa truyện
tools/build-hod102.js # sinh js/data/questions-hod102.js + data/hod102/HOD102_VI.md từ data/hod102/questions.json (đề gốc) và data/hod102/vi/p*.jsonl (c, vi, e, k)
tools/build-ipr102.js # sinh js/data/questions-ipr102.js + data/ipr102/IPR102_VI.md từ data/ipr102/questions.json (đề gốc, c = chương 1–6, f = giữ thứ tự đáp án) + data/ipr102/vi/p*.jsonl (bản dịch, k = lưu ý đáp án) — báo lỗi nếu thiếu bản dịch hay lệch số phương án
tools/test-run-server.js # unit test engine Chạy rừng (hết giờ, replay token, khiên, pity, giới hạn pet/ngày, transaction…)
tools/build-dvls.js  # sinh js/data/questions-dvls.js từ data/hanh-trinh-duy-vat-lich-su.md + data/research_notes/Hành trình DVLS/ (có kiểm tra đủ giải thích)
css/                # giao diện, tách theo khu vực (base, farm, home, quiz, result, theme, tv, neon-city…); responsive.css nạp cuối cùng
js/
  data/             # questions.js (586 câu), questions-dvls.js (134 câu Hành trình DVLS, sinh tự động), questions-mln122.js (525 câu môn MLN122, sinh tự động), questions-ipr102.js (372 câu môn IPR102 kèm bản dịch vi, sinh tự động), guide-mln122.js (thẻ Study Guide MLN122, sinh tự động), sounds.js (âm thanh meme dạng base64), guide.js (thẻ Study Guide, sinh tự động)
  core/             # config, storage (localStorage + chuẩn hoá), dates
  story/            # formulas (công thức mô phỏng, thuần tính toán), story (trình đọc cảnh + tương tác + mô phỏng); nội dung ở js/data/story-mln122.js
  quiz/             # selection (học mới / ôn tập / đền / giải đề), guide-match (ghép câu ↔ thẻ Study Guide), session (luồng làm bài)
  farm/             # nông trại, bản đồ đại dương, gacha, chạm/bế thú (farm-input), giọng ghi âm
  progress/         # huy hiệu
  audio/            # sfx, bảng âm thanh, lofi
  ui/               # news (thông báo cập nhật: mỗi người chỉ thấy các mục chưa xem; có tính năng mới thì thêm một mục vào cuối NEWS), fx, theme, city, tv, home, bảng dung lượng
  app.js            # gắn sự kiện và khởi động
assets/sounds/      # file âm thanh gốc
data/               # nguồn câu hỏi đã làm sạch + ghi chú giải thích đáp án
.nojekyll           # để GitHub Pages phục vụ nguyên trạng
docs/adr/           # các quyết định kiến trúc
```

Các file JS là script thường (không dùng ES module) và dùng chung phạm vi toàn cục, nên vẫn mở trực tiếp bằng `file://`, không cần build. **Thứ tự `<script>` trong `index.html` quan trọng** — file sau dùng biến của file trước.

## Chạy / triển khai
Mở `index.html` bằng trình duyệt. GitHub Pages: Settings → Pages → Deploy from branch → `main` / `(root)`.

Phiên bản hiện tại: v0.3.43

## Quy tắc: cập nhật KHÔNG được làm mất dữ liệu người dùng
Khách từng báo mất sạch thú nông trại sau khi cập nhật app/môn học, nên bắt buộc:
- **Không đổi `KEY`** (`js/core/storage.js`). `norm()` chỉ thêm trường thiếu, không xoá dữ liệu hợp lệ.
- **Thú có loài chưa biết không bị xoá**: cất ở `farm.hold`, loài đó có lại thì tự về chuồng. Không xoá/đổi tên loài trong `SPECIES`.
- **Dữ liệu đọc không được** thì giữ nguyên bản gốc ở `mln111_y2k_v1_corrupt`, không để lần lưu sau ghi đè.
- **Bản dự phòng tự động** `mln111_y2k_v1_prev` chụp nguyên trạng ngay khi lên phiên bản mới (đổi `APP_VER` trong storage.js mỗi bản); người dùng quay lại bằng nút «↩ Bản dự phòng tự động» ở trang chủ.
- **Tiến trình học lưu theo id câu hỏi** = băm của (đề + phương án): sửa chữ câu đã phát hành sẽ làm mất tiến trình câu đó. Môn mới dùng id cố định (`ipr-<số câu>`, `q.alt` giữ id băm cũ để tự chuyển tiến trình). Trước khi phát hành chạy `node tools/check-data-safety.js` (báo lỗi nếu có id đã phát hành biến mất), sau khi thêm câu/môn chạy thêm `--update`.
- **Bản sao thứ hai trong IndexedDB** (`js/core/mirror.js`): mỗi lần lưu, tiến trình được chép sang IndexedDB `tqg_mirror`; mở app mà localStorage trống nhưng bản sao còn thì tự khôi phục (không bao giờ ghi đè bản sao bằng dữ liệu trống; «Xoá tiến trình» xoá cả bản sao). App cũng xin trình duyệt «lưu bền» (`navigator.storage.persist`). Bản sao chỉ có từ v0.3.36 trở đi.
- **Người dùng Safari**: Safari (ITP) xoá cả localStorage lẫn IndexedDB của trang web sau ~7 ngày dùng Safari không chạm vào trang, nên bản sao IndexedDB không cứu được trường hợp này. Web app đã «Thêm vào Màn hình chính» thì được miễn (có `manifest.webmanifest` + `apple-touch-icon`). `js/ui/install-hint.js` hiện thanh nhắc ở trang chủ cho người dùng Safari chưa cài (kèm nút Sao lưu ngay; tắt được, nhắc lại sau 14 ngày). App trên màn hình chính có kho dữ liệu riêng nên phải Sao lưu ở Safari rồi Khôi phục trong app mới.

- **Layout trang chủ (v0.3.32)**: màn ≥1000px là 2 cột nhưng KHÔNG khóa chiều cao nữa (trước đây body = 100dvh + overflow:hidden làm nút bị cắt khi zoom 67–110% hoặc khi cột phải dài hơn). Trang cuộn bình thường; ô nông trại chỉ bị giới hạn theo chiều cao cửa sổ. Đã đo không tràn ngang / không nút ngoài khung ở 390, 768, 1000, 1280, 1600, 2400, 2866px.

- **Viết lời giải (e) và ghi chú đáp án (k): KHÔNG dùng chữ cái đáp án cố định** (kiểu «chọn B», «phương án A»), vì đề được xáo thứ tự khi làm bài. Dùng tham số `{A}`…`{F}` = chữ cái GỐC của phương án trong dữ liệu; app (`fillOpts` trong js/quiz/session.js) đổi sang chữ cái đang hiển thị, và ở màn xem lại cuối lượt (không hiện chữ cái) thì thay bằng nội dung phương án. Build (`tools/build-ipr102.js`, `build-mln122.js`) báo lỗi nếu tham số vượt số phương án. Câu có phương án tham chiếu chéo («A và B», «Tất cả đều đúng») vẫn được giữ nguyên thứ tự (`f`).
