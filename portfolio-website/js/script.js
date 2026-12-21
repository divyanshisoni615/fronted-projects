const menuBtn = document.getElementById("menu-btn");

const mobileMenu = document.getElementById("mobile-menu");

const mobileLinks = document.querySelectorAll(".mobile-link");


menuBtn.addEventListener("click", () => {

    const isOpen = !mobileMenu.classList.contains("hidden");

    mobileMenu.classList.toggle("hidden");



    menuBtn.textContent = isOpen ? "☰" : "✕";


    menuBtn.setAttribute(
        "aria-expanded",
        String(!isOpen)
    );

    menuBtn.setAttribute(
        "aria-label",
        isOpen ? "Open navigation menu" : "Close navigation menu"
    );

});



mobileLinks.forEach((link) => {

    link.addEventListener("click", () => {

        mobileMenu.classList.add("hidden");

        menuBtn.textContent = "☰";

        menuBtn.setAttribute("aria-expanded", "false");

        menuBtn.setAttribute(
            "aria-label",
            "Open navigation menu"
        );

    });

});



document.addEventListener("keydown", (event) => {

    if (event.key === "Escape") {

        mobileMenu.classList.add("hidden");

        menuBtn.textContent = "☰";

        menuBtn.setAttribute("aria-expanded", "false");

        menuBtn.setAttribute(
            "aria-label",
            "Open navigation menu"
        );

    }

});
