/* Sinh js/data/mln131.enc.js (môn MLN131 · Tài liệu trả phí, m = "131", c = 1–7 theo chương) ở dạng MÃ HÓA từ:
   - data/mln131/questions.json: đề trích từ Quiz_MLN131.pdf (n, q, o, a = chỉ số đáp án đúng, note = «Kiểu hỏi khác»)
   - data/mln131/notes/p*.txt: mỗi dòng «n|chương|vì sao đúng|lưu ý đáp án (nếu có)»
   - data/mln131/notes/w*.txt: «n|mục giáo trình|vì sao sai từng phương án sai (ngăn bằng ~, theo thứ tự đề)|lưu ý đáp án bổ sung»
   - data/mln131/guide.json: Study Guide (S, TRAPS, FLASH), mã hóa chung với đề
   - data/mln131/password.txt (hoặc biến môi trường MLN131_PASSWORD): mật khẩu mở tài liệu
   CẢ THƯ MỤC data/mln131/ KHÔNG đưa lên git (xem .gitignore): repo công khai, chỉ bản mã hóa được phát hành.
   Id câu cố định m131-<n> (tiến trình người học lưu theo id): đừng đánh số lại câu đã phát hành.
   Chạy lại mỗi khi sửa nguồn hoặc đổi mật khẩu:  node tools/build-mln131.js */
const fs = require("fs"), path = require("path"), crypto = require("crypto");
const root = path.join(__dirname, "..");
const dir = path.join(root, "data/mln131"), outPath = path.join(root, "js/data/mln131.enc.js");
const read = f => fs.readFileSync(path.join(dir, f), "utf8");

const src = JSON.parse(read("questions.json"));
const notes = new Map(), errs = [];
for (const f of fs.readdirSync(path.join(dir, "notes")).filter(f => /^p\d+\.txt$/.test(f)).sort())
  for (const line of read("notes/" + f).split(/\r?\n/).filter(l => l.trim())) {
    const [n, c, e, k] = line.split("|");
    if (notes.has(+n)) errs.push("trùng lời giải #" + n);
    notes.set(+n, {c: +c, e, k});
  }

const GT = "GT Chủ nghĩa xã hội khoa học (Bộ GD&ĐT)";
const SEC = {
  "1.1": "Sự ra đời của chủ nghĩa xã hội khoa học", "1.2": "Các giai đoạn phát triển cơ bản", "1.3": "Đối tượng, phương pháp và ý nghĩa nghiên cứu",
  "2.1": "Quan điểm của chủ nghĩa Mác - Lênin về giai cấp công nhân và sứ mệnh lịch sử", "2.2": "Giai cấp công nhân và việc thực hiện sứ mệnh lịch sử hiện nay", "2.3": "Sứ mệnh lịch sử của giai cấp công nhân Việt Nam",
  "3.1": "Chủ nghĩa xã hội", "3.2": "Thời kỳ quá độ lên chủ nghĩa xã hội", "3.3": "Quá độ lên chủ nghĩa xã hội ở Việt Nam",
  "4.1": "Dân chủ và dân chủ xã hội chủ nghĩa", "4.2": "Nhà nước xã hội chủ nghĩa", "4.3": "Dân chủ XHCN và nhà nước pháp quyền XHCN ở Việt Nam",
  "5.1": "Cơ cấu xã hội - giai cấp trong thời kỳ quá độ", "5.2": "Liên minh giai cấp, tầng lớp trong thời kỳ quá độ", "5.3": "Cơ cấu xã hội - giai cấp và liên minh ở Việt Nam",
  "6.1": "Dân tộc trong thời kỳ quá độ", "6.2": "Tôn giáo trong thời kỳ quá độ", "6.3": "Quan hệ dân tộc và tôn giáo ở Việt Nam",
  "7.1": "Khái niệm, vị trí và chức năng của gia đình", "7.2": "Cơ sở xây dựng gia đình trong thời kỳ quá độ", "7.3": "Xây dựng gia đình Việt Nam trong thời kỳ quá độ"};

const whys = new Map();
for (const f of fs.readdirSync(path.join(dir, "notes")).filter(f => /^w\d+\.txt$/.test(f)).sort())
  for (const line of read("notes/" + f).split(/\r?\n/).filter(l => l.trim())) {
    const [n, s, w, k] = line.split("|");
    if (whys.has(+n)) errs.push("trùng lý do sai #" + n);
    whys.set(+n, {s, w: (w || "").split("~"), k});
  }
const guide = JSON.parse(read("guide.json"));

