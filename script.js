
// MOBILE MENU
const menuIcon = document.querySelector("#menu-icon");
const navbar = document.querySelector("#navbar");

menuIcon.addEventListener("click", () => {
  const isOpen = navbar.classList.toggle("show");

  const icon = menuIcon.querySelector("i");

  icon.classList.toggle("fa-bars", !isOpen);
  icon.classList.toggle("fa-xmark", isOpen);
});

document.querySelectorAll(".navbar a").forEach(link => {
  link.addEventListener("click", () => {
    navbar.classList.remove("show");

    const icon = menuIcon.querySelector("i");
    icon.classList.remove("fa-xmark");
    icon.classList.add("fa-bars");
  });
});

// TYPING ANIMATION
const typingElement = document.querySelector(".typing");

const words = [
  "Web Developer",
  "Frontend Developer",
  "Programmer"
];

let wordIndex = 0;
let charIndex = 0;
let deleting = false;

function typingAnimation() {
  const currentWord = words[wordIndex];

  charIndex += deleting ? -1 : 1;

  typingElement.textContent =
    currentWord.substring(0, charIndex);

  let speed = deleting ? 60 : 100;

  if (!deleting && charIndex === currentWord.length) {
    deleting = true;
    speed = 1200;
  } else if (deleting && charIndex === 0) {
    deleting = false;
    wordIndex = (wordIndex + 1) % words.length;
    speed = 400;
  }

  setTimeout(typingAnimation, speed);
}

typingAnimation();

// ACTIVE NAVIGATION
const sections = document.querySelectorAll("main section[id]");
const navLinks = document.querySelectorAll(".navbar a");

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinks.forEach(link => {
        link.classList.toggle(
          "active",
          link.getAttribute("href") === "#" + entry.target.id
        );
      });
    }
  });
}, { threshold: 0.3 });

sections.forEach(section => observer.observe(section));

// DARK / LIGHT MODE
const themeToggle = document.querySelector("#theme-toggle");
const themeIcon = themeToggle.querySelector("i");

function setTheme(theme) {
  const light = theme === "light";

  document.body.classList.toggle("light-mode", light);

  themeIcon.classList.toggle("fa-sun", light);
  themeIcon.classList.toggle("fa-moon", !light);

  localStorage.setItem("portfolio-theme", theme);

  themeToggle.setAttribute(
    "aria-label",
    light ? "Switch to dark mode" : "Switch to light mode"
  );
}

const savedTheme =
  localStorage.getItem("portfolio-theme") || "dark";

setTheme(savedTheme);

themeToggle.addEventListener("click", () => {
  const nextTheme =
    document.body.classList.contains("light-mode")
      ? "dark"
      : "light";

  setTheme(nextTheme);
});

// CONTACT FORM
const contactForm = document.querySelector("#contact-form");

contactForm.addEventListener("submit", event => {
  event.preventDefault();

  const name = document.querySelector("#name").value.trim();
  const email = document.querySelector("#email").value.trim();
  const subject = document.querySelector("#subject").value.trim();
  const message = document.querySelector("#message").value.trim();

  // CHANGE THIS TO YOUR REAL EMAIL
  const yourEmail = "YOUR_EMAIL@gmail.com";

  if (yourEmail === "YOUR_EMAIL@gmail.com") {
    alert("Please enter your real email address in script.js");
    return;
  }

  const body =
    "Name: " + name +
    "\nEmail: " + email +
    "\n\nMessage:\n" + message;

  const mailtoLink =
    "mailto:" + yourEmail +
    "?subject=" + encodeURIComponent(subject) +
    "&body=" + encodeURIComponent(body);

  window.location.href = mailtoLink;
});
