/* Sinh js/data/mln131.enc.js (môn MLN131 · Tài liệu trả phí, m = "131", c = 1–7 theo chương) ở dạng MÃ HÓA từ:
   - data/mln131/questions.json: đề trích từ Quiz_MLN131.pdf (n, q, o, a = chỉ số đáp án đúng, note = «Kiểu hỏi khác»)
   - data/mln131/notes/p*.txt: mỗi dòng «n|chương|vì sao đúng|lưu ý đáp án (nếu có)»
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
  const alt = variant(r.note);
  return {id: "m131-" + r.n, q: r.q, o: r.o, a: r.a, m: "131", c: v.c, n: r.n, ...(r.o.some(o => CROSS.test(o)) ? {f: 1} : {}),
    e: v.e + (alt ? ` Đề còn hỏi kiểu: «${alt}»` : ""), ...(v.k ? {k: v.k} : {})};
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
const data = Buffer.concat([enc.update(JSON.stringify(rows), "utf8"), enc.final(), enc.getAuthTag()]);
const b = x => x.toString("base64");
fs.writeFileSync(outPath,
  `/* SINH TỰ ĐỘNG bởi tools/build-mln131.js — đừng sửa tay. Môn MLN131 (Tài liệu trả phí), mã hóa AES-256-GCM + PBKDF2; mở bằng js/core/paid.js */\nconst PAID_MLN131 = {count:${rows.length}, iter:${iter}, salt:"${b(salt)}", iv:"${b(iv)}", data:"${b(data)}"};\n`);

const per = [1, 2, 3, 4, 5, 6, 7].map(c => `Ch.${c}: ${rows.filter(r => r.c === c).length}`);
console.log(`OK ${rows.length} câu · ${per.join(" · ")} · ${rows.filter(r => r.f).length} câu giữ thứ tự · ${rows.filter(r => r.a.length > 1).length} câu nhiều đáp án · ${rows.filter(r => r.k).length} câu có lưu ý đáp án`);
