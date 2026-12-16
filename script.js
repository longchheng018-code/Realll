
// MOBILE MENU
const menuIcon = document.querySelector("#menu-icon");
const navbar = document.querySelector("#navbar");

menuIcon.addEventListener("click", () => {

  navbar.classList.toggle("show");

  const icon = menuIcon.querySelector("i");

  if (navbar.classList.contains("show")) {
    icon.classList.replace("fa-bars", "fa-xmark");
  } else {
    icon.classList.replace("fa-xmark", "fa-bars");
  }

});

// CLOSE MENU AFTER CLICK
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

  if (deleting) {
    charIndex--;
  } else {
    charIndex++;
  }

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

// ACTIVE NAVIGATION WHEN SCROLLING
const sections = document.querySelectorAll("main section[id]");
const navLinks = document.querySelectorAll(".navbar a");

const observer = new IntersectionObserver((entries) => {

  entries.forEach(entry => {

    if (entry.isIntersecting) {

      navLinks.forEach(link => {

        link.classList.remove("active");

        if (
          link.getAttribute("href") ===
          "#" + entry.target.id
        ) {

          link.classList.add("active");

        }

      });

    }

  });

}, {
  threshold: 0.3
});

sections.forEach(section => {
  observer.observe(section);
});

// CONTACT FORM
const contactForm = document.querySelector("#contact-form");

contactForm.addEventListener("submit", function(event) {

  event.preventDefault();

  const name =
    document.querySelector("#name").value.trim();

  const email =
    document.querySelector("#email").value.trim();

  const subject =
    document.querySelector("#subject").value.trim();

  const message =
    document.querySelector("#message").value.trim();

  // CHANGE YOUR EMAIL HERE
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
