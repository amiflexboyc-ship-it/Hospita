const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function(event) {

    //  Prevent the page from refreshing
    event.preventDefault();

    // Get form values
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const subject = document.getElementById("subject").value.trim();
    const message = document.getElementById("message").value.trim();

    const result = document.getElementById("result");

    // Check if any field is empty
    if (
        name === "" ||
        email === "" ||
        phone === "" ||
        subject === "" ||
        message === ""
    ) {
        result.textContent = "Please fill in all fields.";
        return;
    }

    // Check phone number
    if (phone.length < 10) {
        result.textContent = "Please enter a valid phone number.";
        return;
    }

    // If everything is correct
    result.textContent = "Your message has been sent successfully!";

    // Clear the form
    contactForm.reset();
});