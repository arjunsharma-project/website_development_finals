const themeButton = document.getElementById("theme-toggle");
const pageBody = document.querySelector("body");

themeButton.addEventListener("click", function () {
    pageBody.classList.toggle("dark");
    if (pageBody.classList.contains("dark")) {
        themeButton.textContent = "Light mode";
    } else {
        themeButton.textContent = "Dark mode";
    }
});

const menuButton = document.getElementById("menu-toggle");
const navMenu = document.getElementById("nav-menu");

menuButton.addEventListener("click", function () {
    navMenu.classList.toggle("open");
    if (navMenu.classList.contains("open")) {
        menuButton.textContent = "Close";
    } else {
        menuButton.textContent = "Menu";
    }
});

const filterButtons = document.querySelectorAll(".filter-btn");
const menuCards = document.querySelectorAll(".menu-card");

for (const button of filterButtons) {
    button.addEventListener("click", function (e) {
        const category = e.currentTarget.getAttribute("value");
        for (const otherButton of filterButtons) {
            otherButton.classList.remove("active");
        }
        e.currentTarget.classList.add("active");
        for (const card of menuCards) {
            if (category === "all" || card.classList.contains(category)) {
                card.classList.remove("hidden");
            } else {
                card.classList.add("hidden");
            }
        }
    });
}

const testimonials = document.querySelectorAll(".testimonial");
const nextButton = document.getElementById("next-review");
const prevButton = document.getElementById("prev-review");
let currentReview = 0;

function showReview(index) {
    for (const review of testimonials) {
        review.classList.remove("show");
    }
    testimonials[index].classList.add("show");
}

if (testimonials.length > 0) {
    showReview(currentReview);
    nextButton.addEventListener("click", function () {
        currentReview = (currentReview + 1) % testimonials.length;
        showReview(currentReview);
    });
    prevButton.addEventListener("click", function () {
        currentReview = (currentReview - 1 + testimonials.length) % testimonials.length;
        showReview(currentReview);
    });
    setInterval(function () {
        currentReview = (currentReview + 1) % testimonials.length;
        showReview(currentReview);
    }, 5000);
}
// ----- Soft light that follows the mouse -----
// Make the light element here, so every page gets it without changing the HTML
const cursorLight = document.createElement("div");
cursorLight.classList.add("cursor-light");
document.querySelector("body").append(cursorLight);

document.addEventListener("mousemove", function (e) {
    cursorLight.classList.add("visible");
    cursorLight.style.left = `${e.clientX}px`;
    cursorLight.style.top = `${e.clientY}px`;
});