// Sticky Navbar Scroll Effect
window.addEventListener("scroll", function() {
  const navbar = document.getElementById("navbar");

  if (window.scrollY > 50) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }
});

// Smooth Scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener("click", function(e) {
    e.preventDefault();

    const target = document.querySelector(this.getAttribute("href"));

    target.scrollIntoView({
      behavior: "smooth"
    });
  });
});

// Initialize AOS
AOS.init({
  duration: 1000,
  once: false
});

// Mobile Menu Toggle
const toggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

toggle.addEventListener("click", function() {
  navLinks.classList.toggle("show");
});

// EmailJS Init
(function () {
  emailjs.init("_9DNJNnd_12sjX4_T");
})();

// Contact Form Submit
document.getElementById("contact-form").addEventListener("submit", function (e) {
  e.preventDefault();

  emailjs.sendForm("service_u8hvo9b", "template_rh9nbeo", this)
    .then(function () {
      alert("Message Sent Successfully ✅");
      document.getElementById("contact-form").reset();
    }, function (error) {
      alert("Failed to Send ❌");
      console.log(error);
    });
});

// Page Loader
window.addEventListener("load", function () {
  const loader = document.getElementById("loader");

  setTimeout(() => {
    loader.style.opacity = "0";
    setTimeout(() => {
      loader.style.display = "none";
    }, 500);
  }, 800); // 0.8 sec loader visible
});