document.addEventListener("DOMContentLoaded", () => {
    const themeButton = document.getElementById("theme-toggle");
    const menuButton = document.getElementById("menu-toggle");
    const navigation = document.getElementById("navigation");
    const yearElement = document.getElementById("current-year");

    // Current year
    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }

    // Theme
    function updateThemeButton() {
        if (!themeButton) return;

        const isLight = document.documentElement.classList.contains("light-theme");
        themeButton.textContent = isLight ? "☾" : "☼";
    }

    updateThemeButton();

    if (themeButton) {
        themeButton.addEventListener("click", () => {
            const isLight = document.documentElement.classList.toggle("light-theme");

            localStorage.setItem(
                "vansand-theme",
                isLight ? "light" : "dark"
            );

            updateThemeButton();
        });
    }

    // Mobile menu
    if (menuButton && navigation) {
        menuButton.addEventListener("click", () => {
            const isOpen = navigation.classList.toggle("open");

            menuButton.setAttribute("aria-expanded", String(isOpen));
            menuButton.textContent = isOpen ? "✕" : "☰";
        });

        navigation.querySelectorAll("a").forEach(link => {
            link.addEventListener("click", () => {
                navigation.classList.remove("open");
                menuButton.setAttribute("aria-expanded", "false");
                menuButton.textContent = "☰";
            });
        });
    }
});

// ===== SCROLL REVEAL =====

document.addEventListener("DOMContentLoaded", () => {
    const elements = document.querySelectorAll(
        "section, .game-card, .project-card, .about-content"
    );

    elements.forEach(element => {
        element.classList.add("reveal");
    });

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
            } else {
                entry.target.classList.remove("visible");
            }
        });
    }, {
        threshold: 0.12
    });

    elements.forEach(element => observer.observe(element));
});