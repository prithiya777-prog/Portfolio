
// Welcome message
window.addEventListener("load", function() {
    console.log("Welcome to R. Prithiya's Portfolio!");
});

// Navigation click effect
const links = document.querySelectorAll("nav a");

links.forEach(link => {
    link.addEventListener("click", function() {
        console.log("Navigating to " + this.textContent);
    });
});

// Button interaction
const button = document.querySelector(".btn");

button.addEventListener("click", function() {
    alert("Welcome to my Portfolio!");
});
