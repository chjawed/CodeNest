alert("مرحبًا بك في موقع CodeNest!");
window.onload = () => {
  alert("مرحبًا بك في موقع CodeNest!");
};
let logo = document.querySelector("img");
logo.addEventListener("mouseover", () => {
  logo.style.transform = "rotate(360deg)";
  logo.style.transition = "1s";
});
<button id="goTop">🔝</button>
let goTopBtn = document.getElementById("goTop");

window.onscroll = () => {
  if (window.scrollY > 300) {
    goTopBtn.style.display = "block";
  } else {
    goTopBtn.style.display = "none";
  }
};
goTopBtn.onclick = () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
};
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener("click", function(e) {
    e.preventDefault();
    let target = document.querySelector(this.getAttribute("href"));
    target.scrollIntoView({
      behavior: "smooth"
    });
  });
});
