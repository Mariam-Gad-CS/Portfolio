
const themeBtn = document.getElementById("theme-btn");
themeBtn.textContent = "Light Mode";

themeBtn.addEventListener("click", function () {
    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {
        themeBtn.textContent = "Light Mode";
    } else {
        themeBtn.textContent = "Dark Mode";
    }
});


const contactForm = document.getElementById("contact-form");
const formStatus = document.getElementById("form-status");

contactForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = document.getElementById("sender-name").value;
    formStatus.textContent = "Thank you, " + name + "! Your message has been received.";

    contactForm.reset();
});