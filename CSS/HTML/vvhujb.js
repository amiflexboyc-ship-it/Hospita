const form = document.getElementById("myForm");

form.addEventListener("submit", function(event) {
    event.preventDefault();

    const firstName = document.getElementById("firstName").value;
    const lastName = document.getElementById("lastName").value;
    const email = document.getElementById("email").value;
    const dob = document.getElementById("dob").value;
    const phone = document.getElementById("phone").value;
    const time = document.getElementById("time").value;

    console.log("First Name:", firstName);
    console.log("Last Name:", lastName);
    console.log("Email:", email);
    console.log("Date of Birth:", dob);
    console.log("Phone:", phone);
    console.log("Time:", time);

    document.getElementById("message").textContent =
        "Form submitted successfully!";
});
