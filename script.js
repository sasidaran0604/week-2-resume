/* ==========================================
   WEEK 02 - INTERACTIVE RESUME WEBSITE
   Developed by: Sasidaran N
========================================== */


/* ==========================================
   1. PRINT / SAVE RESUME AS PDF
========================================== */

function printResume() {
    window.print();
}


/* ==========================================
   2. SMOOTH NAVIGATION
========================================== */

document.addEventListener("DOMContentLoaded", function () {

    const navigationLinks = document.querySelectorAll(
        ".navigation a, nav a"
    );

    navigationLinks.forEach(function (link) {

        link.addEventListener("click", function (event) {

            const targetId = this.getAttribute("href");

            if (targetId && targetId.startsWith("#")) {

                const targetSection = document.querySelector(targetId);

                if (targetSection) {

                    event.preventDefault();

                    targetSection.scrollIntoView({
                        behavior: "smooth",
                        block: "start"
                    });

                }

            }

        });

    });


    /* ==========================================
       3. ACTIVE NAVIGATION HIGHLIGHT
    ========================================== */

    const sections = document.querySelectorAll(
        "section[id]"
    );

    function updateActiveNavigation() {

        let currentSection = "";

        sections.forEach(function (section) {

            const sectionTop = section.getBoundingClientRect().top;

            if (sectionTop <= 180) {

                currentSection = section.id;

            }

        });

        navigationLinks.forEach(function (link) {

            link.classList.remove("active");

            if (
                link.getAttribute("href") === "#" + currentSection
            ) {

                link.classList.add("active");

            }

        });

    }

    window.addEventListener("scroll", updateActiveNavigation);

    updateActiveNavigation();


    /* ==========================================
       4. FOOTER YEAR AUTOMATIC UPDATE
    ========================================== */

    const footer = document.querySelector(".resume-footer p");

    if (footer) {

        footer.textContent =
            "© " + new Date().getFullYear() +
            " SASIDARAN N. All Rights Reserved.";

    }


    /* ==========================================
       5. PAGE LOAD ANIMATION
    ========================================== */

    document.body.classList.add("loaded");


    /* ==========================================
       6. MOBILE NAVIGATION
    ========================================== */

    const menuButton = document.querySelector(".menu-toggle");

    const navigation = document.querySelector(".navigation");

    if (menuButton && navigation) {

        menuButton.addEventListener("click", function () {

            navigation.classList.toggle("show");

        });

        navigationLinks.forEach(function (link) {

            link.addEventListener("click", function () {

                navigation.classList.remove("show");

            });

        });

    }

});


/* ==========================================
   7. PRINT EVENT
========================================== */

window.addEventListener("beforeprint", function () {

    console.log("Preparing resume for printing...");

});


window.addEventListener("afterprint", function () {

    console.log("Resume printing completed.");

});