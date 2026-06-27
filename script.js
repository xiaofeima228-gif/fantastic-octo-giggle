// 访问码 —— 改成你自己想要的密码
const PASSWORD = "design2026";

document.addEventListener("DOMContentLoaded", () => {
  const gate = document.getElementById("gate");
  const site = document.getElementById("site");
  const input = document.getElementById("gate-input");
  const btn = document.getElementById("gate-submit");
  const err = document.getElementById("gate-error");

  // 同一浏览器会话内已验证过，直接放行
  if (sessionStorage.getItem("gate_ok") === "1") {
    gate.style.display = "none";
    site.hidden = false;
    return;
  }

  function tryEnter() {
    if (input.value === PASSWORD) {
      sessionStorage.setItem("gate_ok", "1");
      gate.style.display = "none";
      site.hidden = false;
    } else {
      err.hidden = false;
      input.value = "";
      input.focus();
    }
  }

  btn.addEventListener("click", tryEnter);
  input.addEventListener("keydown", (e) => {
    if (e.key === "Enter") tryEnter();
  });

  input.focus();
});
