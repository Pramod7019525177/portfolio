/* Typing Animation */
var typed = new Typed(".text", {
    strings: [
        "Software Developer",
        "Android App Developer",
        "Java & Node.js Developer",
        "Manual & User Tester"
    ],
    typeSpeed: 80,
    backSpeed: 50,
    backDelay: 1200,
    loop: true
});

/* Mobile Menu Toggle */
const menuIcon = document.querySelector("#menu-icon");
const navbar = document.querySelector(".navbar");

if (menuIcon && navbar) {
    menuIcon.addEventListener("click", () => {
        menuIcon.classList.toggle("bx-x");
        navbar.classList.toggle("active");
    });
}

/* Active Nav Link & Sticky Header on Scroll */
const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll("header nav a");
const header = document.querySelector("header");

window.addEventListener("scroll", () => {
    const scrollY = window.scrollY;

    sections.forEach((sec) => {
        const offset = sec.offsetTop - 160;
        const height = sec.offsetHeight;
        const id = sec.getAttribute("id");

        if (scrollY >= offset && scrollY < offset + height) {
            navLinks.forEach((link) => {
                link.classList.remove("active");
            });
            const activeLink = document.querySelector(`header nav a[href="#${id}"]`);
            if (activeLink) {
                activeLink.classList.add("active");
            }
        }
    });

    if (header) {
        header.classList.toggle("sticky", scrollY > 60);
    }

    if (menuIcon && navbar) {
        menuIcon.classList.remove("bx-x");
        navbar.classList.remove("active");
    }
});

/* Scroll Reveal Animations */
const revealElements = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window && revealElements.length > 0) {
    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("visible");
                    observer.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.14 }
    );

    revealElements.forEach((el) => observer.observe(el));
} else {
    revealElements.forEach((el) => el.classList.add("visible"));
}

/* Contact Form (opens default mail client with pre-filled details) */
const contactForm = document.querySelector("#contact-form");
const formStatus = document.querySelector("#form-status");

if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const name = document.querySelector("#sender-name").value.trim();
        const email = document.querySelector("#sender-email").value.trim();
        const subject = document.querySelector("#sender-subject").value.trim() || "Portfolio Inquiry";
        const message = document.querySelector("#sender-message").value.trim();

        const mailBody = `Hello Pramod,\n\n${message}\n\nBest regards,\n${name}\n${email}`;
        const mailtoUrl = `mailto:pmkg1020@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(mailBody)}`;

        window.location.href = mailtoUrl;

        if (formStatus) {
            formStatus.textContent = "Opening your email client to send this message to pmkg1020@gmail.com.";
        }
        contactForm.reset();
    });
}
