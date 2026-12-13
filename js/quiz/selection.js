/* ---------- chapter scope ---------- */
/* mỗi môn một bộ phạm vi: [khoá, nhãn, danh sách q.c hoặc null = tất cả]. MLN122 chia chương theo Schedule môn (Progress Test: Ch.2–5, cuối kỳ: Ch.1–6) */
const SCOPES_BY = {
  "111": [["c12","Giữa kỳ · Ch.1+2",[1,2]],["c1","Chương 1",[1]],["c2","Chương 2",[2]],["c3","Chương 3",[3]],["c4","Khác (KTCT, CNXH…)",[4]],["c5","🧭 Hành trình DVLS",[5]],["all","Tất cả",null]],
  /* IPR102: 6 chương theo chủ đề, học theo lộ trình Ch.1 → Bản quyền (Ch.2–3) → Nhãn hiệu (Ch.4–5) → Kiểu dáng & sáng chế (Ch.6); không có Schedule riêng nên cuối kỳ = cả 6 chương */
  "ipr": [["c1","Ch.1 · Tổng quan, điều ước & chuyển giao",[1]],["c2","Ch.2 · Bản quyền: đối tượng & thời hạn",[2]],["c3","Ch.3 · Bản quyền: vi phạm & ngoại lệ",[3]],["c4","Ch.4 · Nhãn hiệu: đăng ký & phân loại",[4]],["c5","Ch.5 · Passing off, tên miền & xâm phạm NH",[5]],["c6","Ch.6 · Kiểu dáng & sáng chế",[6]],["cr","📘 Cả phần Bản quyền · Ch.2–3",[2,3]],["tm","🏷 Cả phần Nhãn hiệu · Ch.4–5",[4,5]],["all","Cuối kỳ · Ch.1–6",null]],
  /* HOD102 (Lịch sử thiết kế): 5 chương theo dòng thời gian; không có Schedule riêng nên cuối kỳ = cả 5 chương */
  "hod": [["c1","Ch.1 · Cổ đại, Trung cổ & Phục hưng",[1]],["c2","Ch.2 · Khai sáng & Cách mạng công nghiệp",[2]],["c3","Ch.3 · Aesthetic, Arts & Crafts, Art Nouveau",[3]],["c4","Ch.4 · Bauhaus, De Stijl, Art Deco…",[4]],["c5","Ch.5 · Sau 1945: Pop, Hậu hiện đại, số",[5]],["cb","🏛 Nền tảng · Ch.1–2",[1,2]],["ck","📐 Hiện đại hóa · Ch.3–4",[3,4]],["all","Cuối kỳ · Ch.1–5",null]],
  /* MLN131 (CNXH khoa học): 7 chương theo giáo trình */
  "131": [["c1","Ch.1 · Nhập môn CNXH khoa học",[1]],["c2","Ch.2 · Sứ mệnh giai cấp công nhân",[2]],["c3","Ch.3 · CNXH & thời kỳ quá độ",[3]],["c4","Ch.4 · Dân chủ & nhà nước XHCN",[4]],["c5","Ch.5 · Cơ cấu giai cấp & liên minh",[5]],["c6","Ch.6 · Dân tộc & tôn giáo",[6]],["c7","Ch.7 · Gia đình",[7]],["all","Cuối kỳ · Ch.1–7",null]],
  "122": [["p25","Progress Test · Ch.2–5",[2,3,4,5]],["c1","Ch.1 · Đối tượng & phương pháp",[1]],["c2","Ch.2 · Hàng hóa, thị trường",[2]],["c3","Ch.3 · Giá trị thặng dư",[3]],["c4","Ch.4 · Cạnh tranh & độc quyền",[4]],["c5","Ch.5 · KTTT định hướng XHCN",[5]],["c6","Ch.6 · CNH, HĐH & hội nhập",[6]],["all","Cuối kỳ · Ch.1–6",null]],
};
/* «✚ Tự chọn»: người học tick nhiều chương một lúc; danh sách lưu theo môn, chèn trước mục «Tất cả» */
const MULTI_KEY = k => "mln111_multi_" + k, MULTI_LABEL = "✚ Tự chọn nhiều chương";
for (const k in SCOPES_BY){ SCOPES_BY[k].splice(SCOPES_BY[k].length - 1, 0, ["multi", MULTI_LABEL, []]);
  try{ const v = JSON.parse(localStorage.getItem(MULTI_KEY(k))); const chs = SCOPES_BY[k].filter(x => x[2]?.length === 1).map(x => x[2][0]);
    const ok = Array.isArray(v) ? v.filter(c => chs.includes(c)) : []; SCOPES_BY[k].find(x => x[0] === "multi")[2].push(...(ok.length ? ok : chs.slice(0, 2)));
  }catch(e){ SCOPES_BY[k].find(x => x[0] === "multi")[2].push(...SCOPES_BY[k].filter(x => x[2]?.length === 1).map(x => x[2][0]).slice(0, 2)); } }
