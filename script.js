// ✅ Console message on page load
window.onload = () => {
  console.log("Portfolio loaded successfully! 🚀");
};

// ✅ Scroll animation effect
const sections = document.querySelectorAll("section");

window.addEventListener("scroll", () => {
  sections.forEach((section) => {
    const sectionTop = section.getBoundingClientRect().top;
    if (sectionTop < window.innerHeight - 100) {
      section.classList.add("visible");
    }
  });
});

