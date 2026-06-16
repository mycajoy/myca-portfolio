// =========================
// THEME TOGGLE (Dark / Light)
// =========================

const themeToggle = document.getElementById("themeToggle");

themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("light");

    // optional icon switch
    if (document.body.classList.contains("light")) {
        themeToggle.textContent = "☀️";
    } else {
        themeToggle.textContent = "🌙";
    }
});


// =========================
// HAMBURGER MENU
// =========================

const hamburger = document.getElementById("hamburger");
const mobileMenu = document.getElementById("mobileMenu");

hamburger.addEventListener("click", () => {
    mobileMenu.classList.toggle("active");
});

// close menu when clicking a link
document.querySelectorAll(".mobile-menu a").forEach(link => {
    link.addEventListener("click", () => {
        mobileMenu.classList.remove("active");
    });
});


// =========================
// SCROLL REVEAL ANIMATION
// =========================

const reveals = document.querySelectorAll(".reveal");

function revealOnScroll() {
    const windowHeight = window.innerHeight;

    reveals.forEach(el => {
        const elementTop = el.getBoundingClientRect().top;

        if (elementTop < windowHeight - 100) {
            el.classList.add("active");
        }
    });
}

window.addEventListener("scroll", revealOnScroll);
revealOnScroll();


// =========================
// SHOWCASE TABS (Graphics / Logos / Frames / Videos)
// =========================

const tabs = document.querySelectorAll(".tab");
const items = document.querySelectorAll(".showcase-item");

tabs.forEach(tab => {
    tab.addEventListener("click", () => {

        // remove active tab
        tabs.forEach(t => t.classList.remove("active"));
        tab.classList.add("active");

        const category = tab.dataset.category;

        items.forEach(item => {

            if (item.classList.contains(category)) {
                item.classList.remove("hidden");
            } else {
                item.classList.add("hidden");
            }

        });

    });
});


// =========================
// LIGHTBOX IMAGE VIEWER
// =========================

const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightboxImg");
const closeLightbox = document.getElementById("closeLightbox");

// open lightbox when clicking images
document.querySelectorAll(".carousel-track img").forEach(img => {
    img.addEventListener("click", () => {
        lightbox.classList.add("active");
        lightboxImg.src = img.src;
    });
});

// close lightbox
closeLightbox.addEventListener("click", () => {
    lightbox.classList.remove("active");
});

lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) {
        lightbox.classList.remove("active");
    }
});


// =========================
// CAROUSEL NAVIGATION
// =========================

const carousel = document.getElementById("carousel");
const prevBtn = document.querySelector(".prev");
const nextBtn = document.querySelector(".next");

let scrollAmount = 0;

nextBtn.addEventListener("click", () => {
    carousel.scrollLeft += 440;
});

prevBtn.addEventListener("click", () => {
    carousel.scrollLeft -= 440;
});


// =========================
// CONTACT FORM (basic demo)
// =========================

const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", (e) => {
    e.preventDefault();

    alert("Message sent successfully!");

    contactForm.reset();
});