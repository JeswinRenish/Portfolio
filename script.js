document.querySelector("form")?.addEventListener("submit", function(e) {
    e.preventDefault();
    alert("Message sent successfully!");
});
const roles = [
    "Aspiring Software Developer",
    "Full Stack Developer",
    "Web Application Developer"
];

let roleIndex = 0;
let charIndex = 0;
const typingSpeed = 80;
const erasingSpeed = 40;
const delay = 1500;

const typingElement = document.querySelector(".typing");

function typeRole() {
    if (charIndex < roles[roleIndex].length) {
        typingElement.textContent += roles[roleIndex].charAt(charIndex);
        charIndex++;
        setTimeout(typeRole, typingSpeed);
    } else {
        setTimeout(eraseRole, delay);
    }
}

function eraseRole() {
    if (charIndex > 0) {
        typingElement.textContent =
            roles[roleIndex].substring(0, charIndex - 1);
        charIndex--;
        setTimeout(eraseRole, erasingSpeed);
    } else {
        roleIndex = (roleIndex + 1) % roles.length;
        setTimeout(typeRole, typingSpeed);
    }
}

typeRole();
