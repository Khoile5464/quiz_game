/* ---------- Tài liệu trả phí (MLN131) ----------
   Ngân hàng đề và Study Guide nằm ở dạng mã hóa trong js/data/mln131.enc.js; đúng mật khẩu mới giải mã được rồi đưa vào ALLQ.
   Máy đã mở khóa nhớ khóa dẫn xuất (không nhớ mật khẩu) để lần sau vào thẳng; «Khóa lại» thì quên.
   Đổi mật khẩu = build lại (tools/build-mln131.js) → khóa đã nhớ không còn mở được, người dùng phải nhập mật khẩu mới. */
const Paid = (() => {
  const SUBJ = "131", STORE = "mln131_key";
  let unlocked = false, then = null;
  const bytes = s => Uint8Array.from(atob(s), c => c.charCodeAt(0));

  async function derive(password){
    const base = await crypto.subtle.importKey("raw", new TextEncoder().encode(password.trim().normalize("NFC")), "PBKDF2", false, ["deriveBits"]);
    return new Uint8Array(await crypto.subtle.deriveBits({name: "PBKDF2", hash: "SHA-256", salt: bytes(PAID_MLN131.salt), iterations: PAID_MLN131.iter}, base, 256));
  }
  /* sai khóa thì decrypt ném lỗi (AES-GCM tự kiểm tra) */
  async function open(bits){
    const key = await crypto.subtle.importKey("raw", bits, "AES-GCM", false, ["decrypt"]);
    const plain = await crypto.subtle.decrypt({name: "AES-GCM", iv: bytes(PAID_MLN131.iv)}, key, bytes(PAID_MLN131.data));
    if (unlocked) return;
    const data = JSON.parse(new TextDecoder().decode(plain));
    ALLQ.push(...data.rows);
    Guide.set(SUBJ, data.guide);
    unlocked = true;
  }
  function ask(after){
    then = after;
    $("paidErr").textContent = window.crypto?.subtle ? "" : "Trình duyệt này không giải mã được. Hãy mở app bằng Chrome, Edge, Safari bản mới hoặc qua địa chỉ https.";
    $("paidPw").value = "";
    $("paidModal").classList.remove("hidden");
    $("paidPw").focus();
  }
  const close = () => { $("paidModal").classList.add("hidden"); then = null; };
  async function submit(e){
    e.preventDefault();
    if (!$("paidPw").value.trim()) return;
    $("paidOk").disabled = true; $("paidErr").textContent = "Đang kiểm tra…";
    try{
      const bits = await derive($("paidPw").value);
      await open(bits);
      try{ localStorage.setItem(STORE, btoa(String.fromCharCode(...bits))); }catch(err){}
      const next = then; close(); renderHome(); if (next) next();
      toast("🔓 Đã mở tài liệu trả phí");
    }catch(err){ $("paidErr").textContent = "Sai mật khẩu rồi nha 🥺"; $("paidPw").select(); }
    $("paidOk").disabled = false;
  }
  /* lúc mở app: máy đã mở khóa thì giải mã luôn, và quay lại môn trả phí nếu lần trước đang học dở */
  async function restore(){
    let saved = null; try{ saved = localStorage.getItem(STORE); }catch(e){}
    if (!saved) return;
    try{ await open(bytes(saved)); }catch(e){ return; }
    renderHome();
    if (wantPaid && !run) setSubject(SUBJ);
  }
  /* quên khóa trên máy này (dùng chung máy); tiến trình học vẫn giữ nguyên */
  function lock(){
    if (!confirm("Khóa lại tài liệu trả phí trên máy này? Tiến trình học vẫn được giữ, lần sau cần nhập lại mật khẩu.")) return;
    setSubject("111");
    if (subject === SUBJ) return; // đang làm bài dở, setSubject đã từ chối
    for (let i = ALLQ.length - 1; i >= 0; i--) if (ALLQ[i].m === SUBJ) ALLQ.splice(i, 1);
    unlocked = false;
    Guide.set(SUBJ, null);
    try{ localStorage.removeItem(STORE); }catch(e){}
    renderHome();
  }
  return {SUBJ, get unlocked(){ return unlocked; }, ask, close, submit, restore, lock};
})();
