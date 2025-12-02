// Scroll reveal animations
const elements = document.querySelectorAll(".fade-up, .slide-left, .slide-right");

function reveal() {
    elements.forEach(el => {
        const pos = el.getBoundingClientRect().top;

        if (pos < window.innerHeight - 100) {
            el.classList.add("visible");
        }
    });
}
window.addEventListener("scroll", reveal);
reveal();

// Scroll Progress Bar
const progressBar = document.getElementById("progressBar");

window.addEventListener("scroll", () => {
    let height = document.documentElement.scrollHeight - window.innerHeight;
    let scrolled = window.scrollY;
    progressBar.style.width = (scrolled / height) * 100 + "%";
});