const multiEntry = () => SCOPES.find(x => x[0] === "multi");
function syncMulti(){ const m = multiEntry(); m[2].sort((a, b) => a - b); m[1] = m[2].length ? "✚ Ch." + m[2].join("+") : MULTI_LABEL;
  try{ localStorage.setItem(MULTI_KEY(subject), JSON.stringify(m[2])); }catch(e){} }
const SCOPE_KEY = () => subject === "111" ? "mln111_scope" : "mln111_scope_" + subject;
let SCOPES = SCOPES_BY[subject], scope = SCOPES[0][0];
try{const v=localStorage.getItem(SCOPE_KEY());if(SCOPES.some(s=>s[0]===v))scope=v}catch(e){}
/* đổi môn: lọc lại ngân hàng câu hỏi, phạm vi, tiêu đề; giải đề + kho câu sai của môn được giữ riêng (D trong storage.js) */
function applySubject(){
  document.querySelectorAll(".subj-code").forEach(e => e.textContent = SUBJ_CODE[subject]);
  document.title = document.title.replace(/(MLN|IPR|HOD)\d+/, SUBJ_CODE[subject]);
  $("subjDay").textContent = `✦ ôn ${SUBJ_TXT[subject][0]} kiểu siêu cute ✦`;
  $("subjNight").textContent = `// lofi beats to study ${SUBJ_TXT[subject][1]} to · 2:00 AM ☂`;
}
function setSubject(k){
  if (k === subject || !SUBJECTS.some(s => s[0] === k)) return;
  if (run || (typeof RunUI !== "undefined" && RunUI.active)) return toast("Thoát bài đang làm rồi hãy đổi môn nha ✦");
  if (k === Paid.SUBJ && !Paid.unlocked) return Paid.ask(() => setSubject(k));
  subject = k; try{localStorage.setItem("mln111_subject", k)}catch(e){}
  Q = ALLQ.filter(q => subjOf(q) === subject); SCOPES = SCOPES_BY[subject]; scope = SCOPES[0][0];
  try{const v=localStorage.getItem(SCOPE_KEY());if(SCOPES.some(s=>s[0]===v))scope=v}catch(e){}
  applySubject(); renderHome();
}
const inScope = (q, sc = scope) => { const d = SCOPES.find(s => s[0] === sc)[2]; return !d || d.includes(q.c); };
const pool = () => Q.filter(q => inScope(q));
const learned = q => (S.stats[q.id]?.n || 0) > 0;
const reviewPool = () => Q.filter(q => inScope(q) && learned(q));
const newPool = () => Q.filter(q => inScope(q) && !learned(q));
const templePool = () => Q.filter(learned);
const TEMPLE_SIZE = 100;
const scopeLabel = sc => (SCOPES.find(s => s[0] === sc) || SCOPES[SCOPES.length - 1])[1];
/* giải đề: tiến độ đang lưu (còn câu chưa làm) */
const giaideLeft = () => D.giaide && D.giaide.i < D.giaide.ids.length ? D.giaide : null;
/* ôn câu sai: lượt ôn đang làm dở (còn câu chưa làm) */
const onsaiLeft = () => D.onsai.run && D.onsai.run.i < D.onsai.run.ids.length ? D.onsai.run : null;
function renderScope(){
  $("subjectChips").replaceChildren(...SUBJECTS.map(([k, label]) => {
    const [code, name] = label.split(" · ");
    const locked = k === Paid.SUBJ && !Paid.unlocked;
    const b = el("button", "subj-tab" + (k === subject ? " on" : "") + (k === Paid.SUBJ ? " paid" : ""));
    b.type = "button"; b.setAttribute("role", "tab"); b.setAttribute("aria-selected", k === subject);
    b.append(el("b", "st-code", code), el("span", "st-name", name), el("small", "st-n", locked ? "🔒 cần mật khẩu" : ALLQ.filter(q => subjOf(q) === k).length + " câu"));
    b.onclick = () => setSubject(k);
    return b;
  }));
  $("scopeChips").classList.toggle("multi", scope === "multi");
  $("scopeChips").replaceChildren(...SCOPES.map(([k, label]) => {
    const list = SCOPES.find(x => x[0] === k)[2], single = list?.length === 1 && k !== "multi", inMulti = scope === "multi" && single && multiEntry()[2].includes(list[0]);
    const b = el("button", "chip" + (k === scope || inMulti ? " on" : ""), (inMulti ? "☑ " : "") + label);
    b.append(el("small", "", String(Q.filter(q => inScope(q, k)).length)));
    b.title = single && scope === "multi" ? "Bấm để thêm/bỏ chương này" : k === "multi" ? "Tick nhiều chương một lúc để học, ôn" : "";
    b.onclick = () => {
      const m = multiEntry();
      if (k === "multi" && scope !== "multi"){ const cur = SCOPES.find(x => x[0] === scope)[2]; m[2].splice(0, m[2].length, ...(cur?.length ? cur : SCOPES.filter(x => x[2]?.length === 1).map(x => x[2][0]))); syncMulti(); scope = "multi"; }
      else if (single && scope === "multi"){ const i = m[2].indexOf(list[0]); if (i >= 0){ if (m[2].length < 2) return toast("Giữ ít nhất 1 chương nha ✦"); m[2].splice(i, 1); } else m[2].push(list[0]); syncMulti(); }
      else scope = k;
      try{localStorage.setItem(SCOPE_KEY(), scope)}catch(e){} renderHome(); };
    return b;
  }));
  const n = pool().length, m = pool().filter(q => (S.stats[q.id]?.box || 0) >= 3).length;
  const nn = newPool().length;
  $("startBtn").disabled = !nn;
  $("startMain").textContent = nn ? `Bắt đầu ${Math.min(SESSION_SIZE, nn)} câu mới ✦` : "Hết câu mới 🎉";
  $("startSub").textContent = nn ? `còn ${nn} câu chưa học · xu thưởng ×2` : "đã học hết phạm vi này — qua Đền ôn tập nhé";
  const tn = templePool().length;
  $("templeBtn").disabled = !tn;
  $("templeSub").textContent = tn ? `${Math.min(TEMPLE_SIZE, tn)} câu liên tiếp · 🏆 HighScore: ${S.temple.best}` : "học vài câu trước đã";
  $("todayMsg").dataset.scope = `${m}/${n}`;
  const rn = reviewPool().length;
  $("reviewBtn").disabled = !rn;
  $("reviewSub").textContent = rn ? `${Math.min(SESSION_SIZE, rn)} câu đã học · xu cơ bản` : "chưa có câu nào để ôn";
  const g = giaideLeft();
  $("giaideMain").textContent = g ? "📖 Giải đề tiếp" : "📖 Giải đề";
  $("giaideSub").textContent = g ? `câu ${g.i + 1}/${g.ids.length} · ${scopeLabel(g.sc)}` : `${n} câu · ${(subject === "ipr" || subject === "hod") ? "kèm bản dịch tiếng Việt" : subject === Paid.SUBJ ? "kèm lời giải" : "kèm trích Study Guide"}`;
  $("giaideBtn").disabled = !g && !n;
  $("storyBtn").classList.toggle("hidden", subject !== "122");
  $("paidLock").classList.toggle("hidden", subject !== Paid.SUBJ);
  $("mln131GuideBtn").classList.toggle("hidden", subject !== Paid.SUBJ);
  $("hodSumBtn").classList.toggle("hidden", subject !== "hod");
  $("hodTlBtn").classList.toggle("hidden", subject !== "hod");
  $("giaideReset").classList.toggle("hidden", !g);
  const qids = new Set(Q.map(q => q.id)); D.onsai.ids = D.onsai.ids.filter(id => qids.has(id)); // bỏ câu đã bị xoá khỏi ngân hàng đề
  const o = onsaiLeft(), on = D.onsai.ids.length; // kho câu sai không theo phạm vi: hiện khi có câu sai từ Giải đề
  $("onsaiBtn").classList.toggle("hidden", !o && !on);
  $("onsaiMain").textContent = o ? "📕 Ôn câu sai tiếp" : "📕 Ôn câu sai";
  $("onsaiSub").textContent = o ? `câu ${o.i + 1}/${o.ids.length} · kho còn ${on} câu` : `${on} câu sai từ Giải đề`;
}
/* học mới: toàn bộ là câu chưa từng làm, xáo ngẫu nhiên */
const pickNew = () => shuffle(newPool()).slice(0, SESSION_SIZE);
/* ôn tập: ưu tiên vừa sai → đang nhớ → khá ổn → đã thuộc → rất chắc → master; cùng mức thì xáo ngẫu nhiên */
const prio = q => { const b = boxOf(q); return b < 0 ? 0 : b; };
const pickReview = () => shuffle(reviewPool()).sort((a, b) => prio(a) - prio(b)).slice(0, SESSION_SIZE);
/* ngôi đền huyền thoại: 100 câu ngẫu nhiên trong các câu đã học (mọi chương) */
const pickTemple = () => shuffle(templePool()).slice(0, TEMPLE_SIZE);
/* giải đề: toàn bộ câu trong phạm vi, đi lần lượt Ch.1 → Ch.2 → Ch.3 → Khác → Hành trình DVLS (Phần I → V); trong mỗi chương/phần xáo ngẫu nhiên */
const pickGiaide = () => shuffle(pool()).sort((a, b) => a.c - b.c || (a.p || 0) - (b.p || 0));
function boxOf(q){const s=S.stats[q.id];if(!s||!s.n)return 0;if(s.lastWrong&&s.box===0)return -1;return s.box}
const mastered = () => Q.filter(q => (S.stats[q.id]?.box || 0) >= 3).length;

