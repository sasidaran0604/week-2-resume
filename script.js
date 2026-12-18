```javascript
/* ==================================
   1. PRINT / SAVE RESUME AS PDF
================================== */

function printResume() {
    window.print();
}


/* ==================================
   2. SMOOTH SECTION NAVIGATION
================================== */

document.querySelectorAll('.navigation a').forEach(link => {

    link.addEventListener('click', function (event) {

        const targetId = this.getAttribute('href');

        const targetSection = document.querySelector(targetId);

        if (targetSection) {

            event.preventDefault();

            targetSection.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });

        }

    });

});


/* ==================================
   3. ACTIVE NAVIGATION HIGHLIGHT
================================== */

const sections = document.querySelectorAll(
    '.main-content section[id], .sidebar-section[id]'
);

const navigationLinks = document.querySelectorAll(
    '.navigation a'
);

function updateActiveNavigation() {

    let currentSection = '';

    sections.forEach(section => {

        const sectionTop = section.offsetTop;

        if (window.scrollY >= sectionTop - 180) {

            currentSection = section.getAttribute('id');

        }

    });

    navigationLinks.forEach(link => {

        link.classList.remove('active');

        if (link.getAttribute('href') === '#' + currentSection) {

            link.classList.add('active');

        }

    });

}

window.addEventListener('scroll', updateActiveNavigation);


/* ==================================
   4. PAGE LOAD ANIMATION
================================== */

document.addEventListener('DOMContentLoaded', () => {

    document.body.classList.add('loaded');

    updateActiveNavigation();

});


/* ==================================
   5. CURRENT YEAR IN FOOTER
================================== */

const footerText = document.querySelector('.resume-footer p');

if (footerText) {

    footerText.textContent =
        '© ' + new Date().getFullYear() + ' SASIDARAN N.';

}

```