const CROSS = /tất cả|đều đúng|cả [a-e]\b|\b[a-e] (và|,) ?[a-e]\b/i;
/* «Kiểu hỏi khác» của đề: chỉ giữ phần câu hỏi, bỏ các phương án A./B. đi kèm; ghi chú nhắc chữ cái đáp án thì bỏ (đề được xáo) */
function variant(note) {
  if (!note || /chọn [A-D]\b|=>/.test(note)) return "";
  return note.replace(/^[\[(]\s*/, "").replace(/^(Kiểu hỏi khác|Câu trả lời khác)\s*:\s*/i, "").split(/\s[Aa]\.\s/)[0].replace(/\s*[\])]\s*$/, "").trim();
}

const rows = src.map(r => {
  const tag = `#${r.n} ${r.q.slice(0, 40)}`, v = notes.get(r.n);
  if (!r.q || r.o.length < 2 || r.o.some(o => !o)) errs.push(tag + ": thiếu đề hoặc phương án");
  if (!r.a.length || r.a.some(a => !(a >= 0 && a < r.o.length))) errs.push(tag + ": đáp án không hợp lệ");
  if (!v) { errs.push(tag + ": thiếu lời giải"); return null; }
  if (!(v.c >= 1 && v.c <= 7)) errs.push(tag + ": chương không hợp lệ");
  if (!v.e || v.e.length < 20) errs.push(tag + ": lời giải quá ngắn");
  const alt = variant(r.note), x = whys.get(r.n);
  if (!x) { errs.push(tag + ": thiếu lý do phương án sai"); return null; }
  if (!SEC[x.s]) errs.push(tag + ": không có mục " + x.s);
  else if (+x.s[0] !== v.c) errs.push(`${tag}: mục ${x.s} lệch chương ${v.c}`);
  if (x.w.length !== r.o.length - r.a.length || x.w.some(t => !t.trim())) errs.push(`${tag}: cần ${r.o.length - r.a.length} lý do sai, có ${x.w.length}`);
  let i = 0; const w = r.o.map((_, j) => r.a.includes(j) ? "" : x.w[i++] || "");
  const k = [v.k, x.k].filter(Boolean).join(" ");
  return {id: "m131-" + r.n, q: r.q, o: r.o, a: r.a, m: "131", c: v.c, n: r.n, ...(r.o.some(o => CROSS.test(o)) ? {f: 1} : {}),
    e: v.e + (alt ? ` Đề còn hỏi kiểu: «${alt}»` : ""), w, s: `${GT}, Ch.${x.s[0]}, mục ${x.s} (${SEC[x.s]})`, ...(k ? {k} : {})};
});
for (const n of notes.keys()) if (!src.some(r => r.n === n)) errs.push(`lời giải #${n}: không có câu`);
if (errs.length) { console.error(errs.join("\n")); process.exit(1); }

const password = (process.env.MLN131_PASSWORD || (fs.existsSync(path.join(dir, "password.txt")) ? read("password.txt") : "")).trim().normalize("NFC");
if (password.length < 8) { console.error("Chưa có mật khẩu (≥ 8 ký tự): ghi vào data/mln131/password.txt"); process.exit(1); }

/* giữ nguyên salt giữa các lần build: máy đã mở khóa (nhớ khóa dẫn xuất) không phải nhập lại khi chỉ sửa nội dung */
const old = fs.existsSync(outPath) ? fs.readFileSync(outPath, "utf8").match(/salt:"([^"]+)"/) : null;
const salt = old ? Buffer.from(old[1], "base64") : crypto.randomBytes(16);
const iter = 600000, iv = crypto.randomBytes(12);
const key = crypto.pbkdf2Sync(password, salt, iter, 32, "sha256");
const enc = crypto.createCipheriv("aes-256-gcm", key, iv);
const data = Buffer.concat([enc.update(JSON.stringify({rows, guide}), "utf8"), enc.final(), enc.getAuthTag()]);
const b = x => x.toString("base64");
fs.writeFileSync(outPath,
  `/* SINH TỰ ĐỘNG bởi tools/build-mln131.js — đừng sửa tay. Môn MLN131 (Tài liệu trả phí), mã hóa AES-256-GCM + PBKDF2; mở bằng js/core/paid.js */\nconst PAID_MLN131 = {count:${rows.length}, iter:${iter}, salt:"${b(salt)}", iv:"${b(iv)}", data:"${b(data)}"};\n`);

const per = [1, 2, 3, 4, 5, 6, 7].map(c => `Ch.${c}: ${rows.filter(r => r.c === c).length}`);
console.log(`OK ${rows.length} câu · ${per.join(" · ")} · ${rows.filter(r => r.f).length} câu giữ thứ tự · ${rows.filter(r => r.a.length > 1).length} câu nhiều đáp án · ${rows.filter(r => r.k).length} câu có lưu ý đáp án`);
