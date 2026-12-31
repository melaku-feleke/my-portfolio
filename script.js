const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", function () {
    const isOpen = navLinks.classList.toggle("active");

    menuToggle.setAttribute("aria-expanded", isOpen);
    menuToggle.textContent = isOpen ? "✕" : "☰";
});

document.querySelectorAll(".nav-links a").forEach(function (link) {
    link.addEventListener("click", function () {
        navLinks.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.textContent = "☰";
    });
});

document.getElementById("year").textContent =
    new Date().getFullYear();

// Close the mobile menu with the Escape key
document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && navLinks.classList.contains("active")) {
        navLinks.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.textContent = "☰";
        menuToggle.focus();
    }
});

// Intro splash: lock scroll briefly, click to skip, then remove it
const portfolioIntro = document.getElementById("portfolioIntro");

if (portfolioIntro) {
    document.body.classList.add("intro-active");

    const dismissIntro = function () {
        portfolioIntro.remove();
        document.body.classList.remove("intro-active");
    };

    portfolioIntro.addEventListener("click", dismissIntro);
    setTimeout(dismissIntro, 2600);
}

// Copy email address button with feedback
const copyEmailBtn = document.querySelector("[data-copy-email]");

if (copyEmailBtn && navigator.clipboard) {
    copyEmailBtn.addEventListener("click", function () {
        navigator.clipboard.writeText(copyEmailBtn.dataset.copyEmail).then(function () {
            const original = copyEmailBtn.textContent;
            copyEmailBtn.textContent = "Email Copied ✓";
            setTimeout(function () {
                copyEmailBtn.textContent = original;
            }, 2000);
        });
    });
}
