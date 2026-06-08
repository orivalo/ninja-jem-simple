// theme toggle (light / dark). The saved choice is applied in <head> to avoid a flash.
(function () {
  var root = document.documentElement;
  var btn = document.getElementById("theme");
  function setLabel() {
    if (btn) btn.textContent = root.getAttribute("data-theme") === "dark" ? "Light" : "Dark";
  }
  if (btn) {
    btn.addEventListener("click", function () {
      if (root.getAttribute("data-theme") === "dark") {
        root.removeAttribute("data-theme");
        localStorage.setItem("nj_theme", "light");
      } else {
        root.setAttribute("data-theme", "dark");
        localStorage.setItem("nj_theme", "dark");
      }
      setLabel();
    });
  }
  setLabel();
})();
