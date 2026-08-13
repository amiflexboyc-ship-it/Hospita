const container = document.querySelector(".container");

const images = [
    "https://d39lxsrz40jt15.cloudfront.net/downloads/EDG2012/o_1dc61j1591gobg50t3lb5413g6l.jpg",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSG3st7CigI3_vEpNicYgqXP7di4IJVqZfMfHc_9GdvOGoyu4T2A1fM6EI&s=10",
    "https://media3.architecturemedia.net/site_media/media/cache/8b/ac/8bacaec51790df5760a0dc82f7cde23a.jpg",
    "https://images.adsttc.com/media/images/5eb1/987b/b357/6566/6000/05bb/large_jpg/M11561_N266.jpg?1588697151",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSR72XXHXP3GHfKV6SpwazTrMBGR7SiEnTtGIhEWEfelJHU4q7Y3Wsqrt7J&s=10"
   
];

let index = 0;

setInterval(() => {
    container.style.backgroundImage = `url(${images[index]})`;
    index = (index + 1) % images.length;
}, 1000);


const links = document.querySelectorAll("nav a");

links.forEach(link => {

    link.addEventListener("mouseover", () => {
        link.style.color = "lightgray";
    });

    link.addEventListener("mouseout", () => {
        link.style.color = "gray";
    });

});

const sidebar = document.querySelector(".sidebar");
const menuButton = document.querySelector(".menu_btn");

function showSidebar() {
    if (!sidebar) return;
    sidebar.classList.add("active");
    sidebar.setAttribute("aria-hidden", "false");
    if (menuButton) {
        menuButton.setAttribute("aria-expanded", "true");
    }
}

function hideSidebar() {
    if (!sidebar) return;
    sidebar.classList.remove("active");
    sidebar.setAttribute("aria-hidden", "true");
    if (menuButton) {
        menuButton.setAttribute("aria-expanded", "false");
    }
}



const form = document.getElementById("myForm");

form.addEventListener("submit", function(event) {
    event.preventDefault();

    const firstName = document.getElementById("firstName");
    const lastName = document.getElementById("lastName");
    const email = document.getElementById("email");
    const dob = document.getElementById("dob");
    const phone = document.getElementById("phone");
    const time = document.getElementById("time");

    console.log("First Name:", firstName);
    console.log("Last Name:", lastName);
    console.log("Email:", email);
    console.log("Date of Birth:", dob);
    console.log("Phone:", phone);
    console.log("Time:", time);

    document.getElementById("message").textContent =
        "Form submitted successfully!";
});
