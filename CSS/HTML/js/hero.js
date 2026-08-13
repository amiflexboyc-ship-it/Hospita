
const form = document.getElementById("appointmentForm");

// Get the result message
const result = document.getElementById("result");


// Listen for the form submit
form.addEventListener("submit", function(event) {

    // Stop the page from refreshing
    event.preventDefault();


    // Get values from the form
    const firstName = document.getElementById("firstName").value.trim();

    const lastName = document.getElementById("lastName").value.trim();

    const email = document.getElementById("email").value.trim();

    const dob = document.getElementById("dob").value;

    const phone = document.getElementById("phone").value.trim();

    const time = document.getElementById("time").value;

    const message = document.getElementById("message").value.trim();


    // Check if required fields are empty
    if (
        firstName === "" ||
        lastName === "" ||
        email === "" ||
        dob === "" ||
        phone === "" ||
        time === ""
    ) {

        result.textContent =
            "Please fill in all required fields.";

        result.style.color = "red";

        return;
    }


    // Show success message
    result.textContent =
        `Thank you, ${firstName} ${lastName}! 
        Your appointment has been booked successfully.`;

    result.style.color = "green";


    // Show the information in the browser console
    console.log("First Name:", firstName);
    console.log("Last Name:", lastName);
    console.log("Email:", email);
    console.log("Date of Birth:", dob);
    console.log("Phone Number:", phone);
    console.log("Time:", time);
    console.log("Message:", message);


    form.reset();

});

