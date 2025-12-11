// Section fade-in on scroll
const sections = document.querySelectorAll("section");
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add("visible");
  });
}, { threshold: 0.2 });
sections.forEach(sec => observer.observe(sec));

// Scroll to home button
document.getElementById("scrollHome").addEventListener("click", () => {
  document.getElementById("home").scrollIntoView({ behavior: "smooth" });
});

// Double-click logo → scroll to About
document.getElementById("logo").addEventListener("dblclick", () => {
  document.getElementById("about").scrollIntoView({ behavior: "smooth" });
});

// Active navbar links on scroll
const navLinks = document.querySelectorAll(".menu a");
window.addEventListener("scroll", () => {
  let fromTop = window.scrollY + 200;
  navLinks.forEach(link => {
    let section = document.querySelector(link.hash);
    if (section.offsetTop <= fromTop &&
        section.offsetTop + section.offsetHeight > fromTop)
      link.classList.add("active");
    else link.classList.remove("active");
  });
});

// Search highlight
const searchBtn = document.getElementById("searchBtn");
const searchInput = document.querySelector(".srch");

searchBtn.addEventListener("click", () => {
  const query = searchInput.value.trim().toLowerCase();
  if (!query) return;

  let found = false;

  sections.forEach(sec => {
    sec.innerHTML = sec.innerHTML.replace(/<\/?mark>/g, "");
  });

  sections.forEach(sec => {
    let text = sec.textContent.toLowerCase();
    if (text.includes(query)) {
      let regex = new RegExp(`(${query})`, "gi");
      sec.innerHTML = sec.innerHTML.replace(regex, "<mark>$1</mark>");
      sec.scrollIntoView({ behavior: "smooth" });
      found = true;
    }
  });

  if (!found) alert("No results found!");
});

searchInput.addEventListener("input", () => {
  if (searchInput.value.trim() === "") {
    sections.forEach(sec => {
      sec.innerHTML = sec.innerHTML.replace(/<\/?mark>/g, "");
    });
  }
});