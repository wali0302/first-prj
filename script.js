// Welcome Message
alert("done")
window.onload = function() {
    alert("Welcome to Wali Malang's Website!");
};

// Header color change on scroll
window.addEventListener("scroll", function() {
    const header = document.getElementById("head");

    if (window.scrollY > 50) {
        header.style.background = "#222";
        header.style.boxShadow = "0 0 30px gold";
    } else {
        header.style.background = "#111";
        header.style.boxShadow = "0 0 20px gold";
    }
});

// Image Animation
const images = document.querySelectorAll("#video img");

images.forEach(function(img) {
    img.addEventListener("click", function() {
        img.style.transform = "scale(1.1)";
        img.style.transition = "0.5s";

        setTimeout(function() {
            img.style.transform = "scale(1)";
        }, 500);
    });
});

// Phone Number Click
const number = document.getElementById("num");

number.addEventListener("click", function() {
    alert("Phone Number: 0331-3985485");
});

// Smooth Scroll
document.querySelectorAll("a").forEach(function(link) {
    link.addEventListener("click", function(e) {
        if (this.hash !== "") {
            e.preventDefault();

            document.querySelector(this.hash).scrollIntoView({
                behavior: "smooth"
            });
        }
    });
});

// Name Animation
const name = document.getElementById("name");

name.addEventListener("mouseover", function() {
    name.style.color = "white";
    name.style.textShadow = "0 0 20px white";
});

name.addEventListener("mouseout", function() {
    name.style.color = "gold";
    name.style.textShadow = "0 0 15px gold";
});