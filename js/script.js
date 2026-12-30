
/* =========================================
   ETIHAD SHOP
   Main Website JavaScript
========================================= */


// =========================================
// 1. AUTOMATIC FOOTER YEAR
// =========================================

const yearElement = document.getElementById("year");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}


// =========================================
// 2. MOBILE NAVIGATION MENU
// =========================================

const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

if (menuToggle && navLinks) {

    // Open and close mobile menu

    menuToggle.addEventListener("click", function () {

        const isOpen = navLinks.classList.toggle("active");

        menuToggle.setAttribute("aria-expanded", String(isOpen));

        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Close navigation menu" : "Open navigation menu"
        );

    });


    // Close menu when a navigation link is clicked

    const navigationLinks = navLinks.querySelectorAll("a");

    navigationLinks.forEach(function (link) {

        link.addEventListener("click", function () {

            navLinks.classList.remove("active");

            menuToggle.setAttribute("aria-expanded", "false");

            menuToggle.setAttribute(
                "aria-label",
                "Open navigation menu"
            );

        });

    });

}


// =========================================
// 3. WHATSAPP ENQUIRY FORM
// =========================================

// IMPORTANT:
// The form ID must match index.html:
// <form id="contact-form">

const contactForm = document.getElementById("contact-form");

const formStatus = document.getElementById("form-status");


if (contactForm) {

    contactForm.addEventListener("submit", function (event) {

        // Prevent normal form submission
        event.preventDefault();


        // Read customer information

        const formData = new FormData(contactForm);

        const customerName = formData.get("name")?.trim();

        const customerMessage = formData.get("message")?.trim();


        // Validate information

        if (!customerName || !customerMessage) {

            if (formStatus) {
                formStatus.textContent =
                    "Please enter your name and enquiry message.";
            }

            return;
        }


        // Prepare WhatsApp message

        const whatsappMessage =
            "Hello Etihad Shop!\n\n" +
            "My name is " + customerName + ".\n\n" +
            "My enquiry:\n" + customerMessage;


        // Encode message for WhatsApp

        const whatsappURL =
            "https://wa.me/254742213575?text=" +
            encodeURIComponent(whatsappMessage);


        // Open WhatsApp

        const whatsappWindow = window.open(
            whatsappURL,
            "_blank"
        );


        // Display feedback

        if (formStatus) {

            if (whatsappWindow) {

                formStatus.textContent =
                    "WhatsApp opened. Please review and send your message.";

            } else {

                formStatus.textContent =
                    "WhatsApp could not open automatically. Please allow pop-ups or use the WhatsApp contact link.";

            }

        }

    });

}


// =========================================
// 4. WEBSITE INITIALIZATION
// =========================================

console.log("Etihad Shop website JavaScript loaded successfully.");

