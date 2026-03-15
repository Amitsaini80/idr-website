document.querySelectorAll('a[href^="#"]').forEach(anchor => {
anchor.addEventListener("click", function(e) {
e.preventDefault();

document.querySelector(this.getAttribute("href")).scrollIntoView({
behavior: "smooth"
});
});
});

const form = document.querySelector(".contact-form");

form.addEventListener("submit", function(e){
e.preventDefault();

alert("Thank you! Your message has been submitted.");
form.reset();
});
