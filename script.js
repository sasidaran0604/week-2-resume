/* ==================================
   PRINT / SAVE AS PDF
================================== */

const printButton = document.getElementById("printButton");

if (printButton) {

    printButton.addEventListener("click", function () {

        window.print();

    });

}


/* ==================================
   ACTIVE NAVIGATION
================================== */

const navigationLinks = document.querySelectorAll(".navigation a");

const sections = document.querySelectorAll(
    ".content-section, #contact"
);


function updateActiveNavigation() {

    let currentSection = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop;

        if (window.scrollY >= sectionTop - 150) {

            currentSection = section.getAttribute("id");

        }

    });


    navigationLinks.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + currentSection) {

            link.classList.add("active");

        }

    });

}


window.addEventListener("scroll", updateActiveNavigation);

updateActiveNavigation();


/* ==================================
   SMOOTH SECTION NAVIGATION
================================== */

navigationLinks.forEach(link => {

    link.addEventListener("click", function (event) {

        const targetID = this.getAttribute("href");

        const targetSection = document.querySelector(targetID);

        if (targetSection) {

            event.preventDefault();

            targetSection.scrollIntoView({

                behavior: "smooth",

                block: "start"

            });

        }

    });

});


/* ==================================
   RESUME LOAD ANIMATION
================================== */

document.addEventListener("DOMContentLoaded", function () {

    const contentSections = document.querySelectorAll(
        ".content-section"
    );

    contentSections.forEach((section, index) => {

        section.style.animationDelay = `${index * 0.1}s`;

    });

});


/* ==================================
   BACK TO TOP
================================== */

const backToTop = document.querySelector(".footer a");

if (backToTop) {

    backToTop.addEventListener("click", function (event) {

        event.preventDefault();

        window.scrollTo({

            top: 0,

            behavior: "smooth"

        });

    });

}