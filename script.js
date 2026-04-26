// FORM
document.querySelector("form").addEventListener("submit", function(e){
  e.preventDefault();
  alert("Message sent!");
  this.reset();
});

// SCROLL ANIMATION
const sections = document.querySelectorAll("section");

function reveal() {
  sections.forEach(sec => {
    const top = sec.getBoundingClientRect().top;
    if (top < window.innerHeight / 1.3) {
      sec.style.opacity = "1";
      sec.style.transform = "translateY(0)";
    }
  });
}

window.addEventListener("scroll", reveal);
window.addEventListener("load", reveal);

// SMOOTH SCROLL
document.querySelectorAll("a[href^='#']").forEach(anchor => {
  anchor.addEventListener("click", function(e) {
    e.preventDefault();
    document.querySelector(this.getAttribute("href"))
      .scrollIntoView({ behavior: "smooth" });
  });
});