/* Sinh js/data/questions-hod102.js (môn HOD102 · Lịch sử thiết kế, m = "hod", c = 1–5 theo chương) và data/hod102/HOD102_VI.md (bản dịch tiếng Việt cả đề) từ:
   - data/hod102/questions.json: đề gốc tiếng Anh trích từ HOD102.pdf (q, o, a = mảng chỉ số đáp án đúng; câu có nhiều đáp án thì a có nhiều phần tử)
   - data/hod102/vi/p*.jsonl: mỗi câu {n, c = chương, q, o = bản dịch, e = «Vì sao đúng», k = lưu ý khi đáp án của đề có nghi vấn, f = 1 nếu cần giữ thứ tự phương án}
   Câu có phương án tham chiếu chéo ("All of the above", "Both of them", "None of the answer") tự động giữ nguyên thứ tự (f = 1).
   Chạy lại mỗi khi sửa nguồn:  node tools/build-hod102.js */
const fs = require("fs"), path = require("path");
const root = path.join(__dirname, "..");
const src = JSON.parse(fs.readFileSync(path.join(root, "data/hod102/questions.json"), "utf8"));
const viDir = path.join(root, "data/hod102/vi");
const vi = new Map();
for (const f of fs.readdirSync(viDir).filter(f => /^p\d+\.jsonl$/.test(f)).sort())
  for (const l of fs.readFileSync(path.join(viDir, f), "utf8").split("\n").filter(l => l.trim())) {
    const r = JSON.parse(l); if (vi.has(r.n)) throw new Error("trùng bản dịch #" + r.n); vi.set(r.n, r);
  }
const IMG = fs.existsSync(path.join(root, "data/hod102/images.json")) ? JSON.parse(fs.readFileSync(path.join(root, "data/hod102/images.json"), "utf8")) : {}; // n -> ảnh trích từ PDF (assets/hod/q<n>.jpg)
for (const [n, f] of Object.entries(IMG)) if (!fs.existsSync(path.join(root, f))) { console.error("thiếu file ảnh " + f); process.exit(1); }
const CH = {1: "Cổ đại, Trung cổ & Phục hưng", 2: "Thế kỷ 17–19: Khai sáng & Cách mạng công nghiệp", 3: "Cuối thế kỷ 19: Gothic Revival, Aesthetic, Arts & Crafts, Art Nouveau",
  4: "Đầu thế kỷ 20: Werkbund, Bauhaus, De Stijl, Constructivism, Art Deco", 5: "Sau 1945: Good Design, Pop, Hậu hiện đại & thiết kế số"};
const L = "ABCDEF", errs = [], seen = new Set();
const CROSS = /\b(all of the|all the answer|both of|none of the|all three|all is|all are)\b/i;
const rows = src.map(r => {
  const tag = `#${r.n} ${r.q.slice(0, 40)}`, v = vi.get(r.n);
  if (!r.q || r.o.length < 2) errs.push(tag + ": thiếu đề hoặc phương án");
  if (!r.a.length || r.a.some(a => !(a >= 0 && a < r.o.length))) errs.push(tag + ": đáp án không hợp lệ");
  const k = r.q + "|" + r.o.join("|"); if (seen.has(k)) errs.push(tag + ": trùng câu"); seen.add(k);
  if (!v) { errs.push(tag + ": thiếu bản dịch"); return null; }
  if (!CH[v.c]) errs.push(tag + ": chương không hợp lệ");
  if (!v.q) errs.push(tag + ": bản dịch thiếu đề");
  if (!v.e || v.e.length < 20) errs.push(tag + ": thiếu lời giải thích (e)");
  for (const [nm, tx] of [["e", v.e], ["k", v.k]]) for (const m of String(tx || "").matchAll(/\{([A-F])\}/g)) if (L.indexOf(m[1]) >= r.o.length) errs.push(`${tag}: tham số {${m[1]}} trong ${nm} vượt số phương án`);
  if (v.o.length !== r.o.length || v.o.some(x => !x)) errs.push(tag + `: bản dịch có ${v.o.length} phương án, đề gốc ${r.o.length}`);
  const f = v.f || r.o.some(o => CROSS.test(o)) || v.o.some(o => /^tất cả|^cả hai|^không đáp án/i.test(o)) ? 1 : 0;
  return {id: "hod-" + r.n, q: r.q, o: r.o, a: r.a, m: "hod", c: v.c, n: r.n, ...(f ? {f: 1} : {}), e: v.e, vi: {q: v.q, o: v.o}, ...(IMG[r.n] ? {img: IMG[r.n]} : {}), ...(v.k ? {k: v.k} : {})};
});
for (const n of vi.keys()) if (!src.some(r => r.n === n)) errs.push(`bản dịch #${n}: không có câu`);
if (errs.length) { console.error(errs.join("\n")); process.exit(1); }

