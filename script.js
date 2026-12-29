
/* =========================================
   LANE DANNIESH R. BONUS
   PORTFOLIO JAVASCRIPT
   ========================================= */


document.addEventListener("DOMContentLoaded", () => {

    // =====================================
    // MOBILE NAVIGATION
    // =====================================

    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");

    if (menuToggle && navLinks) {

        menuToggle.addEventListener("click", () => {

            const isOpen = navLinks.classList.toggle("show");

            menuToggle.setAttribute("aria-expanded", isOpen);

            menuToggle.textContent = isOpen ? "✕" : "☰";

        });


        // CLOSE MENU AFTER CLICKING A LINK

        navLinks.querySelectorAll("a").forEach(link => {

            link.addEventListener("click", () => {

                navLinks.classList.remove("show");

                menuToggle.setAttribute("aria-expanded", "false");

                menuToggle.textContent = "☰";

            });

        });


        // CLOSE MENU WHEN CLICKING OUTSIDE

        document.addEventListener("click", event => {

            if (
                !navLinks.contains(event.target) &&
                !menuToggle.contains(event.target)
            ) {

                navLinks.classList.remove("show");

                menuToggle.setAttribute("aria-expanded", "false");

                menuToggle.textContent = "☰";

            }

        });

    }


    // =====================================
    // ACTIVE NAVIGATION HIGHLIGHT
    // =====================================

    const sections = document.querySelectorAll("section[id]");

    const navItems = document.querySelectorAll(".nav-links a");

    const observer = new IntersectionObserver(entries => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                navItems.forEach(link => {

                    link.classList.remove("active");

                    if (
                        link.getAttribute("href") ===
                        "#" + entry.target.id
                    ) {

                        link.classList.add("active");

                    }

                });

            }

        });

    }, {

        threshold: 0.3

    });


    sections.forEach(section => {

        observer.observe(section);

    });


    // =====================================
    // SCROLL REVEAL ANIMATION
    // =====================================

    const revealElements = document.querySelectorAll(
        ".section-heading, .about-main, .about-highlight, " +
        ".timeline-card, .skill-card, .project-card, " +
        ".internship-card, .contact-text, .contact-details"
    );


    // Make content visible when JavaScript is disabled
    // or when reduced motion is preferred.

    const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;


    if ("IntersectionObserver" in window && !reduceMotion) {

        revealElements.forEach(element => {

            element.classList.add("reveal");

        });


        const revealObserver = new IntersectionObserver(
            (entries, observer) => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("reveal-active");

                        observer.unobserve(entry.target);

                    }

                });

            },

            {
                threshold: 0.12
            }

        );


        revealElements.forEach(element => {

            revealObserver.observe(element);

        });

    }


    // =====================================
    // AUTOMATIC FOOTER YEAR
    // =====================================

    const footer = document.querySelector("footer");

    if (footer) {

        const footerParagraphs = footer.querySelectorAll("p");

        footerParagraphs.forEach(paragraph => {

            if (paragraph.textContent.includes("All Rights Reserved")) {

                paragraph.textContent =
                    `© ${new Date().getFullYear()} All Rights Reserved.`;

            }

        });

    }


    // =====================================
    // SMOOTH SCROLL
    // =====================================

    document.querySelectorAll('a[href^="#"]').forEach(link => {

        link.addEventListener("click", event => {

            const targetId = link.getAttribute("href");

            if (targetId === "#") return;

            const target = document.querySelector(targetId);

            if (target) {

                event.preventDefault();

                target.scrollIntoView({

                    behavior: "smooth",

                    block: "start"

                });

            }

        });

    });


});