fs.writeFileSync(path.join(root, "js/data/questions-hod102.js"),
  `/* SINH TỰ ĐỘNG bởi tools/build-hod102.js — đừng sửa tay. Môn HOD102 (Lịch sử thiết kế): m = "hod", c = chương 1–5, vi = bản dịch tiếng Việt, e = lời giải */\nRAW.push(...[\n${rows.map(r => JSON.stringify(r)).join(",\n")}\n]);\n`);

const ranges = ns => { const out = []; for (let i = 0; i < ns.length; i++) { let j = i; while (ns[j + 1] === ns[j] + 1) j++; out.push(j > i + 1 ? `${ns[i]}–${ns[j]}` : ns.slice(i, j + 1).join(", ")); i = j; } return out.join(", "); };
const md = ["# QUIZ HOD102 – LỊCH SỬ THIẾT KẾ (BẢN DỊCH TIẾNG VIỆT)", "",
  "> Bản dịch tiếng Việt của `HOD102.pdf` (bộ Quizlet của Đan Chú Bé: https://quizlet.com/_h8wed). Giữ nguyên số thứ tự câu; câu 293 (không có đáp án trong đề) và 298 (bị cắt cụt) không đưa vào.",
  "> Dòng 💡 giải thích vì sao đáp án đúng. Dòng ⚠️ ghi chú những câu mà đáp án của đề có nghi vấn; đáp án vẫn giữ đúng như đề gốc. Câu gốc có hình minh họa được đánh dấu «(Câu gốc kèm hình)» – đề không kèm hình.", "",
  "## Phân chương học tập", "", "| Chương | Nội dung | Số câu | Các câu |", "|---|---|---|---|"];
for (const c of Object.keys(CH)) { const ns = rows.filter(r => r.c == c).map(r => r.n); md.push(`| Ch.${c} | ${CH[c]} | ${ns.length} | ${ranges(ns)} |`); }
md.push("", "---", "");
for (const r of rows) {
  md.push(`**${r.n}. ${r.vi.q}**`, ...(r.img ? [`![hình câu ${r.n}](../../${r.img})`] : []), ...r.vi.o.map((t, j) => `- ${L[j]}. ${t}`), `- **Đáp án: ${r.a.map(j => `${L[j]}. ${r.vi.o[j]}`).join(" | ")}**`);
  const plain = t => t.replace(/\{([A-F])\}/g, "$1");
  md.push("", `> 💡 ${plain(r.e)}`); if (r.k) md.push("", `> ⚠️ ${plain(r.k)}`); md.push("");
}
fs.writeFileSync(path.join(root, "data/hod102/HOD102_VI.md"), md.join("\n"));
const per = Object.keys(CH).map(c => `Ch.${c}: ${rows.filter(r => r.c == c).length}`);
console.log(`OK ${rows.length} câu · ${per.join(" · ")} · ${rows.filter(r => r.f).length} câu giữ thứ tự · ${rows.filter(r => r.a.length > 1).length} câu nhiều đáp án · ${rows.filter(r => r.k).length} câu có lưu ý đáp án · ${rows.filter(r => r.img).length} câu có hình`);
